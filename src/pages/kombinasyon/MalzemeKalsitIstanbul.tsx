import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeKalsitIstanbul = () => (
  <KombinasyonSayfasi
    malzemeSlug="kalsit"
    sehirSlug="istanbul"
    title={`İstanbul Kalsit Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`İstanbul'da kalsit fiyatları ${FIYAT_YILI}: 1.500–4.000 TL/ton. Avrupa ve Anadolu yakası şantiyelerine silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/kalsit/istanbul"
    keywords="i̇stanbul kalsit fiyatları, i̇stanbul kalsit, kalsit i̇stanbul, i̇stanbul kalsit ton fiyatı, i̇stanbul kalsit teslimat"
  />
);

export default MalzemeKalsitIstanbul;
