import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeMermerTozuKocaeli = () => (
  <KombinasyonSayfasi
    malzemeSlug="mermer-tozu"
    sehirSlug="kocaeli"
    title={`Kocaeli Mermer Tozu Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Kocaeli'nde mermer tozu fiyatları ${FIYAT_YILI}: 1.200–3.500 TL/ton. Gebze, Dilovası ve İzmit'e silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/mermer-tozu/kocaeli"
    keywords="kocaeli mermer tozu fiyatları, kocaeli mermer tozu, mermer tozu kocaeli, kocaeli mermer tozu ton fiyatı, kocaeli mermer tozu teslimat"
  />
);

export default MalzemeMermerTozuKocaeli;
