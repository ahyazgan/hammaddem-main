import { supabase } from "@/integrations/supabase/client";

/** Kayıt zaten veritabanında; bildirim maili başarısız olsa da ziyaretçiye hata gösterilmez. */
export function notifyForm(tur: "tasiyici" | "iletisim", id: string) {
  void supabase.functions.invoke("form-bildirim", { body: { tur, id } }).catch(() => undefined);
}
