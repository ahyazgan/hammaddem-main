import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeKirecKocaeli = () => (
  <KombinasyonSayfasi
    malzemeSlug="kirec"
    sehirSlug="kocaeli"
    title={`Kocaeli Kireç Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Kocaeli'nde kireç fiyatları ${FIYAT_YILI}: 2.000–5.000 TL/ton. Gebze, Dilovası ve İzmit'e silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/kirec/kocaeli"
    keywords="kocaeli kireç fiyatları, kocaeli kireç, kireç kocaeli, kocaeli kireç ton fiyatı, kocaeli kireç teslimat"
  />
);

export default MalzemeKirecKocaeli;
