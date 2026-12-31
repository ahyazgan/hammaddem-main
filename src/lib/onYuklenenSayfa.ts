// Sunucudan hazır (prerender) gelen sayfanın HTML'i, React onu değiştirmeden önce burada saklanır.
// Sayfa parçası (chunk) indirilemezse hata ekranı yerine bu içerik gösterilir.
let kayit: { yol: string; html: string } | null = null;

const yolTemizle = (yol: string) => yol.replace(/\/+$/, "") || "/";

export const onYuklenenSayfayiSakla = (kok: HTMLElement) => {
  // Hazır HTML'i olmayan adresler ana sayfa kabuğuyla açılır; canonical başka sayfayı gösteriyorsa saklama.
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
  const yol = yolTemizle(window.location.pathname);
  kayit =
    kok.innerHTML.trim() && canonical && yolTemizle(new URL(canonical).pathname) === yol
      ? { yol, html: kok.innerHTML }
      : null;
};

export const onYuklenenSayfa = () =>
  kayit && kayit.yol === yolTemizle(window.location.pathname) ? kayit.html : null;

export const parcaYuklemeHatasiMi = (hata: unknown) =>
  /dynamically imported module|importing a module script failed|unable to preload|loading chunk/i.test(
    hata instanceof Error ? hata.message : String(hata),
  );
