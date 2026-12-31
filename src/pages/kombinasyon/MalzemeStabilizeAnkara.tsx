import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeStabilizeAnkara = () => (
  <KombinasyonSayfasi
    malzemeSlug="stabilize"
    sehirSlug="ankara"
    title={`Ankara Stabilize Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`Ankara'da stabilize fiyatları ${FIYAT_YILI}: 350–550 TL/ton. OSTİM, İvedik ve Sincan bölgelerine damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/stabilize/ankara"
    keywords="ankara stabilize fiyatları, ankara stabilize, stabilize ankara, ankara stabilize ton fiyatı, ankara stabilize teslimat"
  />
);

export default MalzemeStabilizeAnkara;
