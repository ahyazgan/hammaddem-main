import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeKirecIstanbul = () => (
  <KombinasyonSayfasi
    malzemeSlug="kirec"
    sehirSlug="istanbul"
    title={`İstanbul Kireç Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`İstanbul'da kireç fiyatları ${FIYAT_YILI}: 2.000–5.000 TL/ton. Avrupa ve Anadolu yakası şantiyelerine silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/kirec/istanbul"
    keywords="i̇stanbul kireç fiyatları, i̇stanbul kireç, kireç i̇stanbul, i̇stanbul kireç ton fiyatı, i̇stanbul kireç teslimat"
  />
);

export default MalzemeKirecIstanbul;
