import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeMicirAnkara = () => (
  <KombinasyonSayfasi
    malzemeSlug="micir"
    sehirSlug="ankara"
    title={`Ankara Mıcır Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`Ankara'da mıcır fiyatları ${FIYAT_YILI}: 450–720 TL/ton. OSTİM, İvedik ve Sincan bölgelerine damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/micir/ankara"
    keywords="ankara mıcır fiyatları, ankara mıcır, mıcır ankara, ankara mıcır ton fiyatı, ankara mıcır teslimat"
  />
);

export default MalzemeMicirAnkara;
