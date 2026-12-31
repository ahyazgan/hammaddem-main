import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeAlciIstanbul = () => (
  <KombinasyonSayfasi
    malzemeSlug="alci"
    sehirSlug="istanbul"
    title={`İstanbul Alçı Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`İstanbul'da alçı fiyatları ${FIYAT_YILI}: 3.000–6.000 TL/ton. Avrupa ve Anadolu yakası şantiyelerine silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/alci/istanbul"
    keywords="i̇stanbul alçı fiyatları, i̇stanbul alçı, alçı i̇stanbul, i̇stanbul alçı ton fiyatı, i̇stanbul alçı teslimat"
  />
);

export default MalzemeAlciIstanbul;
