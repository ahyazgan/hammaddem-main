import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeCakilKocaeli = () => (
  <KombinasyonSayfasi
    malzemeSlug="cakil"
    sehirSlug="kocaeli"
    title={`Kocaeli Çakıl Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`Kocaeli'nde çakıl fiyatları ${FIYAT_YILI}: 450–700 TL/ton. Gebze, Dilovası ve İzmit'e damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/cakil/kocaeli"
    keywords="kocaeli çakıl fiyatları, kocaeli çakıl, çakıl kocaeli, kocaeli çakıl ton fiyatı, kocaeli çakıl teslimat"
  />
);

export default MalzemeCakilKocaeli;
