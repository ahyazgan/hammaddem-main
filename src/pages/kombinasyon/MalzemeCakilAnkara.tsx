import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeCakilAnkara = () => (
  <KombinasyonSayfasi
    malzemeSlug="cakil"
    sehirSlug="ankara"
    title={`Ankara Çakıl Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`Ankara'da çakıl fiyatları ${FIYAT_YILI}: 450–700 TL/ton. OSTİM, İvedik ve Sincan bölgelerine damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/cakil/ankara"
    keywords="ankara çakıl fiyatları, ankara çakıl, çakıl ankara, ankara çakıl ton fiyatı, ankara çakıl teslimat"
  />
);

export default MalzemeCakilAnkara;
