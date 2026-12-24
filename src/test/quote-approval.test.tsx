import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import SiparislerimView from "@/components/dashboard/SiparislerimView";

const mocks = vi.hoisted(() => ({ from: vi.fn(), toast: vi.fn(), invoke: vi.fn(), refresh: vi.fn() }));
const auth = vi.hoisted(() => ({ user: { id: "customer-1" } }));
vi.mock("@/contexts/AuthContext", () => ({ useAuth: () => auth }));
vi.mock("@/contexts/TaleplerContext", () => ({ useTalepler: () => ({ refresh: mocks.refresh }) }));
vi.mock("@/hooks/use-toast", () => ({ toast: mocks.toast }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: {
  from: mocks.from, functions: { invoke: mocks.invoke }, channel: () => ({ on: () => ({ subscribe: () => ({}) }) }), removeChannel: vi.fn(),
} }));
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.clearAllMocks(); });

const terms = { priceBasis: "unit", vat: "excluded", scope: "Kum", exclusions: "", delivery: "Tuzla", payment: "Peşin", validUntil: "2999-01-01" };
const quote = { id: "request-1", talep_no: "HMD-TEST", kategori: "insaat", malzeme: "Kum", miktar: 100, birim: "Ton", durum: "teklif", teklif_fiyat: 250, teklif_detaylari: terms as unknown, created_at: "2026-12-20T10:00:00.123456+00:00", updated_at: "2026-12-21T10:00:00.123456+00:00" };

async function open(request: typeof quote, result: { error: unknown } = { error: null }) {
  let saved = false;
  const query = { eq: vi.fn(), select: vi.fn(), single: vi.fn().mockImplementation(async () => { if (!result.error) saved = true; return result; }) };
  query.eq.mockReturnValue(query); query.select.mockReturnValue(query);
  const update = vi.fn().mockReturnValue(query);
  const read = vi.fn().mockImplementation(async () => ({ data: [saved ? { ...request, durum: "onaylandi" } : request] }));
  mocks.from.mockReturnValue({ select: () => ({ eq: () => ({ order: read }) }), update });
  render(<SiparislerimView />);
  fireEvent.click(await screen.findByText("#HMD-TEST"));
  return { query, update };
}

describe("customer quote approval", () => {
  it("shows the total, approves exactly the quote on screen and notifies the team", async () => {
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(true);
    const { query, update } = await open(quote);
    fireEvent.click(screen.getByRole("button", { name: "Teklifi Onayla" }));
    await waitFor(() => expect(mocks.toast).toHaveBeenCalledWith(expect.objectContaining({ title: "Teklif onaylandı" })));
    expect(confirm.mock.calls[0][0]).toContain("25.000,00 ₺ (KDV hariç)");
    expect(update).toHaveBeenCalledWith({ durum: "onaylandi" });
    expect(query.eq).toHaveBeenCalledWith("user_id", "customer-1");
    expect(query.eq).toHaveBeenCalledWith("durum", "teklif");
    expect(query.eq).toHaveBeenCalledWith("updated_at", quote.updated_at);
    expect(mocks.invoke).toHaveBeenCalledWith("talep-bildirim", { body: { talepId: "request-1", olay: "onay" } });
    await waitFor(() => expect(screen.queryByRole("button", { name: "Teklifi Onayla" })).not.toBeInTheDocument());
    expect(mocks.refresh).toHaveBeenCalled();
  });

  it("does nothing when the customer backs out", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(false);
    const { update } = await open(quote);
    fireEvent.click(screen.getByRole("button", { name: "Teklifi Onayla" }));
    expect(update).not.toHaveBeenCalled();
  });

  it("reports a changed quote and does not notify the team", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    await open(quote, { error: { message: "stale" } });
    fireEvent.click(screen.getByRole("button", { name: "Teklifi Onayla" }));
    await waitFor(() => expect(mocks.toast).toHaveBeenCalledWith(expect.objectContaining({ title: "Teklif onaylanamadı", variant: "destructive" })));
    expect(mocks.invoke).not.toHaveBeenCalled();
    await waitFor(() => expect(screen.getByRole("button", { name: "Teklifi Onayla" })).toBeEnabled());
  });

  it.each([
    ["expired", { ...quote, teklif_detaylari: { ...terms, validUntil: "2020-01-01" } }],
    ["without terms", { ...quote, teklif_detaylari: null }],
    ["still waiting", { ...quote, durum: "bekliyor" }],
    ["already approved", { ...quote, durum: "onaylandi" }],
  ])("offers no approval when the quote is %s", async (_name, request) => {
    await open(request);
    expect(screen.queryByRole("button", { name: "Teklifi Onayla" })).not.toBeInTheDocument();
  });
});
