import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeKumAnkara = () => (
  <KombinasyonSayfasi
    malzemeSlug="kum"
    sehirSlug="ankara"
    title={`Ankara Kum Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`Ankara'da kum fiyatları ${FIYAT_YILI}: 450–850 TL/ton. OSTİM, İvedik ve Sincan bölgelerine damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/kum/ankara"
    keywords="ankara kum fiyatları, ankara kum, kum ankara, ankara kum ton fiyatı, ankara kum teslimat"
  />
);

export default MalzemeKumAnkara;
