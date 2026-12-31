import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeKirecAnkara = () => (
  <KombinasyonSayfasi
    malzemeSlug="kirec"
    sehirSlug="ankara"
    title={`Ankara Kireç Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Ankara'da kireç fiyatları ${FIYAT_YILI}: 2.000–5.000 TL/ton. OSTİM, İvedik ve Sincan bölgelerine silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/kirec/ankara"
    keywords="ankara kireç fiyatları, ankara kireç, kireç ankara, ankara kireç ton fiyatı, ankara kireç teslimat"
  />
);

export default MalzemeKirecAnkara;
