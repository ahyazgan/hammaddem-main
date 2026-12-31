import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeKumIzmir = () => (
  <KombinasyonSayfasi
    malzemeSlug="kum"
    sehirSlug="izmir"
    title={`İzmir Kum Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`İzmir'de kum fiyatları ${FIYAT_YILI}: 450–850 TL/ton. Aliağa, Torbalı ve Kemalpaşa'ya damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/kum/izmir"
    keywords="i̇zmir kum fiyatları, i̇zmir kum, kum i̇zmir, i̇zmir kum ton fiyatı, i̇zmir kum teslimat"
  />
);

export default MalzemeKumIzmir;
