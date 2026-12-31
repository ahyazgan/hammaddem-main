import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeStabilizeIzmir = () => (
  <KombinasyonSayfasi
    malzemeSlug="stabilize"
    sehirSlug="izmir"
    title={`İzmir Stabilize Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`İzmir'de stabilize fiyatları ${FIYAT_YILI}: 350–550 TL/ton. Aliağa, Torbalı ve Kemalpaşa'ya damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/stabilize/izmir"
    keywords="i̇zmir stabilize fiyatları, i̇zmir stabilize, stabilize i̇zmir, i̇zmir stabilize ton fiyatı, i̇zmir stabilize teslimat"
  />
);

export default MalzemeStabilizeIzmir;
