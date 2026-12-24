import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { toast } from "@/hooks/use-toast";

type Mesaj = Database["public"]["Tables"]["iletisim_mesajlari"]["Row"];

const AdminMesajlar = () => {
  const [mesajlar, setMesajlar] = useState<Mesaj[]>([]);
  const [loading, setLoading] = useState(true);
  const [hata, setHata] = useState(false);
  const [updating, setUpdating] = useState<string | null>(null);

  const yukle = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from("iletisim_mesajlari").select("*").order("created_at", { ascending: false });
    setHata(!!error);
    if (data) setMesajlar(data);
    setLoading(false);
  }, []);

  useEffect(() => { yukle(); }, [yukle]);

  const okunduDegistir = async (id: string, okundu: boolean) => {
    setUpdating(id);
    // RLS engellerse hata değil boş sonuç döner; bu yüzden güncellenen satır geri istenir.
    const { data, error } = await supabase.from("iletisim_mesajlari").update({ okundu }).eq("id", id).select("id");
    setUpdating(null);
    if (error || !data?.length) {
      toast({ title: "Hata", description: "Mesaj güncellenemedi.", variant: "destructive" });
      return;
    }
    setMesajlar(prev => prev.map(m => m.id === id ? { ...m, okundu } : m));
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="px-4 lg:px-6 py-3 border-b border-[#1c2133] flex items-center justify-between">
        <span className="text-[11px] text-[#5a6278] font-mono">
          {mesajlar.length} mesaj · {mesajlar.filter(m => !m.okundu).length} okunmamış
        </span>
        <button onClick={yukle} disabled={loading} className="text-xs text-[#e8eaf0] disabled:opacity-40">Mesajları Yenile</button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 lg:p-6 flex flex-col gap-3">
        {loading ? (
          <p className="text-center py-12 text-[#5a6278] text-[11px]">Yükleniyor...</p>
        ) : hata ? (
          <p role="alert" className="text-xs text-red-400">Mesajlar yüklenemedi. Yönetici oturumunuzu kontrol edip yenileyin.</p>
        ) : mesajlar.length === 0 ? (
          <p className="text-center py-12 text-[#5a6278] text-[11px]">Henüz mesaj yok.</p>
        ) : mesajlar.map(m => (
          <div key={m.id} className={`bg-[#0d1017] border rounded-xl p-4 ${m.okundu ? "border-[#1c2133]" : "border-[#e8620a]"}`}>
            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-[#e8eaf0] break-words">{m.ad_soyad}</p>
                <a href={`mailto:${m.email}`} className="text-[12px] text-[#e8620a] no-underline break-all">{m.email}</a>
                <p className="text-[11px] text-[#5a6278] font-mono">{new Date(m.created_at).toLocaleString("tr-TR")}</p>
              </div>
              <button
                onClick={() => okunduDegistir(m.id, !m.okundu)}
                disabled={updating === m.id}
                className="border border-[#1c2133] rounded-md px-2.5 py-1.5 text-[11px] text-[#e8eaf0] hover:border-[#e8620a] disabled:opacity-40"
              >
                {m.okundu ? "Okunmadı yap" : "Okundu yap"}
              </button>
            </div>
            <p className="text-[12px] text-[#9aa3b8] whitespace-pre-wrap break-words">{m.mesaj}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminMesajlar;
