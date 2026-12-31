import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeCimentoIzmir = () => (
  <KombinasyonSayfasi
    malzemeSlug="cimento"
    sehirSlug="izmir"
    title={`İzmir Çimento Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`İzmir'de çimento fiyatları ${FIYAT_YILI}: 3.000–4.800 TL/ton. Aliağa, Torbalı ve Kemalpaşa'ya silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/cimento/izmir"
    keywords="i̇zmir çimento fiyatları, i̇zmir çimento, çimento i̇zmir, i̇zmir çimento ton fiyatı, i̇zmir çimento teslimat"
  />
);

export default MalzemeCimentoIzmir;
