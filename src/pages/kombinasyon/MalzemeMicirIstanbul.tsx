import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeMicirIstanbul = () => (
  <KombinasyonSayfasi
    malzemeSlug="micir"
    sehirSlug="istanbul"
    title={`İstanbul Mıcır Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`İstanbul'da mıcır fiyatları ${FIYAT_YILI}: 450–720 TL/ton. Avrupa ve Anadolu yakası şantiyelerine damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/micir/istanbul"
    keywords="i̇stanbul mıcır fiyatları, i̇stanbul mıcır, mıcır i̇stanbul, i̇stanbul mıcır ton fiyatı, i̇stanbul mıcır teslimat"
  />
);

export default MalzemeMicirIstanbul;
