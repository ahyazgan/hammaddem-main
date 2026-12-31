import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeAlciAnkara = () => (
  <KombinasyonSayfasi
    malzemeSlug="alci"
    sehirSlug="ankara"
    title={`Ankara Alçı Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Ankara'da alçı fiyatları ${FIYAT_YILI}: 3.000–6.000 TL/ton. OSTİM, İvedik ve Sincan bölgelerine silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/alci/ankara"
    keywords="ankara alçı fiyatları, ankara alçı, alçı ankara, ankara alçı ton fiyatı, ankara alçı teslimat"
  />
);

export default MalzemeAlciAnkara;
