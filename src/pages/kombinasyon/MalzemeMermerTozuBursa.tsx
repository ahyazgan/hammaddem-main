import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeMermerTozuBursa = () => (
  <KombinasyonSayfasi
    malzemeSlug="mermer-tozu"
    sehirSlug="bursa"
    title={`Bursa Mermer Tozu Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Bursa'da mermer tozu fiyatları ${FIYAT_YILI}: 1.200–3.500 TL/ton. DOSAB, NOSAB ve Nilüfer'e silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/mermer-tozu/bursa"
    keywords="bursa mermer tozu fiyatları, bursa mermer tozu, mermer tozu bursa, bursa mermer tozu ton fiyatı, bursa mermer tozu teslimat"
  />
);

export default MalzemeMermerTozuBursa;
