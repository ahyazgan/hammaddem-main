import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeCimentoIstanbul = () => (
  <KombinasyonSayfasi
    malzemeSlug="cimento"
    sehirSlug="istanbul"
    title={`İstanbul Çimento Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`İstanbul'da çimento fiyatları ${FIYAT_YILI}: 3.000–4.800 TL/ton. Avrupa ve Anadolu yakası şantiyelerine silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/cimento/istanbul"
    keywords="i̇stanbul çimento fiyatları, i̇stanbul çimento, çimento i̇stanbul, i̇stanbul çimento ton fiyatı, i̇stanbul çimento teslimat"
  />
);

export default MalzemeCimentoIstanbul;
