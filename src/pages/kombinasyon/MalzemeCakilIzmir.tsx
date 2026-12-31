import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeCakilIzmir = () => (
  <KombinasyonSayfasi
    malzemeSlug="cakil"
    sehirSlug="izmir"
    title={`İzmir Çakıl Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`İzmir'de çakıl fiyatları ${FIYAT_YILI}: 450–700 TL/ton. Aliağa, Torbalı ve Kemalpaşa'ya damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/cakil/izmir"
    keywords="i̇zmir çakıl fiyatları, i̇zmir çakıl, çakıl i̇zmir, i̇zmir çakıl ton fiyatı, i̇zmir çakıl teslimat"
  />
);

export default MalzemeCakilIzmir;
