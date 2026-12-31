import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeCakilIstanbul = () => (
  <KombinasyonSayfasi
    malzemeSlug="cakil"
    sehirSlug="istanbul"
    title={`İstanbul Çakıl Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`İstanbul'da çakıl fiyatları ${FIYAT_YILI}: 450–700 TL/ton. Avrupa ve Anadolu yakası şantiyelerine damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/cakil/istanbul"
    keywords="i̇stanbul çakıl fiyatları, i̇stanbul çakıl, çakıl i̇stanbul, i̇stanbul çakıl ton fiyatı, i̇stanbul çakıl teslimat"
  />
);

export default MalzemeCakilIstanbul;
