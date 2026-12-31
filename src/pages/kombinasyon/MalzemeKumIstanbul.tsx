import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeKumIstanbul = () => (
  <KombinasyonSayfasi
    malzemeSlug="kum"
    sehirSlug="istanbul"
    title={`İstanbul Kum Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`İstanbul'da kum fiyatları ${FIYAT_YILI}: 450–850 TL/ton. Avrupa ve Anadolu yakası şantiyelerine damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/kum/istanbul"
    keywords="i̇stanbul kum fiyatları, i̇stanbul kum, kum i̇stanbul, i̇stanbul kum ton fiyatı, i̇stanbul kum teslimat"
  />
);

export default MalzemeKumIstanbul;
