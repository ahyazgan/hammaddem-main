import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeCimentoBursa = () => (
  <KombinasyonSayfasi
    malzemeSlug="cimento"
    sehirSlug="bursa"
    title={`Bursa Çimento Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Bursa'da çimento fiyatları ${FIYAT_YILI}: 3.000–4.800 TL/ton. DOSAB, NOSAB ve Nilüfer'e silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/cimento/bursa"
    keywords="bursa çimento fiyatları, bursa çimento, çimento bursa, bursa çimento ton fiyatı, bursa çimento teslimat"
  />
);

export default MalzemeCimentoBursa;
