import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeMicirIzmir = () => (
  <KombinasyonSayfasi
    malzemeSlug="micir"
    sehirSlug="izmir"
    title={`İzmir Mıcır Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`İzmir'de mıcır fiyatları ${FIYAT_YILI}: 450–720 TL/ton. Aliağa, Torbalı ve Kemalpaşa'ya damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/micir/izmir"
    keywords="i̇zmir mıcır fiyatları, i̇zmir mıcır, mıcır i̇zmir, i̇zmir mıcır ton fiyatı, i̇zmir mıcır teslimat"
  />
);

export default MalzemeMicirIzmir;
