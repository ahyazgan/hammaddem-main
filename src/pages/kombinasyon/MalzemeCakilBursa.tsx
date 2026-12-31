import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeCakilBursa = () => (
  <KombinasyonSayfasi
    malzemeSlug="cakil"
    sehirSlug="bursa"
    title={`Bursa Çakıl Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`Bursa'da çakıl fiyatları ${FIYAT_YILI}: 450–700 TL/ton. DOSAB, NOSAB ve Nilüfer'e damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/cakil/bursa"
    keywords="bursa çakıl fiyatları, bursa çakıl, çakıl bursa, bursa çakıl ton fiyatı, bursa çakıl teslimat"
  />
);

export default MalzemeCakilBursa;
