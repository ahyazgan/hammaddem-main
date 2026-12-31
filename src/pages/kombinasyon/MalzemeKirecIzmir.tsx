import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeKirecIzmir = () => (
  <KombinasyonSayfasi
    malzemeSlug="kirec"
    sehirSlug="izmir"
    title={`İzmir Kireç Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`İzmir'de kireç fiyatları ${FIYAT_YILI}: 2.000–5.000 TL/ton. Aliağa, Torbalı ve Kemalpaşa'ya silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/kirec/izmir"
    keywords="i̇zmir kireç fiyatları, i̇zmir kireç, kireç i̇zmir, i̇zmir kireç ton fiyatı, i̇zmir kireç teslimat"
  />
);

export default MalzemeKirecIzmir;
