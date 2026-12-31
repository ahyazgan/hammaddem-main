import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeKumKocaeli = () => (
  <KombinasyonSayfasi
    malzemeSlug="kum"
    sehirSlug="kocaeli"
    title={`Kocaeli Kum Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`Kocaeli'nde kum fiyatları ${FIYAT_YILI}: 450–850 TL/ton. Gebze, Dilovası ve İzmit'e damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/kum/kocaeli"
    keywords="kocaeli kum fiyatları, kocaeli kum, kum kocaeli, kocaeli kum ton fiyatı, kocaeli kum teslimat"
  />
);

export default MalzemeKumKocaeli;
