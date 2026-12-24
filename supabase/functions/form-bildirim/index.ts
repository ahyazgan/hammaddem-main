import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { buildFormEmail, createFormNotifyHandler } from "./handler.ts";

const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

Deno.serve(createFormNotifyHandler({
  async load(tur, id) {
    if (tur === "tasiyici") {
      const { data } = await supabase.from("tasiyici_basvurulari")
        .select("id, ad_soyad, telefon, arac_tipi, plaka, created_at").eq("id", id).maybeSingle();
      return data ? { tur, kayit: data } : null;
    }
    const { data } = await supabase.from("iletisim_mesajlari")
      .select("id, ad_soyad, email, mesaj, created_at").eq("id", id).maybeSingle();
    return data ? { tur, kayit: data } : null;
  },
  async notify(form) {
    const apiKey = Deno.env.get("RESEND_API_KEY");
    const to = Deno.env.get("NOTIFY_EMAIL");
    if (!apiKey || !to) throw new Error("RESEND_API_KEY veya NOTIFY_EMAIL tanımlı değil.");
    const { subject, html } = buildFormEmail(form);
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: Deno.env.get("RESEND_FROM_EMAIL") || "Hammaddem <noreply@hammaddem.co>",
        to: to.split(",").map((a) => a.trim()).filter(Boolean),
        subject,
        html,
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  },
}));
