import KombinasyonSayfasi from "./KombinasyonSayfasi";
import { FIYAT_YILI } from "@/lib/yil";

const MalzemeUcucuKulIzmir = () => (
  <KombinasyonSayfasi
    malzemeSlug="ucucu-kul"
    sehirSlug="izmir"
    title={`İzmir Uçucu Kül Fiyatları ${FIYAT_YILI} | Silobas Teslimat`}
    description={`İzmir'de uçucu kül fiyatları ${FIYAT_YILI}: 800–2.000 TL/ton. Aliağa, Torbalı ve Kemalpaşa'ya silobas ile teslimat. İşinize özel net fiyat teklifi alın.`}
    canonical="https://hammaddem.co/malzeme/ucucu-kul/izmir"
    keywords="i̇zmir uçucu kül fiyatları, i̇zmir uçucu kül, uçucu kül i̇zmir, i̇zmir uçucu kül ton fiyatı, i̇zmir uçucu kül teslimat"
  />
);

export default MalzemeUcucuKulIzmir;
