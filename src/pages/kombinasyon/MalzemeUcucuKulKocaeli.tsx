import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeUcucuKulKocaeli = () => (
  <KombinasyonSayfasi
    malzemeSlug="ucucu-kul"
    sehirSlug="kocaeli"
    title={`Kocaeli Uçucu Kül Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`Kocaeli'nde uçucu kül fiyatları ${FIYAT_YILI}: 800–2.000 TL/ton. Gebze, Dilovası ve İzmit'e silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/ucucu-kul/kocaeli"
    keywords="kocaeli uçucu kül fiyatları, kocaeli uçucu kül, uçucu kül kocaeli, kocaeli uçucu kül ton fiyatı, kocaeli uçucu kül teslimat"
  />
);

export default MalzemeUcucuKulKocaeli;
