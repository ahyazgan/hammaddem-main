import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeKalsitKocaeli = () => (
  <KombinasyonSayfasi
    malzemeSlug="kalsit"
    sehirSlug="kocaeli"
    title={`Kocaeli Kalsit Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Kocaeli'nde kalsit fiyatları ${FIYAT_YILI}: 1.500–4.000 TL/ton. Gebze, Dilovası ve İzmit'e silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/kalsit/kocaeli"
    keywords="kocaeli kalsit fiyatları, kocaeli kalsit, kalsit kocaeli, kocaeli kalsit ton fiyatı, kocaeli kalsit teslimat"
  />
);

export default MalzemeKalsitKocaeli;
