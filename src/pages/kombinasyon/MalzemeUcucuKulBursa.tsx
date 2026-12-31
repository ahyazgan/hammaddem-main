import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeUcucuKulBursa = () => (
  <KombinasyonSayfasi
    malzemeSlug="ucucu-kul"
    sehirSlug="bursa"
    title={`Bursa Uçucu Kül Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Bursa'da uçucu kül fiyatları ${FIYAT_YILI}: 800–2.000 TL/ton. DOSAB, NOSAB ve Nilüfer'e silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/ucucu-kul/bursa"
    keywords="bursa uçucu kül fiyatları, bursa uçucu kül, uçucu kül bursa, bursa uçucu kül ton fiyatı, bursa uçucu kül teslimat"
  />
);

export default MalzemeUcucuKulBursa;
