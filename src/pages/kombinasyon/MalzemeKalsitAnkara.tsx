import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeKalsitAnkara = () => (
  <KombinasyonSayfasi
    malzemeSlug="kalsit"
    sehirSlug="ankara"
    title={`Ankara Kalsit Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Ankara'da kalsit fiyatları ${FIYAT_YILI}: 1.500–4.000 TL/ton. OSTİM, İvedik ve Sincan bölgelerine silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/kalsit/ankara"
    keywords="ankara kalsit fiyatları, ankara kalsit, kalsit ankara, ankara kalsit ton fiyatı, ankara kalsit teslimat"
  />
);

export default MalzemeKalsitAnkara;
