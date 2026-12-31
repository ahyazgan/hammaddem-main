import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeMicirKocaeli = () => (
  <KombinasyonSayfasi
    malzemeSlug="micir"
    sehirSlug="kocaeli"
    title={`Kocaeli Mıcır Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`Kocaeli'nde mıcır fiyatları ${FIYAT_YILI}: 450–720 TL/ton. Gebze, Dilovası ve İzmit'e damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/micir/kocaeli"
    keywords="kocaeli mıcır fiyatları, kocaeli mıcır, mıcır kocaeli, kocaeli mıcır ton fiyatı, kocaeli mıcır teslimat"
  />
);

export default MalzemeMicirKocaeli;
