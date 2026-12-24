BEGIN;

-- Müşteri kendi geçerli teklifini onaylayabilir (teklif -> onaylandi).
-- Teklif verildikten sonra talebin içeriği (miktar, adres vb.) müşteri tarafından değiştirilemez;
-- aksi halde fiyat başka bir miktar için verilmişken onaylanabilirdi.
CREATE OR REPLACE FUNCTION public.protect_quote_fields()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE
  gecerlilik text;
BEGIN
  IF auth.role() = 'authenticated' AND NOT public.has_role(auth.uid(), 'admin') THEN
    IF TG_OP = 'INSERT' THEN
      IF NEW.teklif_fiyat IS NOT NULL OR NEW.teklif_detaylari IS NOT NULL OR NEW.durum <> 'bekliyor' THEN
        RAISE EXCEPTION 'Teklif alanlarını yalnızca yönetici değiştirebilir.' USING ERRCODE = '42501';
      END IF;
    ELSE
      IF NEW.teklif_fiyat IS DISTINCT FROM OLD.teklif_fiyat OR NEW.teklif_detaylari IS DISTINCT FROM OLD.teklif_detaylari THEN
        RAISE EXCEPTION 'Teklif alanlarını yalnızca yönetici değiştirebilir.' USING ERRCODE = '42501';
      END IF;
      IF OLD.durum <> 'bekliyor'
        AND (to_jsonb(NEW) - 'durum' - 'updated_at') IS DISTINCT FROM (to_jsonb(OLD) - 'durum' - 'updated_at') THEN
        RAISE EXCEPTION 'Teklif verildikten sonra talep değiştirilemez.' USING ERRCODE = '42501';
      END IF;
      IF NEW.durum IS DISTINCT FROM OLD.durum THEN
        IF NEW.durum = 'onaylandi' AND OLD.durum = 'teklif' THEN
          gecerlilik := COALESCE(OLD.teklif_detaylari->>'validUntil', '');
          IF COALESCE(OLD.teklif_fiyat, 0) <= 0 OR gecerlilik !~ '^\d{4}-\d{2}-\d{2}$' THEN
            RAISE EXCEPTION 'Bu teklif panelden onaylanamaz.' USING ERRCODE = '42501';
          END IF;
          IF gecerlilik::date < (now() AT TIME ZONE 'Europe/Istanbul')::date THEN
            RAISE EXCEPTION 'Teklifin geçerlilik süresi doldu.' USING ERRCODE = '42501';
          END IF;
        ELSIF NOT (NEW.durum = 'iptal' AND OLD.durum IN ('bekliyor', 'teklif')) THEN
          RAISE EXCEPTION 'Bu durum değişikliği için yönetici gereklidir.' USING ERRCODE = '42501';
        END IF;
      END IF;
    END IF;
  END IF;
  IF NEW.teklif_detaylari IS NOT NULL AND (
    jsonb_typeof(NEW.teklif_detaylari) <> 'object' OR octet_length(NEW.teklif_detaylari::text) > 16000
  ) THEN RAISE EXCEPTION 'Geçersiz teklif koşulları.'; END IF;
  RETURN NEW;
END;
$$;

COMMIT;
