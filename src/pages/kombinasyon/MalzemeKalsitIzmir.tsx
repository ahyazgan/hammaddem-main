import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeKalsitIzmir = () => (
  <KombinasyonSayfasi
    malzemeSlug="kalsit"
    sehirSlug="izmir"
    title={`İzmir Kalsit Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`İzmir'de kalsit fiyatları ${FIYAT_YILI}: 1.500–4.000 TL/ton. Aliağa, Torbalı ve Kemalpaşa'ya silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/kalsit/izmir"
    keywords="i̇zmir kalsit fiyatları, i̇zmir kalsit, kalsit i̇zmir, i̇zmir kalsit ton fiyatı, i̇zmir kalsit teslimat"
  />
);

export default MalzemeKalsitIzmir;
