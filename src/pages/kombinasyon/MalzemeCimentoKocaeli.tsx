import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeCimentoKocaeli = () => (
  <KombinasyonSayfasi
    malzemeSlug="cimento"
    sehirSlug="kocaeli"
    title={`Kocaeli Çimento Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Kocaeli'nde çimento fiyatları ${FIYAT_YILI}: 3.000–4.800 TL/ton. Gebze, Dilovası ve İzmit'e silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/cimento/kocaeli"
    keywords="kocaeli çimento fiyatları, kocaeli çimento, çimento kocaeli, kocaeli çimento ton fiyatı, kocaeli çimento teslimat"
  />
);

export default MalzemeCimentoKocaeli;
