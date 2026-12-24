export const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

export interface TasiyiciKaydi {
  id: string;
  ad_soyad: string;
  telefon: string;
  arac_tipi: string;
  plaka: string;
  created_at: string;
}
export interface MesajKaydi {
  id: string;
  ad_soyad: string;
  email: string;
  mesaj: string;
  created_at: string;
}
export type FormKaydi = { tur: "tasiyici"; kayit: TasiyiciKaydi } | { tur: "iletisim"; kayit: MesajKaydi };

interface Dependencies {
  load: (tur: FormKaydi["tur"], id: string) => Promise<FormKaydi | null>;
  notify: (form: FormKaydi) => Promise<void>;
  now?: () => number;
}

// Formlar oturumsuzdur. Mail içeriği istekten değil veritabanındaki kayıttan alınır ve
// yalnızca yeni kayıtlar duyurulur; uç nokta serbest mail göndermek için kullanılamaz.
const WINDOW = 10 * 60 * 1000;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function createFormNotifyHandler(deps: Dependencies) {
  const sent = new Set<string>();
  const json = (body: object, status = 200) => new Response(JSON.stringify(body), {
    status, headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
  return async (req: Request): Promise<Response> => {
    if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
    if (req.method !== "POST") return json({ error: "Yalnızca POST isteği kabul edilir." }, 405);

    let body: { tur?: unknown; id?: unknown } | null = null;
    try { body = await req.json(); } catch { /* aşağıda reddedilir */ }
    const tur = body?.tur;
    const id = body?.id;
    if ((tur !== "tasiyici" && tur !== "iletisim") || typeof id !== "string" || !UUID.test(id)) {
      return json({ error: "Geçersiz kayıt." }, 400);
    }

    const form = await deps.load(tur, id);
    if (!form) return json({ error: "Kayıt bulunamadı." }, 404);
    const age = (deps.now?.() ?? Date.now()) - new Date(form.kayit.created_at).getTime();
    if (sent.has(form.kayit.id) || !(age >= 0 && age <= WINDOW)) return json({ sent: false });

    sent.add(form.kayit.id);
    try {
      await deps.notify(form);
    } catch (err) {
      sent.delete(form.kayit.id);
      console.error("Form bildirimi gönderilemedi:", err);
      return json({ error: "Bildirim gönderilemedi." }, 502);
    }
    return json({ sent: true });
  };
}

const escapeHtml = (v: unknown): string =>
  String(v ?? "—")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const aracEtiketi: Record<string, string> = { silobas: "Silobas", damperli: "Damperli Kamyon", tir: "Tır", diger: "Diğer" };

export function buildFormEmail(form: FormKaydi): { subject: string; html: string } {
  let baslik: string;
  let ozet: string;
  let satirlar: Array<[string, string]>;
  let href: string;
  let buton: string;
  if (form.tur === "tasiyici") {
    const k = form.kayit;
    const arac = aracEtiketi[k.arac_tipi] ?? k.arac_tipi;
    baslik = "Yeni Taşıyıcı Başvurusu";
    ozet = `${k.ad_soyad} · ${arac}`;
    satirlar = [["Ad Soyad", k.ad_soyad], ["Araç Tipi", arac], ["Plaka", k.plaka]];
    href = `tel:${k.telefon}`;
    buton = `📞 ${k.telefon}`;
  } else {
    const k = form.kayit;
    baslik = "Yeni İletişim Mesajı";
    ozet = k.ad_soyad;
    satirlar = [["Ad Soyad", k.ad_soyad], ["Mesaj", k.mesaj.slice(0, 5000)]];
    href = `mailto:${k.email}`;
    buton = `✉ ${k.email}`;
  }
  const html = `
    <div style="font-family: -apple-system, Segoe UI, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px;">
      <h2 style="color: #e8620a; margin: 0 0 16px;">🔔 ${baslik}</h2>
      <a href="${escapeHtml(href)}"
         style="display: inline-block; background: #e8620a; color: #fff; text-decoration: none;
                font-size: 16px; font-weight: bold; padding: 12px 20px; border-radius: 8px; margin-bottom: 16px;">
        ${escapeHtml(buton)}
      </a>
      <table style="width: 100%; border-collapse: collapse; font-size: 13px; color: #333;">
        ${satirlar.map(([k, v]) => `
          <tr>
            <td style="padding: 7px 0; color: #777; width: 130px; vertical-align: top; border-bottom: 1px solid #eee;">${escapeHtml(k)}</td>
            <td style="padding: 7px 0; font-weight: 600; white-space: pre-wrap; border-bottom: 1px solid #eee;">${escapeHtml(v)}</td>
          </tr>`).join("")}
      </table>
      <p style="font-size: 12px; color: #999; margin-top: 20px;">
        Panelden görmek için: <a href="https://hammaddem.co/admin" style="color: #e8620a;">hammaddem.co/admin</a>
      </p>
    </div>
  `;
  // Konu satırında satır sonu olursa mail servisi isteği reddeder.
  const subject = `🔔 ${baslik} · ${ozet}`.replace(/\s+/g, " ").slice(0, 150);
  return { subject, html };
}
