import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeStabilizeKocaeli = () => (
  <KombinasyonSayfasi
    malzemeSlug="stabilize"
    sehirSlug="kocaeli"
    title={`Kocaeli Stabilize Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`Kocaeli'nde stabilize fiyatları ${FIYAT_YILI}: 350–550 TL/ton. Gebze, Dilovası ve İzmit'e damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/stabilize/kocaeli"
    keywords="kocaeli stabilize fiyatları, kocaeli stabilize, stabilize kocaeli, kocaeli stabilize ton fiyatı, kocaeli stabilize teslimat"
  />
);

export default MalzemeStabilizeKocaeli;
