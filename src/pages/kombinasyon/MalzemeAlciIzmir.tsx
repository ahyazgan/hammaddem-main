import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeAlciIzmir = () => (
  <KombinasyonSayfasi
    malzemeSlug="alci"
    sehirSlug="izmir"
    title={`İzmir Alçı Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`İzmir'de alçı fiyatları ${FIYAT_YILI}: 3.000–6.000 TL/ton. Aliağa, Torbalı ve Kemalpaşa'ya silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/alci/izmir"
    keywords="i̇zmir alçı fiyatları, i̇zmir alçı, alçı i̇zmir, i̇zmir alçı ton fiyatı, i̇zmir alçı teslimat"
  />
);

export default MalzemeAlciIzmir;
