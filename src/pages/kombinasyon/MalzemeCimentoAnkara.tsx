import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeCimentoAnkara = () => (
  <KombinasyonSayfasi
    malzemeSlug="cimento"
    sehirSlug="ankara"
    title={`Ankara Çimento Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Ankara'da çimento fiyatları ${FIYAT_YILI}: 3.000–4.800 TL/ton. OSTİM, İvedik ve Sincan bölgelerine silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/cimento/ankara"
    keywords="ankara çimento fiyatları, ankara çimento, çimento ankara, ankara çimento ton fiyatı, ankara çimento teslimat"
  />
);

export default MalzemeCimentoAnkara;
