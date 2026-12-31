import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { FIYAT_YILI, FIYAT_YILINDA } from "@/lib/yil";

const { ROUTES } = createRequire(import.meta.url)("../../scripts/generate-sitemap.cjs") as {
  ROUTES: { path: string; lastmod?: string }[];
};

const dosyalar = (dizin: string): string[] =>
  readdirSync(dizin, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? dosyalar(join(dizin, e.name)) : [join(dizin, e.name)],
  );

describe("SEO kuralları", () => {
  it("sayfalarda yıl elle yazılmaz", () => {
    // Gerçek tarih/tarife bilgisi olan satırlar serbest
    const serbest = /Son güncelleme|İBB'nin 2026|2026 tarifelerinden özet|HMD-2026/;
    const bulunan = dosyalar("src/pages")
      .filter((d) => d.endsWith(".tsx"))
      .flatMap((d) =>
        readFileSync(d, "utf8")
          .split("\n")
          .filter((s) => /\b202[6-9]\b/.test(s) && !serbest.test(s))
          .map((s) => `${d}: ${s.trim().slice(0, 80)}`),
      );
    expect(bulunan).toEqual([]);
  });

  it("yılın eki doğru yazılır", () => {
    const beklenen: Record<number, string> = { 2026: "2026'da", 2027: "2027'de", 2028: "2028'de" };
    expect(FIYAT_YILINDA).toBe(beklenen[FIYAT_YILI]);
  });

  it("site haritası tarihleri geçerli ve sayfa adresleri tekildir", () => {
    ROUTES.forEach((r) => r.lastmod && expect(r.lastmod).toMatch(/^\d{4}-\d{2}-\d{2}$/));
    expect(new Set(ROUTES.map((r) => r.path)).size).toBe(ROUTES.length);
  });
});
