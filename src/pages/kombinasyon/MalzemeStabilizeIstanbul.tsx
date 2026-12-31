import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeStabilizeIstanbul = () => (
  <KombinasyonSayfasi
    malzemeSlug="stabilize"
    sehirSlug="istanbul"
    title={`İstanbul Stabilize Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`İstanbul'da stabilize fiyatları ${FIYAT_YILI}: 350–550 TL/ton. Avrupa ve Anadolu yakası şantiyelerine damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/stabilize/istanbul"
    keywords="i̇stanbul stabilize fiyatları, i̇stanbul stabilize, stabilize i̇stanbul, i̇stanbul stabilize ton fiyatı, i̇stanbul stabilize teslimat"
  />
);

export default MalzemeStabilizeIstanbul;
