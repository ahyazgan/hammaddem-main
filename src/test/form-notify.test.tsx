import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import AdminMesajlar from "@/components/dashboard/admin/AdminMesajlar";
import AdminTasiyicilar from "@/components/dashboard/admin/AdminTasiyicilar";
import Iletisim from "@/pages/Iletisim";
import TasiyiciOlun from "@/pages/TasiyiciOlun";
import { buildFormEmail, createFormNotifyHandler, type FormKaydi } from "../../supabase/functions/form-bildirim/handler";

const mocks = vi.hoisted(() => ({ invoke: vi.fn(), from: vi.fn(), toast: vi.fn(), success: vi.fn(), error: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: mocks.invoke }, from: mocks.from } }));
vi.mock("@/hooks/use-toast", () => ({ toast: mocks.toast }));
vi.mock("sonner", () => ({ toast: { success: mocks.success, error: mocks.error } }));
vi.mock("@/components/landing/Navbar", () => ({ default: () => null }));
vi.mock("@/components/landing/Footer", () => ({ default: () => null }));

afterEach(() => { cleanup(); vi.resetAllMocks(); });

const ID = "11111111-2222-4333-8444-555555555555";
const NOW = Date.parse("2026-12-24T10:00:00Z");
const created_at = new Date(NOW - 60_000).toISOString();
const basvuru: FormKaydi = { tur: "tasiyici", kayit: { id: ID, ad_soyad: "Ali <b>", telefon: "05551234567", arac_tipi: "damperli", plaka: "34 ABC 123", created_at } };
const mesaj: FormKaydi = { tur: "iletisim", kayit: { id: ID, ad_soyad: "Ayşe\nYılmaz", email: "a@example.com", mesaj: "Merhaba", created_at } };
const post = (body: unknown) => new Request("https://example.test", { method: "POST", body: JSON.stringify(body) });
function setup(kayit: FormKaydi | null) {
  const deps = { load: vi.fn().mockResolvedValue(kayit), notify: vi.fn().mockResolvedValue(undefined), now: () => NOW };
  return { ...deps, handler: createFormNotifyHandler(deps) };
}

describe("form notification endpoint", () => {
  it("emails once for a fresh record", async () => {
    const api = setup(basvuru);
    expect(await (await api.handler(post({ tur: "tasiyici", id: ID }))).json()).toEqual({ sent: true });
    expect(await (await api.handler(post({ tur: "tasiyici", id: ID }))).json()).toEqual({ sent: false });
    expect(api.load).toHaveBeenCalledWith("tasiyici", ID);
    expect(api.notify).toHaveBeenCalledTimes(1);
  });

  it("rejects bad input, unknown and old records", async () => {
    const api = setup(null);
    expect((await api.handler(post({ tur: "profiles", id: ID }))).status).toBe(400);
    expect((await api.handler(post({ tur: "tasiyici", id: "x" }))).status).toBe(400);
    expect((await api.handler(post(null))).status).toBe(400);
    expect((await api.handler(post({ tur: "iletisim", id: ID }))).status).toBe(404);
    const eski = setup({ ...basvuru, kayit: { ...basvuru.kayit, created_at: new Date(NOW - 11 * 60_000).toISOString() } } as FormKaydi);
    expect(await (await eski.handler(post({ tur: "tasiyici", id: ID }))).json()).toEqual({ sent: false });
    expect(eski.notify).not.toHaveBeenCalled();
  });

  it("allows a retry after a failed email", async () => {
    const api = setup(mesaj);
    api.notify.mockRejectedValueOnce(new Error("Resend 500"));
    expect((await api.handler(post({ tur: "iletisim", id: ID }))).status).toBe(502);
    expect(await (await api.handler(post({ tur: "iletisim", id: ID }))).json()).toEqual({ sent: true });
  });

  it("builds escaped emails with a contact link", () => {
    const tasiyici = buildFormEmail(basvuru);
    expect(tasiyici.html).toContain('href="tel:05551234567"');
    expect(tasiyici.html).toContain("Ali &lt;b&gt;");
    expect(tasiyici.html).toContain("Damperli Kamyon");
    const iletisim = buildFormEmail(mesaj);
    expect(iletisim.html).toContain('href="mailto:a@example.com"');
    expect(iletisim.subject).not.toContain("\n");
  });
});

const sayfa = (el: JSX.Element) => render(<HelmetProvider><MemoryRouter>{el}</MemoryRouter></HelmetProvider>);

describe("public forms", () => {
  const doldur = (container: HTMLElement) => {
    const [ad, telefon, plaka] = Array.from(container.querySelectorAll("form input"));
    fireEvent.change(ad, { target: { value: "Ali Veli" } });
    fireEvent.change(telefon, { target: { value: "05551234567" } });
    fireEvent.change(plaka, { target: { value: "34 ABC 123" } });
    fireEvent.change(container.querySelector("form select")!, { target: { value: "tir" } });
    fireEvent.submit(container.querySelector("form")!);
  };

  it("saves a carrier application, then notifies with the same id, even if the email fails", async () => {
    const insert = vi.fn().mockResolvedValue({ error: null });
    mocks.from.mockReturnValue({ insert });
    mocks.invoke.mockRejectedValue(new Error("offline"));
    doldur(sayfa(<TasiyiciOlun />).container);
    await waitFor(() => expect(mocks.success).toHaveBeenCalled());
    const { id } = insert.mock.calls[0][0];
    expect(insert).toHaveBeenCalledWith(expect.objectContaining({ telefon: "05551234567", arac_tipi: "tir" }));
    expect(mocks.invoke).toHaveBeenCalledWith("form-bildirim", { body: { tur: "tasiyici", id } });
    expect(mocks.error).not.toHaveBeenCalled();
  });

  it("does not notify when saving fails", async () => {
    mocks.from.mockReturnValue({ insert: vi.fn().mockResolvedValue({ error: new Error("rls") }) });
    doldur(sayfa(<TasiyiciOlun />).container);
    await waitFor(() => expect(mocks.error).toHaveBeenCalled());
    expect(mocks.invoke).not.toHaveBeenCalled();
  });

  it("notifies for a contact message", async () => {
    const insert = vi.fn().mockResolvedValue({ error: null });
    mocks.from.mockReturnValue({ insert });
    mocks.invoke.mockResolvedValue({ data: { sent: true }, error: null });
    const { container } = sayfa(<Iletisim />);
    fireEvent.change(screen.getByLabelText("Ad Soyad"), { target: { value: "Ayşe" } });
    fireEvent.change(screen.getByLabelText("E-posta"), { target: { value: "a@example.com" } });
    fireEvent.change(screen.getByLabelText("Mesajınız"), { target: { value: "Merhaba" } });
    fireEvent.submit(container.querySelector("form")!);
    await waitFor(() => expect(mocks.success).toHaveBeenCalled());
    expect(mocks.invoke).toHaveBeenCalledWith("form-bildirim", { body: { tur: "iletisim", id: insert.mock.calls[0][0].id } });
  });
});

function tablo(rows: unknown[], guncellenen: unknown[]) {
  const update = vi.fn().mockReturnValue({ eq: () => ({ select: async () => ({ data: guncellenen, error: null }) }) });
  mocks.from.mockReturnValue({ select: () => ({ order: async () => ({ data: rows, error: null }) }), update });
  return update;
}

describe("admin inboxes", () => {
  it("lists carrier applications and updates their status", async () => {
    const update = tablo([{ ...basvuru.kayit, durum: "beklemede" }], [{ id: ID }]);
    render(<AdminTasiyicilar />);
    expect(await screen.findByText("05551234567")).toHaveAttribute("href", "tel:05551234567");
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "arandi" } });
    await waitFor(() => expect(screen.getByRole("combobox")).toHaveValue("arandi"));
    expect(update).toHaveBeenCalledWith({ durum: "arandi" });
  });

  it("keeps the old status when the update is blocked", async () => {
    tablo([{ ...basvuru.kayit, durum: "beklemede" }], []);
    render(<AdminTasiyicilar />);
    fireEvent.change(await screen.findByRole("combobox"), { target: { value: "arandi" } });
    await waitFor(() => expect(mocks.toast).toHaveBeenCalled());
    expect(screen.getByRole("combobox")).toHaveValue("beklemede");
  });

  it("lists contact messages and marks them read", async () => {
    const update = tablo([{ ...mesaj.kayit, okundu: false }], [{ id: ID }]);
    render(<AdminMesajlar />);
    fireEvent.click(await screen.findByRole("button", { name: "Okundu yap" }));
    expect(await screen.findByRole("button", { name: "Okunmadı yap" })).toBeInTheDocument();
    expect(update).toHaveBeenCalledWith({ okundu: true });
  });
});
