import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeMicirBursa = () => (
  <KombinasyonSayfasi
    malzemeSlug="micir"
    sehirSlug="bursa"
    title={`Bursa Mıcır Fiyatları ${FIYAT_YILI} | Damperli Teslimat`}
    description={`Bursa'da mıcır fiyatları ${FIYAT_YILI}: 450–720 TL/ton. DOSAB, NOSAB ve Nilüfer'e damperli araçla teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/micir/bursa"
    keywords="bursa mıcır fiyatları, bursa mıcır, mıcır bursa, bursa mıcır ton fiyatı, bursa mıcır teslimat"
  />
);

export default MalzemeMicirBursa;
