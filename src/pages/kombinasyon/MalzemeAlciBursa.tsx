import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeAlciBursa = () => (
  <KombinasyonSayfasi
    malzemeSlug="alci"
    sehirSlug="bursa"
    title={`Bursa Alçı Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Bursa'da alçı fiyatları ${FIYAT_YILI}: 3.000–6.000 TL/ton. DOSAB, NOSAB ve Nilüfer'e silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/alci/bursa"
    keywords="bursa alçı fiyatları, bursa alçı, alçı bursa, bursa alçı ton fiyatı, bursa alçı teslimat"
  />
);

export default MalzemeAlciBursa;
