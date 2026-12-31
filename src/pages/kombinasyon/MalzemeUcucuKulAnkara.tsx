import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeUcucuKulAnkara = () => (
  <KombinasyonSayfasi
    malzemeSlug="ucucu-kul"
    sehirSlug="ankara"
    title={`Ankara Uçucu Kül Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Ankara'da uçucu kül fiyatları ${FIYAT_YILI}: 800–2.000 TL/ton. OSTİM, İvedik ve Sincan bölgelerine silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/ucucu-kul/ankara"
    keywords="ankara uçucu kül fiyatları, ankara uçucu kül, uçucu kül ankara, ankara uçucu kül ton fiyatı, ankara uçucu kül teslimat"
  />
);

export default MalzemeUcucuKulAnkara;
