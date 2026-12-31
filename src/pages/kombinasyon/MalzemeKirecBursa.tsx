import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeKirecBursa = () => (
  <KombinasyonSayfasi
    malzemeSlug="kirec"
    sehirSlug="bursa"
    title={`Bursa Kireç Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Bursa'da kireç fiyatları ${FIYAT_YILI}: 2.000–5.000 TL/ton. DOSAB, NOSAB ve Nilüfer'e silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/kirec/bursa"
    keywords="bursa kireç fiyatları, bursa kireç, kireç bursa, bursa kireç ton fiyatı, bursa kireç teslimat"
  />
);

export default MalzemeKirecBursa;
