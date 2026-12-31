import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeAlciKocaeli = () => (
  <KombinasyonSayfasi
    malzemeSlug="alci"
    sehirSlug="kocaeli"
    title={`Kocaeli Alçı Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Kocaeli'nde alçı fiyatları ${FIYAT_YILI}: 3.000–6.000 TL/ton. Gebze, Dilovası ve İzmit'e silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/alci/kocaeli"
    keywords="kocaeli alçı fiyatları, kocaeli alçı, alçı kocaeli, kocaeli alçı ton fiyatı, kocaeli alçı teslimat"
  />
);

export default MalzemeAlciKocaeli;
