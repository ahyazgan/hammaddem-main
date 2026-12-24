import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { toast } from "@/hooks/use-toast";

type Basvuru = Database["public"]["Tables"]["tasiyici_basvurulari"]["Row"];

const aracEtiketi: Record<string, string> = { silobas: "Silobas", damperli: "Damperli Kamyon", tir: "Tır", diger: "Diğer" };
const durumlar = [
  { value: "beklemede", label: "Beklemede" },
  { value: "arandi", label: "Arandı" },
  { value: "onaylandi", label: "Onaylandı" },
  { value: "reddedildi", label: "Reddedildi" },
];

const AdminTasiyicilar = () => {
  const [basvurular, setBasvurular] = useState<Basvuru[]>([]);
  const [loading, setLoading] = useState(true);
  const [hata, setHata] = useState(false);
  const [updating, setUpdating] = useState<string | null>(null);

  const yukle = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from("tasiyici_basvurulari").select("*").order("created_at", { ascending: false });
    setHata(!!error);
    if (data) setBasvurular(data);
    setLoading(false);
  }, []);

  useEffect(() => { yukle(); }, [yukle]);

  const durumDegistir = async (id: string, durum: string) => {
    setUpdating(id);
    // RLS engellerse hata değil boş sonuç döner; bu yüzden güncellenen satır geri istenir.
    const { data, error } = await supabase.from("tasiyici_basvurulari").update({ durum }).eq("id", id).select("id");
    setUpdating(null);
    if (error || !data?.length) {
      toast({ title: "Hata", description: "Başvuru durumu güncellenemedi.", variant: "destructive" });
      return;
    }
    setBasvurular(prev => prev.map(b => b.id === id ? { ...b, durum } : b));
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="px-4 lg:px-6 py-3 border-b border-[#1c2133] flex items-center justify-between">
        <span className="text-[11px] text-[#5a6278] font-mono">{basvurular.length} başvuru</span>
        <button onClick={yukle} disabled={loading} className="text-xs text-[#e8eaf0] disabled:opacity-40">Başvuruları Yenile</button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 lg:p-6 flex flex-col gap-3">
        {loading ? (
          <p className="text-center py-12 text-[#5a6278] text-[11px]">Yükleniyor...</p>
        ) : hata ? (
          <p role="alert" className="text-xs text-red-400">Başvurular yüklenemedi. Yönetici oturumunuzu kontrol edip yenileyin.</p>
        ) : basvurular.length === 0 ? (
          <p className="text-center py-12 text-[#5a6278] text-[11px]">Henüz taşıyıcı başvurusu yok.</p>
        ) : basvurular.map(b => (
          <div key={b.id} className="bg-[#0d1017] border border-[#1c2133] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-[#e8eaf0] break-words">{b.ad_soyad}</p>
              <p className="text-[12px] text-[#9aa3b8]">{aracEtiketi[b.arac_tipi] ?? b.arac_tipi} · {b.plaka}</p>
              <p className="text-[11px] text-[#5a6278] font-mono">{new Date(b.created_at).toLocaleString("tr-TR")}</p>
            </div>
            <a href={`tel:${b.telefon}`} className="text-[13px] font-semibold text-[#e8620a] no-underline">{b.telefon}</a>
            <select
              aria-label={`${b.ad_soyad} başvuru durumu`}
              value={b.durum}
              disabled={updating === b.id}
              onChange={e => durumDegistir(b.id, e.target.value)}
              className="bg-[#111520] border border-[#1c2133] rounded-md px-2.5 py-1.5 text-[12px] text-[#e8eaf0] focus:outline-none focus:border-[#e8620a] disabled:opacity-40"
            >
              {durumlar.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminTasiyicilar;
