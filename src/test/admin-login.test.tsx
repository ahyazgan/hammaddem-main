import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Admin from "@/pages/Admin";
import Giris from "@/pages/Giris";

type Listener = (event: string, session: { user: { id: string; email: string } } | null) => void;
const mocks = vi.hoisted(() => ({ listener: null as unknown, role: vi.fn(), signIn: vi.fn(), oauth: vi.fn(), signOut: vi.fn(), toast: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      onAuthStateChange: (cb: unknown) => { mocks.listener = cb; return { data: { subscription: { unsubscribe: () => undefined } } }; },
      signInWithPassword: mocks.signIn, signInWithOAuth: mocks.oauth, signOut: mocks.signOut,
    },
    from: () => ({ select: () => ({ eq: () => ({ eq: () => ({ maybeSingle: mocks.role }) }) }) }),
  },
}));
vi.mock("@/hooks/use-toast", () => ({ useToast: () => ({ toast: mocks.toast }) }));
vi.mock("@/components/dashboard/AdminPanel", () => ({ default: () => <p>PANEL</p> }));

afterEach(() => { cleanup(); vi.resetAllMocks(); });

const session = { user: { id: "u1", email: "yonetici@example.com" } };
const emit = (s: typeof session | null, event = "SIGNED_IN") => act(async () => { (mocks.listener as Listener)(event, s); });
const app = (path: string) => render(
  <HelmetProvider><MemoryRouter initialEntries={[path]}><AuthProvider><Routes>
    <Route path="/giris" element={<Giris />} />
    <Route path="/admin" element={<Admin />} />
    <Route path="/dashboard" element={<p>MUSTERI</p>} />
  </Routes></AuthProvider></MemoryRouter></HelmetProvider>,
);

describe("admin login", () => {
  it("sends an admin to the admin panel and a customer to the dashboard", async () => {
    mocks.role.mockResolvedValue({ data: { role: "admin" }, error: null });
    app("/giris");
    await emit(session);
    expect(await screen.findByText("PANEL")).toBeInTheDocument();
    cleanup();
    mocks.role.mockResolvedValue({ data: null, error: null });
    app("/giris");
    await emit(session);
    expect(await screen.findByText("MUSTERI")).toBeInTheDocument();
  });

  it("does not show access denied while the role is still loading", async () => {
    let resolve!: (v: unknown) => void;
    mocks.role.mockReturnValue(new Promise(r => { resolve = r; }));
    app("/admin");
    await emit(session, "INITIAL_SESSION");
    expect(screen.queryByText("Erişim Reddedildi")).not.toBeInTheDocument();
    await act(async () => resolve({ data: { role: "admin" }, error: null }));
    expect(await screen.findByText("PANEL")).toBeInTheDocument();
  });

  it("keeps the admin signed in when a later role check fails", async () => {
    mocks.role.mockResolvedValueOnce({ data: { role: "admin" }, error: null }).mockResolvedValue({ data: null, error: new Error("offline") });
    app("/admin");
    await emit(session);
    await emit(session, "TOKEN_REFRESHED");
    expect(screen.getByText("PANEL")).toBeInTheDocument();
  });

  it("denies access when the first role check fails, and lets the visitor switch accounts", async () => {
    mocks.role.mockResolvedValue({ data: null, error: new Error("offline") });
    mocks.signOut.mockImplementation(async () => { (mocks.listener as Listener)("SIGNED_OUT", null); });
    app("/admin");
    await emit(session);
    expect(await screen.findByText("Erişim Reddedildi")).toBeInTheDocument();
    expect(screen.getByText("yonetici@example.com")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Farklı Hesapla Giriş Yap" }));
    expect(await screen.findByRole("button", { name: "Google ile Giriş Yap" })).toBeInTheDocument();
  });

  it("asks Google which account to use and returns to the login redirect", async () => {
    mocks.oauth.mockResolvedValue({ error: null });
    app("/giris");
    await emit(null, "INITIAL_SESSION");
    fireEvent.click(screen.getByRole("button", { name: "Google ile Giriş Yap" }));
    await waitFor(() => expect(mocks.oauth).toHaveBeenCalledWith({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/giris`, queryParams: { prompt: "select_account" } },
    }));
  });
});
