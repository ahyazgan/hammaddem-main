import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeStabilizeBursa = () => (
  <KombinasyonSayfasi
    malzemeSlug="stabilize"
    sehirSlug="bursa"
    title={`Bursa Stabilize Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`Bursa'da stabilize fiyatları ${FIYAT_YILI}: 350–550 TL/ton. DOSAB, NOSAB ve Nilüfer'e damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/stabilize/bursa"
    keywords="bursa stabilize fiyatları, bursa stabilize, stabilize bursa, bursa stabilize ton fiyatı, bursa stabilize teslimat"
  />
);

export default MalzemeStabilizeBursa;
