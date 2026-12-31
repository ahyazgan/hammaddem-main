import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeKumBursa = () => (
  <KombinasyonSayfasi
    malzemeSlug="kum"
    sehirSlug="bursa"
    title={`Bursa Kum Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`Bursa'da kum fiyatları ${FIYAT_YILI}: 450–850 TL/ton. DOSAB, NOSAB ve Nilüfer'e damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/kum/bursa"
    keywords="bursa kum fiyatları, bursa kum, kum bursa, bursa kum ton fiyatı, bursa kum teslimat"
  />
);

export default MalzemeKumBursa;
