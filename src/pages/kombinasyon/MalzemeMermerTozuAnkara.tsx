import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeMermerTozuAnkara = () => (
  <KombinasyonSayfasi
    malzemeSlug="mermer-tozu"
    sehirSlug="ankara"
    title={`Ankara Mermer Tozu Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Ankara'da mermer tozu fiyatları ${FIYAT_YILI}: 1.200–3.500 TL/ton. OSTİM, İvedik ve Sincan bölgelerine silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/mermer-tozu/ankara"
    keywords="ankara mermer tozu fiyatları, ankara mermer tozu, mermer tozu ankara, ankara mermer tozu ton fiyatı, ankara mermer tozu teslimat"
  />
);

export default MalzemeMermerTozuAnkara;
