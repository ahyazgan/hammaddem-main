import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeUcucuKulIstanbul = () => (
  <KombinasyonSayfasi
    malzemeSlug="ucucu-kul"
    sehirSlug="istanbul"
    title={`İstanbul Uçucu Kül Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`İstanbul'da uçucu kül fiyatları ${FIYAT_YILI}: 800–2.000 TL/ton. Avrupa ve Anadolu yakası şantiyelerine silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/ucucu-kul/istanbul"
    keywords="i̇stanbul uçucu kül fiyatları, i̇stanbul uçucu kül, uçucu kül i̇stanbul, i̇stanbul uçucu kül ton fiyatı, i̇stanbul uçucu kül teslimat"
  />
);

export default MalzemeUcucuKulIstanbul;
