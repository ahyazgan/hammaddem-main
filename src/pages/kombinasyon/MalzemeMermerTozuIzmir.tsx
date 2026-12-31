import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeMermerTozuIzmir = () => (
  <KombinasyonSayfasi
    malzemeSlug="mermer-tozu"
    sehirSlug="izmir"
    title={`İzmir Mermer Tozu Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`İzmir'de mermer tozu fiyatları ${FIYAT_YILI}: 1.200–3.500 TL/ton. Aliağa, Torbalı ve Kemalpaşa'ya silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/mermer-tozu/izmir"
    keywords="i̇zmir mermer tozu fiyatları, i̇zmir mermer tozu, mermer tozu i̇zmir, i̇zmir mermer tozu ton fiyatı, i̇zmir mermer tozu teslimat"
  />
);

export default MalzemeMermerTozuIzmir;
