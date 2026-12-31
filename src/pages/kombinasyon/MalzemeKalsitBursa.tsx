import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeKalsitBursa = () => (
  <KombinasyonSayfasi
    malzemeSlug="kalsit"
    sehirSlug="bursa"
    title={`Bursa Kalsit Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Bursa'da kalsit fiyatları ${FIYAT_YILI}: 1.500–4.000 TL/ton. DOSAB, NOSAB ve Nilüfer'e silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/kalsit/bursa"
    keywords="bursa kalsit fiyatları, bursa kalsit, kalsit bursa, bursa kalsit ton fiyatı, bursa kalsit teslimat"
  />
);

export default MalzemeKalsitBursa;
