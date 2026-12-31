import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeMermerTozuIstanbul = () => (
  <KombinasyonSayfasi
    malzemeSlug="mermer-tozu"
    sehirSlug="istanbul"
    title={`İstanbul Mermer Tozu Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`İstanbul'da mermer tozu fiyatları ${FIYAT_YILI}: 1.200–3.500 TL/ton. Avrupa ve Anadolu yakası şantiyelerine silobas ile teslimat. İşinize özel net teklif.`}
    canonical="https://hammaddem.co/malzeme/mermer-tozu/istanbul"
    keywords="i̇stanbul mermer tozu fiyatları, i̇stanbul mermer tozu, mermer tozu i̇stanbul, i̇stanbul mermer tozu ton fiyatı, i̇stanbul mermer tozu teslimat"
  />
);

export default MalzemeMermerTozuIstanbul;
