import { act, render, screen, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ErrorBoundary from "@/components/ErrorBoundary";
import { onYuklenenSayfayiSakla } from "@/lib/onYuklenenSayfa";

vi.mock("@/components/landing/Navbar", () => ({ default: () => null }));
vi.mock("@/components/landing/Footer", () => ({ default: () => null }));

const Patla = ({ mesaj }: { mesaj: string }) => {
  throw new Error(mesaj);
};
const PARCA_HATASI = "Failed to fetch dynamically imported module: /assets/x.js";

const goster = async (mesaj: string) => {
  render(
    <HelmetProvider>
      <MemoryRouter>
        <ErrorBoundary>
          <Patla mesaj={mesaj} />
        </ErrorBoundary>
      </MemoryRouter>
    </HelmetProvider>,
  );
  // Helmet head'i requestAnimationFrame ile günceller
  await act(() => new Promise((r) => setTimeout(r, 50)));
};

const hazirSayfa = (canonicalYolu: string) => {
  document.head.innerHTML = `<title>Kum</title><link rel="canonical" href="https://hammaddem.co${canonicalYolu}"><meta name="robots" content="index, follow">`;
  const kok = document.createElement("div");
  kok.innerHTML = "<h1>Kum Fiyatları</h1>";
  onYuklenenSayfayiSakla(kok);
};

describe("hata ekranı", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    window.history.replaceState({}, "", "/malzeme/kum");
  });
  afterEach(() => {
    vi.restoreAllMocks();
    document.head.innerHTML = "";
  });

  it("sayfanın Google etiketlerine dokunmaz", async () => {
    hazirSayfa("/malzeme/kum");
    await goster("beklenmeyen");
    expect(screen.getByText("500")).toBeInTheDocument();
    expect(document.title).toBe("Kum");
    expect(document.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("index, follow");
    expect(document.querySelector('link[rel="canonical"]')).not.toBeNull();
  });

  it("sayfa parçası indirilemezse hazır sayfayı gösterir", async () => {
    hazirSayfa("/malzeme/kum");
    await goster(PARCA_HATASI);
    await waitFor(() => expect(screen.getByRole("heading", { name: "Kum Fiyatları" })).toBeInTheDocument());
    expect(screen.queryByText("500")).toBeNull();
    expect(screen.getByRole("button", { name: "Yenile" })).toBeInTheDocument();
  });

  it("başka sayfanın kabuğunu göstermez", async () => {
    hazirSayfa("/");
    await goster(PARCA_HATASI);
    expect(screen.getByText("500")).toBeInTheDocument();
  });
});
