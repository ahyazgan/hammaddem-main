import { FIYAT_YILI } from "@/lib/yil";

// Hafriyat SEO sayfaları için lokasyon bazlı benzersiz içerik.
// Her lokasyonun intro paragrafları ve SSS'leri özgün tutulmalı —
// kopya içerik Google'da sayfaların birbirini bastırmasına yol açar.

export interface HafriyatFaq {
  q: string;
  a: string;
}

export interface HafriyatLokasyon {
  slug: string;
  ad: string;
  /** İlçeler için bağlı olduğu il slug'ı; iller için undefined */
  parent?: string;
  /** Düzensiz bulunma hali (örn. "Beylikdüzü'nde"); boşsa hafriyatLokatif üretir */
  lokatif?: string;
  path: string;
  title: string;
  /** Sayfa H1'i; "—" ile ayrılan ikinci parça vurgulu (lacivert) satır olarak basılır */
  h1?: string;
  description: string;
  keywords: string;
  intro: string[];
  bolgeler: string[];
  faq: HafriyatFaq[];
}

export const HAFRIYAT_IS_TIPLERI = [
  "Temel Kazısı",
  "Bodrum / Havuz Kazısı",
  "Hafriyat Toprağı Taşıma",
  "Moloz & İnşaat Atığı",
  "Dolgu Malzemesi",
  "Arazi Düzenleme / Tesviye",
  "Yıkım Sonrası Hafriyat",
  "Diğer",
] as const;

export const HAFRIYAT_ILLER: HafriyatLokasyon[] = [
  {
    slug: "istanbul",
    ad: "İstanbul",
    path: "/hafriyat/istanbul",
    title: "İstanbul Hafriyat Firması | Kazı, Moloz, 30 Dk Teklif",
    h1: "İstanbul Hafriyat Firması — Temel Kazısı, Moloz ve Hafriyat Taşıma",
    description:
      "İstanbul'da lisanslı hafriyat firması: temel kazısı, hafriyat toprağı taşıma, moloz kaldırma. Avrupa ve Anadolu yakası, 39 ilçe. İşinize özel net teklif.",
    keywords:
      "istanbul hafriyat firmaları, istanbul hafriyat firması, hafriyat firmaları istanbul, istanbul hafriyat, istanbul anadolu yakası hafriyat firmaları, istanbul avrupa yakası hafriyat firmaları, istanbul hafriyat şirketleri",
    intro: [
      "İstanbul, Türkiye'deki hafriyat hacminin açık ara en yükseğine sahip şehir. Kentsel dönüşüm projeleri, yeni konut ve ticari inşaatlar ile altyapı çalışmaları her gün binlerce kamyon hafriyat toprağı üretiyor. Hammaddem olarak Avrupa ve Anadolu yakasının tamamında temel kazısı, hafriyat toprağı taşıma, moloz kaldırma ve dolgu malzemesi temini hizmeti veriyoruz.",
      "İstanbul'da hafriyat çalışması, İBB'nin hafriyat toprağı yönetimi mevzuatına tabidir: taşıma araçlarının lisanslı, döküm sahalarının ruhsatlı olması gerekir. Ekibimiz döküm sahası koordinasyonu ve gerekli evrak süreçleriyle birlikte anahtar teslim çözüm sunar; şantiyenizin ceza riskiyle uğraşmasına gerek kalmaz.",
    ],
    bolgeler: [
      "Esenyurt", "Başakşehir", "Arnavutköy", "Beylikdüzü", "Tuzla",
      "Pendik", "Sancaktepe", "Ümraniye", "Eyüpsultan", "Kâğıthane",
    ],
    faq: [
      {
        q: "İstanbul'da hafriyat fiyatları nasıl belirlenir?",
        a: "Fiyat; kazı hacmi (m³), zemin türü, döküm sahasına uzaklık ve araç sayısına göre belirlenir. İstanbul'da döküm sahası mesafesi fiyatın en büyük kalemidir. Formu doldurun, işinize özel net fiyatı değerlendirme sonrasında iletelim.",
      },
      {
        q: "İstanbul'da hafriyat dökümü için izin gerekiyor mu?",
        a: "Evet. İstanbul'da hafriyat toprağı yalnızca İBB lisanslı araçlarla taşınabilir ve ruhsatlı döküm sahalarına dökülebilir. Çalıştığımız tüm araçlar lisanslıdır; döküm belgeleri tarafınıza iletilir.",
      },
      {
        q: "Hem Avrupa hem Anadolu yakasında çalışıyor musunuz?",
        a: "Evet. Esenyurt'tan Tuzla'ya, Arnavutköy'den Pendik'e kadar İstanbul'un tüm ilçelerinde kazı ve hafriyat taşıma hizmeti veriyoruz.",
      },
    ],
  },
  {
    slug: "kocaeli",
    ad: "Kocaeli",
    path: "/hafriyat/kocaeli",
    title: "Kocaeli Hafriyat Firması | Gebze, İzmit Kazı & Moloz",
    h1: "Kocaeli Hafriyat Firması — Gebze, İzmit, Çayırova, Dilovası",
    description:
      "Kocaeli'de hafriyat firması: Gebze, İzmit, Çayırova ve Dilovası OSB'lerde temel kazısı, hafriyat taşıma, moloz ve dolgu. Lisanslı araç, işinize özel teklif.",
    keywords:
      "kocaeli hafriyat firmaları, gebze hafriyat firmaları, izmit hafriyat firmaları, gebze hafriyat şirketi, kocaeli hafriyatçılar, kocaeli kepçe kiralama",
    intro: [
      "Kocaeli, Türkiye sanayisinin kalbi olarak sürekli büyüyen fabrika, depo ve lojistik tesisi inşaatlarına sahne oluyor. Gebze, Dilovası, Çayırova ve İzmit hattındaki OSB'lerde tesis temellerinden saha tesviyesine kadar her ölçekte hafriyat işini üstleniyoruz.",
      "Bölgedeki engebeli topografya nedeniyle Kocaeli projelerinde kazı ile birlikte dolgu ihtiyacı da sık görülür. Kazıdan çıkan uygun malzemeyi dolguda değerlendirerek hem döküm hem malzeme maliyetini düşüren çözümler sunuyoruz.",
    ],
    bolgeler: ["Gebze", "İzmit", "Çayırova", "Dilovası", "Darıca", "Körfez", "Derince", "Başiskele"],
    faq: [
      {
        q: "Gebze OSB'de tesis kazısı yapıyor musunuz?",
        a: "Evet. Gebze, GOSB, TAYSAD ve Dilovası OSB bölgelerinde fabrika temeli, depo sahası ve altyapı kazıları ana çalışma alanlarımızdandır.",
      },
      {
        q: "Kocaeli'de hafriyat için minimum iş hacmi var mı?",
        a: "Minimum hacim şartımız yok; tek kamyonluk moloz işinden on binlerce m³'lük saha kazısına kadar her ölçekte teklif veriyoruz.",
      },
      {
        q: "Kocaeli'de hafriyat fiyat teklifi ne kadar sürede gelir?",
        a: "Formu doldurduktan sonra değerlendirme sonrasında telefonla arayıp net fiyat iletiyoruz. Büyük sahalar için ücretsiz keşif planlıyoruz.",
      },
    ],
  },
  {
    slug: "bursa",
    ad: "Bursa",
    path: "/hafriyat/bursa",
    title: "Bursa Hafriyat Firması | Kazı, Moloz Taşıma, Dolgu",
    h1: "Bursa Hafriyat Firması — Nilüfer, Osmangazi, İnegöl",
    description:
      "Bursa'da hafriyat firması: temel kazısı, hafriyat toprağı taşıma, moloz taşıma ve stabilize dolgu. Nilüfer, Osmangazi, İnegöl, Gemlik. İşinize özel teklif.",
    keywords:
      "bursa hafriyat firmaları, bursa hafriyat, moloz taşıma bursa, bursa moloz taşıma fiyatları, nilüfer hafriyat, inegöl hafriyat, bursa kepçe kiralama",
    intro: [
      "Bursa'da konut üretiminin yoğunlaştığı Nilüfer ve Osmangazi ile sanayinin merkezi İnegöl ve Kestel hattında hafriyat hizmeti veriyoruz. Temel ve bodrum kazıları, hafriyat toprağı nakli, moloz kaldırma ve stabilize dolgu işlerini tek elden yönetiyoruz.",
      "Bursa Ovası'nın yumuşak zeminlerinde kazı hızlı ilerler ancak şev güvenliği ve yeraltı suyu yönetimi kritiktir. Deneyimli operatörlerimiz iksa ve susuzlaştırma gereken projelerde müteahhitle koordineli çalışır.",
    ],
    bolgeler: ["Nilüfer", "Osmangazi", "Yıldırım", "İnegöl", "Kestel", "Gürsu", "Mudanya", "Gemlik"],
    faq: [
      {
        q: "Bursa'da hangi hafriyat işlerini yapıyorsunuz?",
        a: "Temel ve bodrum kazısı, hafriyat toprağı taşıma, moloz ve inşaat atığı kaldırma, dolgu malzemesi temini ile arazi tesviyesi Bursa'daki ana hizmetlerimizdir.",
      },
      {
        q: "Bursa'da hafriyat m³ fiyatı ne kadar?",
        a: "Fiyat zemin sınıfına, kazı derinliğine ve döküm mesafesine göre değişir. Formdan konum ve tahmini hacmi iletin; Bursa'ya özel güncel birim fiyatı aynı gün bildirelim.",
      },
      {
        q: "Gemlik ve Mudanya sahil hattında çalışıyor musunuz?",
        a: "Evet, Gemlik ve Mudanya dahil Bursa'nın tüm merkez ve çevre ilçelerinde araç görevlendiriyoruz.",
      },
    ],
  },
  {
    slug: "tekirdag",
    ad: "Tekirdağ",
    path: "/hafriyat/tekirdag",
    title: "Tekirdağ Hafriyat Firması | Çorlu, Çerkezköy Kazı",
    h1: "Tekirdağ Hafriyat Firması — Çorlu, Çerkezköy, Kapaklı",
    description:
      "Tekirdağ'da hafriyat firması: Çorlu, Çerkezköy, Kapaklı ve Ergene sanayi bölgelerinde temel kazısı, hafriyat taşıma, dolgu. Lisanslı araç, işe özel teklif.",
    keywords:
      "tekirdağ hafriyat firmaları, çorlu hafriyat firmaları, çerkezköy hafriyat firmaları, tekirdağ hafriyat döküm sahası, çorlu kepçe kiralama, çerkezköy hafriyat inşaat",
    intro: [
      "Tekirdağ; Çorlu, Çerkezköy ve Kapaklı üçgenindeki sanayi yatırımları ve İstanbul'dan taşan konut talebiyle Trakya'nın en hareketli inşaat pazarı haline geldi. Fabrika temelleri, lojistik depo sahaları ve konut projelerinde kazı ve hafriyat taşıma hizmeti sunuyoruz.",
      "Trakya'nın killi zeminlerinde yağışlı sezonda kazı planlaması özel önem ister. İş programınıza uygun araç sayısını önceden tahsis ederek şantiyenizde beklemesiz sevkiyat düzeni kuruyoruz.",
    ],
    bolgeler: ["Çorlu", "Çerkezköy", "Kapaklı", "Süleymanpaşa", "Ergene", "Malkara", "Saray"],
    faq: [
      {
        q: "Çerkezköy OSB'de hafriyat hizmeti veriyor musunuz?",
        a: "Evet. Çerkezköy OSB, Çorlu ve Ergene sanayi bölgelerindeki tesis inşaatları Tekirdağ'daki ana iş alanlarımızdandır.",
      },
      {
        q: "Tekirdağ'da kaç kamyonla çalışabiliyorsunuz?",
        a: "İş hacmine göre tek araçtan çok araçlı konvoylara kadar ölçeklenebiliyoruz. Yoğun sevkiyat gereken projelerde günlük kamyon planını birlikte çıkarıyoruz.",
      },
      {
        q: "Tekirdağ hafriyat fiyat teklifini nasıl alırım?",
        a: "Sayfadaki formu doldurmanız yeterli; değerlendirme sonrasında arayıp Tekirdağ'a özel net fiyat veriyoruz.",
      },
    ],
  },
  {
    slug: "sakarya",
    ad: "Sakarya",
    path: "/hafriyat/sakarya",
    title: "Sakarya Hafriyat Firması | Adapazarı Kazı & Dolgu",
    h1: "Sakarya Hafriyat Firması — Adapazarı, Serdivan, Hendek",
    description:
      "Sakarya'da hafriyat firması: Adapazarı, Serdivan, Hendek'te temel kazısı, hafriyat toprağı taşıma, dolgu ve kum-çakıl temini. İşinize özel fiyat teklifi.",
    keywords:
      "sakarya hafriyat firmaları, adapazarı hafriyat firmaları, sakarya hafriyat şirketleri, sakarya hafriyat döküm sahası, sakarya kepçe kiralama, sakarya hafriyat",
    intro: [
      "Sakarya'da Adapazarı ve Serdivan'daki konut projelerinden Hendek ve Akyazı'daki sanayi tesislerine kadar geniş bir alanda hafriyat hizmeti veriyoruz. Temel kazısı, hafriyat nakli, moloz kaldırma ve dolgu işlerinde tek muhatapla çalışırsınız.",
      "Sakarya Ovası'nın alüvyonlu zemini deprem yönetmeliği gereği derin temel ve zemin iyileştirme uygulamalarını sık gerektirir. Bu tip projelerde kazı hacmi büyür; doğru araç planlamasıyla döküm trafiğini şantiye programınıza uyduruyoruz.",
    ],
    bolgeler: ["Adapazarı", "Serdivan", "Erenler", "Hendek", "Akyazı", "Arifiye", "Sapanca"],
    faq: [
      {
        q: "Sakarya'da zemin iyileştirme kazıları yapıyor musunuz?",
        a: "Evet. Derin temel ve zemin iyileştirme projelerinde çıkan yüksek hacimli hafriyatın taşınması ve uygun dolgu malzemesinin getirilmesi uzmanlık alanımızdır.",
      },
      {
        q: "Sakarya'da hangi ilçelere hizmet veriyorsunuz?",
        a: "Adapazarı, Serdivan, Erenler, Hendek, Akyazı, Arifiye ve Sapanca başta olmak üzere tüm Sakarya ilçelerine hizmet veriyoruz.",
      },
      {
        q: "Dolgu malzemesini de siz mi getiriyorsunuz?",
        a: "Evet; stabilize, tuvenan ve kırma taş dolgu malzemelerini ocaktan şantiyenize biz taşıyoruz, kazı ve dolguyu tek fiyatla teklif edebiliyoruz.",
      },
    ],
  },
  {
    slug: "yalova",
    ad: "Yalova",
    path: "/hafriyat/yalova",
    title: "Yalova Hafriyat Firması | Villa Kazısı, Moloz, Dolgu",
    h1: "Yalova Hafriyat Firması — Çınarcık, Termal, Çiftlikköy",
    description:
      "Yalova'da hafriyat firması: villa ve site projelerinde temel kazısı, moloz taşıma, dolgu. Dar alanlara küçük tonajlı araç. İşinize özel fiyat teklifi.",
    keywords:
      "yalova hafriyat firmaları, yalova hafriyat döküm sahası, yalova kepçe kiralama, çınarcık hafriyat, yalova hafriyat",
    intro: [
      "Yalova'da villa ve site projelerinin yoğunlaştığı Çınarcık–Termal hattı ile sanayi yatırımlarının sürdüğü Çiftlikköy ve Altınova'da hafriyat hizmeti veriyoruz. Temel kazısı, moloz kaldırma ve dolgu işlerinde bölgeyi iyi tanıyan ekiplerle çalışıyoruz.",
      "Yalova'nın eğimli sahil topografyasında kazı çoğu zaman şev desteği ve istinat imalatıyla birlikte planlanır. Dar sokaklı yerleşimlerde küçük tonajlı araç seçenekleriyle site içi projelere de sorunsuz giriyoruz.",
    ],
    bolgeler: ["Merkez", "Çiftlikköy", "Çınarcık", "Termal", "Altınova", "Armutlu"],
    faq: [
      {
        q: "Yalova'da villa temel kazısı yapıyor musunuz?",
        a: "Evet. Çınarcık ve Termal bölgesindeki villa ve site projeleri için temel kazısı, hafriyat nakli ve dolgu hizmetini tek pakette sunuyoruz.",
      },
      {
        q: "Dar alanlara girecek küçük araçlarınız var mı?",
        a: "Var. Dar sokak ve site içi işlerde küçük tonajlı damperli araçlar görevlendiriyoruz; talep formuna alan kısıtınızı not etmeniz yeterli.",
      },
      {
        q: "Yalova hafriyat fiyatı neye göre değişir?",
        a: "Kazı hacmi, zemin eğimi, araç erişimi ve döküm mesafesi fiyatı belirler. Formu doldurun, Yalova'ya özel net teklifi işinize özel iletelim.",
      },
    ],
  },
  {
    slug: "balikesir",
    ad: "Balıkesir",
    path: "/hafriyat/balikesir",
    title: "Balıkesir Hafriyat Firması | Bandırma, Edremit Kazı",
    h1: "Balıkesir Hafriyat Firması — Bandırma, Edremit, Ayvalık",
    description:
      "Balıkesir'de hafriyat firması: Bandırma, Edremit, Ayvalık'ta temel kazısı, hafriyat taşıma, dolgu ve moloz. Lisanslı araç filosu, işinize özel teklif.",
    keywords:
      "balıkesir hafriyat firmaları, bandırma hafriyat firmaları, bandırma hafriyat, balıkesir hafriyat, balıkesir hafriyat döküm sahası, balıkesir kepçe kiralama",
    intro: [
      "Balıkesir'de merkez Altıeylül–Karesi bölgesinden Bandırma limanı çevresine ve Edremit Körfezi'nin turizm yerleşimlerine kadar hafriyat hizmeti veriyoruz. Konut temelleri, tesis sahaları ve yazlık projelerinde kazı, taşıma ve dolgu işlerini üstleniyoruz.",
      "Körfez bölgesinde yaz sezonu öncesi biten inşaat takvimleri nedeniyle kış ve bahar aylarında kazı talebi yoğunlaşır. Sezon planınıza göre araç kapasitesini önceden rezerve ederek işinizin sarkmamasını sağlıyoruz.",
    ],
    bolgeler: ["Altıeylül", "Karesi", "Bandırma", "Edremit", "Ayvalık", "Burhaniye", "Gönen", "Susurluk"],
    faq: [
      {
        q: "Edremit ve Ayvalık'ta yazlık projeler için çalışıyor musunuz?",
        a: "Evet. Edremit Körfezi hattındaki site ve yazlık projelerinde temel kazısı ve hafriyat taşıma hizmeti veriyoruz; sezon öncesi teslim programına uyum sağlıyoruz.",
      },
      {
        q: "Bandırma'daki sanayi tesislerine hizmet veriyor musunuz?",
        a: "Bandırma liman ve OSB çevresindeki tesis inşaatlarında saha kazısı ve dolgu işleri ana çalışma alanlarımızdandır.",
      },
      {
        q: "Balıkesir'de fiyat teklifi için ne bilmeniz gerekiyor?",
        a: "Konum, işin tipi ve tahmini hacim yeterli. Formu doldurduğunuzda değerlendirme sonrasında arayıp net fiyat veriyoruz.",
      },
    ],
  },
  {
    slug: "canakkale",
    ad: "Çanakkale",
    path: "/hafriyat/canakkale",
    title: "Çanakkale Hafriyat Firması | Kazı, Moloz, Dolgu İşleri",
    h1: "Çanakkale Hafriyat Firması — Merkez, Biga, Gelibolu",
    description:
      "Çanakkale'de hafriyat firması: Merkez, Biga, Gelibolu'da temel kazısı, hafriyat toprağı taşıma, moloz ve dolgu. Lisanslı araçlar, işinize özel teklif.",
    keywords:
      "çanakkale hafriyat firmaları, çanakkale hafriyat, biga hafriyat, çanakkale moloz taşıma, gelibolu hafriyat",
    intro: [
      "Çanakkale'de merkez ilçedeki konut projeleri, Biga'daki sanayi yatırımları ve boğaz hattındaki altyapı çalışmaları için hafriyat hizmeti veriyoruz. Temel kazısı, hafriyat nakli ve dolgu malzemesi teminini tek elden yönetiyoruz.",
      "1915 Çanakkale Köprüsü sonrası bölgede hızlanan konut ve turizm yatırımları hafriyat talebini artırdı. Gelibolu yakası dahil il genelinde araç görevlendiriyor, uzak şantiyelerde günlük sevkiyat planıyla çalışıyoruz.",
    ],
    bolgeler: ["Merkez", "Biga", "Çan", "Gelibolu", "Lapseki", "Ezine", "Ayvacık"],
    faq: [
      {
        q: "Çanakkale'nin Gelibolu yakasında çalışıyor musunuz?",
        a: "Evet. Gelibolu ve Lapseki dahil boğazın iki yakasında da kazı ve hafriyat taşıma hizmeti veriyoruz.",
      },
      {
        q: "Biga'daki sanayi projelerine hizmetiniz var mı?",
        a: "Biga OSB ve çevresindeki tesis inşaatlarında saha kazısı, tesviye ve dolgu işlerini üstleniyoruz.",
      },
      {
        q: "Çanakkale'de hafriyat fiyatı nasıl öğrenirim?",
        a: "Formdan konum ve iş tipini iletin; değerlendirme sonrasında arayıp Çanakkale'ye özel net fiyat teklifi sunalım.",
      },
    ],
  },
  {
    slug: "edirne",
    ad: "Edirne",
    path: "/hafriyat/edirne",
    title: "Edirne Hafriyat Firması | Kazı, Moloz, Dolgu İşleri",
    h1: "Edirne Hafriyat Firması — Keşan, Uzunköprü, Merkez",
    description:
      "Edirne'de hafriyat firması: temel kazısı, hafriyat toprağı taşıma, moloz ve dolgu. Trakya genelinde lisanslı araçlar. İşinize özel fiyat teklifi alın.",
    keywords:
      "edirne hafriyat firmaları, edirne hafriyat, edirne kepçe kiralama, kırklareli hafriyat firmaları, lüleburgaz hafriyat firmaları",
    intro: [
      "Edirne'de merkez ilçedeki konut ve kamu projelerinden Keşan ve İpsala hattındaki lojistik yatırımlara kadar hafriyat hizmeti veriyoruz. Temel kazısı, hafriyat toprağı nakli, moloz kaldırma ve dolgu işlerini üstleniyoruz.",
      "Sınır kapılarına uzanan karayolu ve gümrük sahası projeleri Edirne'de büyük hacimli tesviye ve dolgu ihtiyacı doğuruyor. Trakya genelindeki araç ağımız sayesinde yoğun sevkiyat gerektiren işlerde de kapasite sorunu yaşatmıyoruz.",
    ],
    bolgeler: ["Merkez", "Keşan", "Uzunköprü", "İpsala", "Havsa", "Meriç"],
    faq: [
      {
        q: "Edirne'de hangi bölgelere hizmet veriyorsunuz?",
        a: "Merkez, Keşan, Uzunköprü, İpsala ve Havsa başta olmak üzere Edirne'nin tüm ilçelerine hizmet veriyoruz.",
      },
      {
        q: "Büyük hacimli dolgu işlerini yapabiliyor musunuz?",
        a: "Evet. Yol, saha ve gümrük projeleri gibi on binlerce m³'lük tesviye ve dolgu işlerinde çok araçlı sevkiyat düzeniyle çalışıyoruz.",
      },
      {
        q: "Edirne hafriyat teklifi ne kadar sürede hazır olur?",
        a: "Online formu doldurduktan sonra değerlendirme sonrasında telefonla net fiyat iletiyoruz; büyük işlerde ücretsiz keşif yapıyoruz.",
      },
    ],
  },
  {
    slug: "ankara",
    ad: "Ankara",
    path: "/hafriyat/ankara",
    title: "Ankara Hafriyat Firması | Kazı, Moloz, Döküm Ücretleri",
    h1: "Ankara Hafriyat Firması — Kazı, Moloz Taşıma, Döküm",
    description:
      `Ankara'da hafriyat firması: temel kazısı, hafriyat taşıma, moloz kaldırma. Ankara hafriyat döküm sahaları ve ${FIYAT_YILI} döküm ücretleri. İşinize özel teklif alın.`,
    keywords:
      "ankara hafriyat firmaları, hafriyat firmaları ankara, ankara hafriyat fiyatları, ankara hafriyat döküm sahaları, ankara moloz taşıma, ankara kepçe kiralama",
    intro: [
      "Ankara'da Çankaya ve Yenimahalle'deki konut projelerinden Sincan ve Kahramankazan'daki sanayi tesislerine kadar geniş bir alanda hafriyat hizmeti veriyoruz. Temel ve bodrum kazıları, hafriyat nakli, moloz kaldırma ve dolgu malzemesi temini ana iş kollarımızdır.",
      "Başkentin kaya ağırlıklı zeminlerinde kazı çoğu zaman kırıcı ekskavatör gerektirir ve iş programını doğrudan etkiler. Zemin tipine göre doğru makine-kamyon kombinasyonunu kurarak metreküp maliyetinizi düşürüyoruz.",
    ],
    bolgeler: ["Çankaya", "Yenimahalle", "Etimesgut", "Sincan", "Keçiören", "Mamak", "Gölbaşı", "Kahramankazan"],
    faq: [
      {
        q: "Ankara'da kaya kazısı yapıyor musunuz?",
        a: "Evet. Ankara'nın sert zeminlerinde kırıcılı ekskavatörlerle kaya kazısı yapıyor, çıkan malzemenin nakli ve dökümünü tek fiyatla teklif ediyoruz.",
      },
      {
        q: "Ankara'da moloz ve inşaat atığını nereye döküyorsunuz?",
        a: "Büyükşehir belediyesinin ruhsatlı döküm sahalarını kullanıyoruz; döküm belgeleri şantiyenize iletilir, mevzuat riski taşımazsınız.",
      },
      {
        q: "Ankara hafriyat m³ fiyatını nasıl öğrenebilirim?",
        a: "Formdan konumu, iş tipini ve tahmini hacmi iletin; zemin durumuna göre net birim fiyatı değerlendirme sonrasında telefonla bildirelim.",
      },
    ],
  },
  {
    slug: "izmir",
    ad: "İzmir",
    path: "/hafriyat/izmir",
    title: "İzmir Hafriyat Firması | Kazı, Moloz, Hafriyat Taşıma",
    h1: "İzmir Hafriyat Firması — Kazı, Moloz ve Hafriyat Taşıma",
    description:
      "İzmir'de hafriyat firması: temel kazısı, hafriyat toprağı taşıma, moloz kaldırma, dolgu. Bornova, Torbalı, Menemen, Aliağa. İşinize özel net fiyat teklifi.",
    keywords:
      "izmir hafriyat firmaları, izmir hafriyat firması, hafriyat firmaları izmir, izmir hafriyat şirketleri, izmir hafriyat fiyatları, izmir moloz taşıma, izmir kepçe kiralama",
    intro: [
      "İzmir'de Bayraklı ve Bornova'daki yüksek katlı projelerden Torbalı ve Kemalpaşa'daki sanayi tesislerine kadar her ölçekte hafriyat işi üstleniyoruz. Temel kazısı, hafriyat nakli, moloz kaldırma ve dolgu hizmetlerini tek elden sunuyoruz.",
      "İzmir'de kentsel dönüşümün hızlandığı bölgelerde yıkım sonrası hafriyat ve saha temizliği talebi yüksek. Yıkım molozunun ayrıştırılması ve ruhsatlı sahalara nakli konusunda deneyimli ekiplerle çalışıyoruz.",
    ],
    bolgeler: ["Bornova", "Bayraklı", "Çiğli", "Karşıyaka", "Buca", "Torbalı", "Kemalpaşa", "Menemen"],
    faq: [
      {
        q: "İzmir'de yıkım sonrası hafriyat hizmeti veriyor musunuz?",
        a: "Evet. Kentsel dönüşüm yıkımları sonrası moloz ayrıştırma, yükleme ve ruhsatlı döküm sahasına nakil İzmir'deki ana hizmetlerimizdendir.",
      },
      {
        q: "Torbalı ve Kemalpaşa sanayi bölgelerinde çalışıyor musunuz?",
        a: "Torbalı, Kemalpaşa OSB ve Menemen hattındaki fabrika ve depo inşaatlarında saha kazısı ve dolgu işlerini düzenli olarak yürütüyoruz.",
      },
      {
        q: "İzmir hafriyat fiyat teklifini nasıl alırım?",
        a: "Sayfadaki formu doldurun; işinize özel net fiyatı değerlendirme sonrasında telefonla iletelim. Büyük sahalarda ücretsiz keşif yapıyoruz.",
      },
    ],
  },
];

export const HAFRIYAT_ILCELER: HafriyatLokasyon[] = [
  {
    slug: "esenyurt",
    ad: "Esenyurt",
    parent: "istanbul",
    path: "/hafriyat/istanbul/esenyurt",
    title: "Esenyurt Hafriyat Firması | Kazı, Moloz Taşıma, Teklif",
    h1: "Esenyurt Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Esenyurt'ta hafriyat firması: temel kazısı, hafriyat toprağı taşıma, moloz kaldırma. Mahalle bazlı hızlı sevkiyat, lisanslı araç. İşinize özel net teklif.",
    keywords:
      "esenyurt hafriyat firmaları, esenyurt hafriyat, esenyurt kepçe kiralama, esenyurt hafriyat firması, esenyurt moloz taşıma",
    intro: [
      "Esenyurt, İstanbul'un en yoğun konut üretimine sahip ilçesi olarak sürekli hafriyat talebi üretiyor. Site temellerinden dönüşüm projelerine kadar ilçe genelinde kazı ve hafriyat taşıma hizmeti veriyoruz.",
      "İlçedeki yoğun trafik nedeniyle sevkiyat saatlerinin doğru planlanması Esenyurt projelerinde maliyeti doğrudan etkiler. Gece sevkiyatı ve saat dışı yükleme seçenekleriyle şantiye programınızı aksatmıyoruz.",
    ],
    bolgeler: ["Mehterçeşme", "Saadetdere", "Ardıçlı", "Hoşdere", "Kıraç", "Akçaburgaz"],
    faq: [
      {
        q: "Esenyurt'ta hafriyat dökümü nereye yapılıyor?",
        a: "Esenyurt çevresindeki İBB ruhsatlı döküm sahalarını kullanıyoruz; en yakın uygun saha üzerinden fiyatlandırarak nakliye maliyetini düşük tutuyoruz.",
      },
      {
        q: "Site içi dar alanlarda çalışabiliyor musunuz?",
        a: "Evet. Dar giriş ve site içi işlerde uygun tonajda araç ve mini iş makinesi kombinasyonuyla çalışıyoruz.",
      },
    ],
  },
  {
    slug: "basaksehir",
    ad: "Başakşehir",
    parent: "istanbul",
    path: "/hafriyat/istanbul/basaksehir",
    title: "Başakşehir Hafriyat Firması | Kazı, Moloz Taşıma, Teklif",
    h1: "Başakşehir Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Başakşehir'de hafriyat firması: temel kazısı, hafriyat taşıma, moloz kaldırma. Kayaşehir ve Bahçeşehir'e hızlı sevkiyat, lisanslı araç. İşinize özel teklif.",
    keywords:
      "başakşehir hafriyat firmaları, başakşehir hafriyat, başakşehir kepçe kiralama, bahçeşehir hafriyat, başakşehir hafriyat firması, başakşehir moloz taşıma",
    intro: [
      "Başakşehir; Kayaşehir etapları, Bahçeşehir konut bölgeleri ve şehir hastanesi çevresindeki yatırımlarla İstanbul'un en aktif inşaat sahalarından biri. Bölgede temel kazısı, hafriyat nakli ve dolgu malzemesi temini hizmeti veriyoruz.",
      "Kanal İstanbul güzergâhına komşu bölgelerdeki projelerde büyük hacimli tesviye işleri öne çıkıyor. Çok araçlı sevkiyat düzenimizle yüksek hacimli işlerde de günlük programı aksatmadan çalışıyoruz.",
    ],
    bolgeler: ["Kayaşehir", "Bahçeşehir", "Başak", "Güvercintepe", "Şahintepe", "Altınşehir"],
    faq: [
      {
        q: "Başakşehir'de büyük site kazılarını üstleniyor musunuz?",
        a: "Evet. Çok bloklu site projelerinde etaplı kazı ve sevkiyat planlaması yaparak on binlerce m³'lük hafriyatı program dahilinde taşıyoruz.",
      },
      {
        q: "Bahçeşehir tarafında da çalışıyor musunuz?",
        a: "Bahçeşehir, Ispartakule ve çevresi dahil Başakşehir'in tüm mahallelerinde hizmet veriyoruz.",
      },
    ],
  },
  {
    slug: "arnavutkoy",
    ad: "Arnavutköy",
    parent: "istanbul",
    path: "/hafriyat/istanbul/arnavutkoy",
    title: "Arnavutköy Hafriyat Firması | Kazı, Moloz Taşıma, Teklif",
    h1: "Arnavutköy Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Arnavutköy ve Hadımköy'de hafriyat firması: temel kazısı, hafriyat taşıma, moloz. Döküm sahalarına en yakın filo, lisanslı araç. İşinize özel net teklif.",
    keywords:
      "arnavutköy hafriyat firmaları, arnavutköy hafriyat, hadımköy hafriyat firmaları, hadımköy hafriyat, arnavutköy hafriyat döküm sahası, arnavutköy hafriyat firması, arnavutköy moloz taşıma",
    intro: [
      "Arnavutköy, İstanbul Havalimanı çevresindeki lojistik yatırımları ve yeni konut bölgeleriyle hafriyat hacmi en hızlı büyüyen ilçelerden. Hadımköy sanayi bölgesinden Taşoluk'a kadar ilçe genelinde kazı, tesviye ve hafriyat taşıma hizmeti veriyoruz.",
      "Bölgede geniş arazili depo ve tesis projeleri saha tesviyesi ile kazı-dolgu dengesi hesabı gerektirir. Arazinizin kot planına göre kazı fazlasını değerlendirip dolgu ihtiyacını azaltan çözümler öneriyoruz.",
    ],
    bolgeler: ["Hadımköy", "Taşoluk", "Bolluca", "Haraççı", "Ömerli", "Durusu"],
    faq: [
      {
        q: "Havalimanı bölgesindeki lojistik projelerde çalışıyor musunuz?",
        a: "Evet. İstanbul Havalimanı çevresi ve Hadımköy'deki depo ve tesis inşaatlarında saha kazısı ve tesviye işlerini düzenli yürütüyoruz.",
      },
      {
        q: "Arnavutköy'de dolgu malzemesi temin ediyor musunuz?",
        a: "Stabilize, tuvenan ve kırma taş dolgu malzemelerini ocaktan sahaya taşıyoruz; kazı ve dolguyu tek teklif altında fiyatlandırıyoruz.",
      },
    ],
  },
  {
    slug: "tuzla",
    ad: "Tuzla",
    parent: "istanbul",
    path: "/hafriyat/istanbul/tuzla",
    title: "Tuzla Hafriyat Firması | Kazı, Moloz Taşıma, Teklif",
    h1: "Tuzla Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Tuzla'da hafriyat firması: temel kazısı, hafriyat toprağı taşıma, moloz kaldırma. Orhanlı ve OSB bölgesine hızlı sevkiyat, lisanslı araç. İşe özel teklif.",
    keywords:
      "tuzla hafriyat firmaları, tuzla hafriyat, tuzla hafriyat döküm sahası, tuzla kepçe kiralama, orhanlı hafriyat, tuzla hafriyat firması, tuzla moloz taşıma",
    intro: [
      "Tuzla; tersaneler bölgesi, deri OSB ve Orhanlı sanayi hattıyla Anadolu yakasının önemli hafriyat pazarlarından. Sanayi tesisleri ve konut projelerinde temel kazısı, hafriyat nakli ve moloz kaldırma hizmeti veriyoruz.",
      "Sabiha Gökçen Havalimanı çevresi ve Orhanlı'daki lojistik yatırımlar bölgede saha tesviyesi talebini artırıyor. TEM bağlantılı güzergâh planlamasıyla sevkiyatı trafiğe takılmadan yürütüyoruz.",
    ],
    bolgeler: ["Orhanlı", "Aydınlı", "İçmeler", "Mimar Sinan", "Şifa", "Akfırat"],
    faq: [
      {
        q: "Tuzla'da sanayi tesisi kazıları yapıyor musunuz?",
        a: "Evet. Tuzla OSB, deri OSB ve Orhanlı bölgesindeki fabrika ve depo inşaatlarında saha kazısı ana iş alanlarımızdandır.",
      },
      {
        q: "Tuzla'dan hafriyat dökümü nereye yapılıyor?",
        a: "Anadolu yakasındaki İBB ruhsatlı döküm sahalarını kullanıyoruz; döküm belgeleri şantiyenize iletilir.",
      },
    ],
  },
  {
    slug: "pendik",
    ad: "Pendik",
    parent: "istanbul",
    path: "/hafriyat/istanbul/pendik",
    title: "Pendik Hafriyat Firması | Kazı, Moloz Taşıma, Teklif",
    h1: "Pendik Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Pendik ve Kurtköy'de hafriyat firması: temel kazısı, hafriyat toprağı taşıma, moloz kaldırma. Mahalle bazlı hızlı sevkiyat, lisanslı araç. İşe özel teklif.",
    keywords:
      "pendik hafriyat firmaları, pendik hafriyat, kurtköy hafriyat firmaları, kurtköy hafriyat, pendik moloz taşıma, pendik hafriyat firması, pendik moloz taşıma",
    intro: [
      "Pendik'te Kurtköy ve Şeyhli'deki yeni konut bölgelerinden sahil hattındaki dönüşüm projelerine kadar kazı ve hafriyat taşıma hizmeti veriyoruz. Temel kazısı, moloz kaldırma ve dolgu işlerinde tek muhatapla çalışırsınız.",
      "Sabiha Gökçen çevresindeki ticari yatırımlar ve metro hattı etkisiyle Kurtköy aksında inşaat temposu yüksek. Bölgeyi tanıyan operatörlerimiz dar zamanlı iş programlarına uyum sağlar.",
    ],
    bolgeler: ["Kurtköy", "Şeyhli", "Kaynarca", "Velibaba", "Güzelyalı", "Yenişehir"],
    faq: [
      {
        q: "Pendik'te kentsel dönüşüm yıkım hafriyatı alıyor musunuz?",
        a: "Evet. Yıkım sonrası moloz yükleme, ayrıştırma ve ruhsatlı sahaya nakil Pendik'te sık yürüttüğümüz işlerdendir.",
      },
      {
        q: "Kurtköy'de hafriyat fiyatı ne kadar?",
        a: "Hacim, zemin ve döküm mesafesine göre değişir. Formdan bilgileri iletin; Kurtköy'e özel net fiyatı işinize özel bildirelim.",
      },
    ],
  },
  {
    slug: "sancaktepe",
    ad: "Sancaktepe",
    parent: "istanbul",
    path: "/hafriyat/istanbul/sancaktepe",
    title: "Sancaktepe Hafriyat Firması | Kazı, Moloz Taşıma, Teklif",
    h1: "Sancaktepe Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Sancaktepe'de hafriyat firması: temel kazısı, hafriyat toprağı taşıma, moloz kaldırma. Mahalle bazlı hızlı sevkiyat, lisanslı araç. İşinize özel teklif.",
    keywords:
      "sancaktepe hafriyat firmaları, sancaktepe hafriyat, sancaktepe hafriyat firması, sancaktepe moloz taşıma",
    intro: [
      "Sancaktepe, Anadolu yakasının en hızlı yapılaşan ilçelerinden biri olarak Samandıra ve Sarıgazi bölgelerinde yoğun hafriyat talebi üretiyor. Konut temelleri, site kazıları ve moloz kaldırma işlerinde ilçe genelinde hizmet veriyoruz.",
      "Şile Otoyolu ve çevre bağlantıları sayesinde Sancaktepe'den Anadolu yakası döküm sahalarına hızlı erişim mümkün; bu da taşıma maliyetini bölge lehine düşürüyor. Doğru saha seçimiyle m³ başına en uygun fiyatı çıkarıyoruz.",
    ],
    bolgeler: ["Samandıra", "Sarıgazi", "Yenidoğan", "Abdurrahmangazi", "Eyüp Sultan", "Veysel Karani"],
    faq: [
      {
        q: "Sancaktepe'de küçük ölçekli moloz işleri alıyor musunuz?",
        a: "Evet. Tek kamyonluk moloz ve tadilat atığı işlerinden büyük site kazılarına kadar her ölçekte talep alıyoruz.",
      },
      {
        q: "Sancaktepe'de hafriyat teklifi nasıl alırım?",
        a: "Sayfadaki formu doldurmanız yeterli; değerlendirme sonrasında arayıp net fiyat iletiyoruz.",
      },
    ],
  },
  {
    slug: "beylikduzu",
    ad: "Beylikdüzü",
    lokatif: "Beylikdüzü'nde",
    parent: "istanbul",
    path: "/hafriyat/istanbul/beylikduzu",
    title: "Beylikdüzü Hafriyat Firması | Kazı, Moloz Taşıma, Teklif",
    h1: "Beylikdüzü Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Beylikdüzü'nde hafriyat firması: temel kazısı, hafriyat toprağı taşıma, moloz kaldırma. Gürpınar dahil hızlı sevkiyat, lisanslı araç. İşinize özel teklif.",
    keywords:
      "beylikdüzü hafriyat firmaları, beylikdüzü hafriyat, beylikdüzü kepçe kiralama, gürpınar hafriyat, beylikdüzü hafriyat firması, beylikdüzü moloz taşıma",
    intro: [
      "Beylikdüzü'nde rezidans ve site projelerinin yoğunlaştığı Adnan Kahveci, Yakuplu ve Gürpınar bölgelerinde temel kazısı, hafriyat nakli ve moloz kaldırma hizmeti veriyoruz. Derin bodrumlu projelerde etaplı kazı planlamasıyla çalışıyoruz.",
      "İlçenin marmara kıyısındaki eğimli parselleri istinat ve şev çözümleri gerektirir; kazı programını statik projeye uygun kurup iksa imalatçılarıyla koordineli ilerliyoruz.",
    ],
    bolgeler: ["Adnan Kahveci", "Yakuplu", "Gürpınar", "Barış", "Cumhuriyet", "Kavaklı"],
    faq: [
      {
        q: "Beylikdüzü'nde derin bodrum kazısı yapıyor musunuz?",
        a: "Evet. Çok katlı bodrumlu rezidans projelerinde iksa ile koordineli etaplı kazı ve hafriyat nakli hizmeti veriyoruz.",
      },
      {
        q: "Beylikdüzü hafriyat fiyatını etkileyen nedir?",
        a: "Kazı derinliği, zemin sınıfı ve döküm sahası mesafesi ana etkenlerdir. Formu doldurun; projenize özel fiyatı aynı gün iletelim.",
      },
    ],
  },
  {
    slug: "umraniye",
    ad: "Ümraniye",
    parent: "istanbul",
    path: "/hafriyat/istanbul/umraniye",
    title: "Ümraniye Hafriyat Firması | Kazı, Moloz Taşıma, Teklif",
    h1: "Ümraniye Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Ümraniye'de hafriyat firması: temel kazısı, hafriyat toprağı taşıma, moloz kaldırma. Dudullu dahil hızlı sevkiyat, lisanslı araç. İşinize özel net teklif.",
    keywords:
      "ümraniye hafriyat firmaları, ümraniye hafriyat, ümraniye belediye moloz taşıma fiyatları, dudullu hafriyat, ümraniye hafriyat firması, ümraniye moloz taşıma",
    intro: [
      "Ümraniye'de finans merkezi çevresindeki ticari projelerden Dudullu OSB'deki sanayi yapılarına ve ilçe genelindeki dönüşüm inşaatlarına kadar kazı ve hafriyat hizmeti veriyoruz. Yoğun kent dokusunda güvenli kazı ve temiz sevkiyat önceliğimizdir.",
      "Merkezi konumdaki şantiyelerde saat kısıtları ve dar sokaklar sevkiyatı zorlaştırır. Gece yükleme izinleri ve uygun tonajlı araç seçimiyle Ümraniye'nin sıkışık bölgelerinde de programı aksatmadan çalışıyoruz.",
    ],
    bolgeler: ["Dudullu", "İnkılap", "Çakmak", "Ihlamurkuyu", "Tatlısu", "Yamanevler"],
    faq: [
      {
        q: "Ümraniye'de gece hafriyat sevkiyatı yapıyor musunuz?",
        a: "Gerekli izinler alındığında gece sevkiyatı planlıyoruz; yoğun bölge şantiyelerinde trafiğe takılmadan hızlı tahliye sağlıyoruz.",
      },
      {
        q: "Dudullu OSB'deki tesislere hizmet veriyor musunuz?",
        a: "Evet. Dudullu OSB ve çevresindeki sanayi yapılarında kazı, tesviye ve moloz işlerini düzenli yürütüyoruz.",
      },
    ],
  },
  {
    slug: "kartal",
    ad: "Kartal",
    parent: "istanbul",
    path: "/hafriyat/istanbul/kartal",
    title: "Kartal Hafriyat Firması | Kazı, Moloz Taşıma, Teklif",
    h1: "Kartal Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Kartal'da hafriyat firması: kentsel dönüşüm yıkımlarında temel kazısı, moloz kaldırma, hafriyat taşıma. Lisanslı araç, aynı gün servis, işe özel teklif.",
    keywords:
      "kartal hafriyat firmaları, kartal hafriyat, kartal moloz taşıma, kartal temel kazısı, yakacık hafriyat, soğanlık hafriyat, kartal hafriyat firması",
    intro: [
      "Kartal, eski sanayi parsellerinin konuta dönüştüğü ve kentsel dönüşümün en yoğun yaşandığı Anadolu yakası ilçelerinden. Yakacık, Soğanlık ve Cevizli hattındaki yıkım-yeniden yapım projelerinde temel kazısı, yıkım molozu kaldırma ve hafriyat nakli hizmeti veriyoruz.",
      "Kartal'da parseller çoğunlukla dar ve bitişik nizam olduğu için kazı, iksa imalatıyla etaplı ilerler. E-5 ve sahil yolu bağlantısı sayesinde Anadolu yakası döküm sahalarına erişim hızlıdır; bu da sefer süresini ve maliyeti aşağı çeker.",
    ],
    bolgeler: ["Yakacık", "Soğanlık", "Cevizli", "Orhantepe", "Esentepe", "Uğur Mumcu", "Hürriyet", "Petrol İş"],
    faq: [
      {
        q: "Kartal'da kentsel dönüşüm yıkım molozunu alıyor musunuz?",
        a: "Evet. Yıkım sonrası moloz yükleme, ayrıştırma ve ruhsatlı sahaya nakil Kartal'da en sık yaptığımız işlerden. Döküm belgeleri iş sahibine iletilir.",
      },
      {
        q: "Bitişik nizam parselde kazı yapabiliyor musunuz?",
        a: "Evet. Komşu binaya bitişik kazılarda iksa projesine uygun, etaplı çalışıyoruz; küçük tonajlı araç ve mini ekskavatör kombinasyonuyla dar parsellere giriyoruz.",
      },
    ],
  },
  {
    slug: "maltepe",
    ad: "Maltepe",
    parent: "istanbul",
    path: "/hafriyat/istanbul/maltepe",
    title: "Maltepe Hafriyat Firması | Kazı, Moloz Taşıma, Teklif",
    h1: "Maltepe Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Maltepe'de hafriyat firması: temel kazısı, moloz kaldırma, hafriyat toprağı taşıma. Başıbüyük ve Gülsuyu'nda eğimli arazi kazısı. İşinize özel teklif.",
    keywords:
      "maltepe hafriyat firmaları, maltepe hafriyat, maltepe moloz taşıma, maltepe temel kazısı, başıbüyük hafriyat, küçükyalı hafriyat, maltepe hafriyat firması",
    intro: [
      "Maltepe'de sahil hattındaki konut projelerinden Başıbüyük ve Gülsuyu'ndaki dönüşüm alanlarına kadar kazı ve hafriyat taşıma hizmeti veriyoruz. Küçükyalı ve Altayçeşme'deki tadilat molozu işlerinden site ölçekli temel kazılarına kadar her ölçekte çalışıyoruz.",
      "İlçenin kuzeyi belirgin şekilde eğimlidir; Başıbüyük ve Büyükbakkalköy hattındaki parsellerde kazı çoğu zaman istinat ve şev çözümleriyle birlikte planlanır. Eğimli arazide araç manevrası kısıtlı olduğundan sevkiyat düzenini önceden kuruyoruz.",
    ],
    bolgeler: ["Küçükyalı", "Altayçeşme", "Bağlarbaşı", "Cevizli", "Başıbüyük", "Gülsuyu", "Zümrütevler", "Fındıklı"],
    faq: [
      {
        q: "Maltepe'de eğimli arazide kazı yapıyor musunuz?",
        a: "Evet. Başıbüyük ve Gülsuyu gibi eğimli bölgelerde şev güvenliği ve istinat imalatıyla koordineli, etaplı kazı yapıyoruz.",
      },
      {
        q: "Maltepe'de daire tadilat molozu için de geliyor musunuz?",
        a: "Geliyoruz. Çuval bazlı veya küçük tonajlı araçla tek seferlik moloz kaldırma işleri de alıyoruz; minimum hacim şartımız yok.",
      },
    ],
  },
  {
    slug: "atasehir",
    ad: "Ataşehir",
    parent: "istanbul",
    path: "/hafriyat/istanbul/atasehir",
    title: "Ataşehir Hafriyat Firması | Kazı, Moloz Taşıma, Teklif",
    h1: "Ataşehir Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Ataşehir'de hafriyat firması: ofis ve rezidans projelerinde derin bodrum kazısı, moloz kaldırma, hafriyat taşıma. Gece sevkiyatı, işinize özel teklif.",
    keywords:
      "ataşehir hafriyat firmaları, ataşehir hafriyat, ataşehir moloz taşıma, ataşehir temel kazısı, küçükbakkalköy hafriyat, içerenköy hafriyat, ataşehir hafriyat firması",
    intro: [
      "Ataşehir, finans merkezi çevresindeki ofis ve rezidans yatırımlarıyla İstanbul'un en yoğun derin kazı bölgelerinden biri. Çok katlı bodrum otoparkı olan projelerde iksa ile koordineli etaplı kazı, hafriyat nakli ve moloz kaldırma hizmeti veriyoruz.",
      "İlçedeki şantiyeler yoğun trafik akslarının üzerinde olduğu için sevkiyat saatleri kritiktir. Gerekli izinler alındığında gece yüklemesi planlayarak gündüz trafiğine takılmadan yüksek hacimli tahliye yapıyoruz.",
    ],
    bolgeler: ["Barbaros", "Küçükbakkalköy", "İçerenköy", "Yenisahra", "Ferhatpaşa", "Örnek", "Esatpaşa", "İnönü"],
    faq: [
      {
        q: "Ataşehir'de çok katlı bodrum kazısı yapıyor musunuz?",
        a: "Evet. Ofis ve rezidans projelerinde 3–4 bodrum katına kadar derin kazıları iksa imalatçısıyla koordineli, etaplı olarak yürütüyoruz.",
      },
      {
        q: "Gece hafriyat sevkiyatı mümkün mü?",
        a: "Gerekli izinler alındığında gece sevkiyatı planlıyoruz; Ataşehir'in yoğun akslarında bu, iş programını belirgin şekilde hızlandırır.",
      },
    ],
  },
  {
    slug: "avcilar",
    ad: "Avcılar",
    parent: "istanbul",
    path: "/hafriyat/istanbul/avcilar",
    title: "Avcılar Hafriyat Firması | Kazı, Moloz Taşıma, Teklif",
    h1: "Avcılar Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Avcılar'da hafriyat firması: dönüşüm projelerinde temel kazısı, zemin iyileştirme kazısı, moloz kaldırma ve hafriyat taşıma. İşinize özel fiyat teklifi.",
    keywords:
      "avcılar hafriyat firmaları, avcılar hafriyat, avcılar moloz taşıma, avcılar temel kazısı, ambarlı hafriyat, firuzköy hafriyat, avcılar hafriyat firması",
    intro: [
      "Avcılar, alüvyonlu zemin yapısı ve deprem riski nedeniyle kentsel dönüşümün öncelikli ilan edildiği ilçelerden. Merkez, Denizköşkler ve Gümüşpala hattındaki yıkım-yeniden yapım projelerinde temel kazısı, yıkım molozu kaldırma ve hafriyat nakli yapıyoruz.",
      "Bölgede zemin iyileştirme ve derin temel uygulamaları sık görülür; bu da kazı hacmini büyütür. Ambarlı liman ve E-5 bağlantısı sayesinde Avrupa yakası döküm sahalarına sevkiyat planı kolay kurulur.",
    ],
    bolgeler: ["Merkez", "Denizköşkler", "Gümüşpala", "Ambarlı", "Firuzköy", "Cihangir", "Tahtakale", "Üniversite"],
    faq: [
      {
        q: "Avcılar'da zemin iyileştirme kazılarını yapıyor musunuz?",
        a: "Evet. Derin temel ve zemin iyileştirme projelerinde çıkan yüksek hacimli hafriyatın taşınması ve uygun dolgu malzemesinin getirilmesi uzmanlık alanımızdır.",
      },
      {
        q: "Avcılar'da yıkım sonrası saha temizliği yapıyor musunuz?",
        a: "Yapıyoruz. Yıkım molozunun ayrıştırılması, yüklenmesi ve ruhsatlı sahaya nakli ile arsanın inşaata hazır teslimi hizmetimize dahildir.",
      },
    ],
  },
  {
    slug: "kucukcekmece",
    ad: "Küçükçekmece",
    parent: "istanbul",
    path: "/hafriyat/istanbul/kucukcekmece",
    title: "Küçükçekmece Hafriyat Firması | Kazı, Moloz, Teklif",
    h1: "Küçükçekmece Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Küçükçekmece'de hafriyat firması: Halkalı, Sefaköy ve İkitelli'de temel kazısı, moloz kaldırma, hafriyat taşıma. Lisanslı araç, işinize özel teklif.",
    keywords:
      "küçükçekmece hafriyat firmaları, küçükçekmece hafriyat, küçükçekmece moloz taşıma, halkalı hafriyat, sefaköy hafriyat, ikitelli hafriyat, küçükçekmece temel kazısı",
    intro: [
      "Küçükçekmece; Halkalı'daki büyük konut etapları, Sefaköy'ün yoğun kent dokusu ve İkitelli OSB'ye komşu sanayi parselleriyle sürekli hafriyat talebi üretir. Konut temellerinden tesis sahalarına kadar kazı, nakliye ve moloz işlerini üstleniyoruz.",
      "İlçede hem çok bloklu site kazıları hem dar sokaklarda tadilat molozu işleri bir arada yürür. Aynı gün içinde farklı tonajda araç görevlendirerek her iki ölçeğe de aynı ekiple cevap veriyoruz.",
    ],
    bolgeler: ["Halkalı", "Sefaköy", "İkitelli", "Atakent", "Kanarya", "Cennet", "Söğütlüçeşme", "Yeşilova"],
    faq: [
      {
        q: "İkitelli OSB'deki tesislere hizmet veriyor musunuz?",
        a: "Evet. İkitelli OSB ve çevresindeki üretim tesisi, depo ve atölye inşaatlarında saha kazısı, tesviye ve moloz işlerini düzenli yürütüyoruz.",
      },
      {
        q: "Halkalı'daki site projelerinde etaplı çalışıyor musunuz?",
        a: "Evet. Çok bloklu projelerde etaplı kazı ve sevkiyat planı kurup, blok teslim programına uygun şekilde ilerliyoruz.",
      },
    ],
  },
  {
    slug: "silivri",
    ad: "Silivri",
    parent: "istanbul",
    path: "/hafriyat/istanbul/silivri",
    title: "Silivri Hafriyat Firması | Kazı, Moloz Taşıma, Teklif",
    h1: "Silivri Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Silivri'de hafriyat firması: villa, site ve depo projelerinde temel kazısı, dolgu, moloz taşıma. Döküm sahalarına yakınlık avantajı, işe özel teklif.",
    keywords:
      "silivri hafriyat firmaları, silivri hafriyat, silivri moloz taşıma, silivri temel kazısı, selimpaşa hafriyat, silivri hafriyat döküm sahası, silivri hafriyat firması",
    intro: [
      "Silivri; sahil hattındaki villa ve site projeleri ile D-100 aksındaki lojistik depo yatırımlarıyla Avrupa yakasının batı ucundaki en hareketli inşaat bölgesi. Temel kazısı, arazi tesviyesi, dolgu ve moloz taşıma işlerini tek elden yürütüyoruz.",
      "Bölgenin en büyük avantajı, İstanbul'un lisanslı hafriyat döküm sahalarının önemli bölümünün Silivri ve çevresinde olması. Sahaya mesafe kısa olduğu için sefer süresi ve buna bağlı m³ maliyeti, merkez ilçelere göre belirgin şekilde düşük kalır.",
    ],
    bolgeler: ["Merkez", "Selimpaşa", "Gümüşyaka", "Ortaköy", "Alipaşa", "Değirmenköy", "Çanta", "Semizkumlar"],
    faq: [
      {
        q: "Silivri'de hafriyat neden daha uygun fiyatlı?",
        a: "Lisanslı döküm sahalarının çoğu bu bölgede olduğu için kamyon gidiş-dönüş süresi kısalır; günlük sefer sayısı artar ve m³ başına maliyet düşer.",
      },
      {
        q: "Silivri'de depo ve lojistik tesis sahası kazısı yapıyor musunuz?",
        a: "Evet. Geniş arazili depo projelerinde saha tesviyesi, kazı-dolgu dengesi hesabı ve stabilize dolgu teminini birlikte planlıyoruz.",
      },
    ],
  },
  {
    slug: "catalca",
    ad: "Çatalca",
    parent: "istanbul",
    path: "/hafriyat/istanbul/catalca",
    title: "Çatalca Hafriyat Firması | Kazı, Dolgu, Tesviye İşleri",
    h1: "Çatalca Hafriyat Firması — Kazı, Dolgu ve Arazi Tesviyesi",
    description:
      "Çatalca'da hafriyat firması: arazi tesviyesi, temel kazısı, dolgu malzemesi ve hafriyat taşıma. Geniş arazi projelerinde çok araçlı sevkiyat, işe özel teklif.",
    keywords:
      "çatalca hafriyat firmaları, çatalca hafriyat, çatalca kazı, çatalca dolgu, çatalca arazi tesviye, çatalca hafriyat döküm sahası, çatalca hafriyat firması",
    intro: [
      "Çatalca, geniş tarım ve sanayi arazileriyle İstanbul'un tesviye ve dolgu işlerinin yoğunlaştığı ilçesi. Depo ve tesis sahalarından çiftlik ve villa projelerine kadar arazi düzenleme, temel kazısı ve dolgu malzemesi temini yapıyoruz.",
      "Bölgedeki projelerde kazı kadar dolgu da belirleyicidir: arazi kotunu düzenlerken kazıdan çıkan uygun malzemeyi sahada değerlendirip hem döküm hem malzeme maliyetini düşürüyoruz. Çatalca çevresindeki döküm sahalarına yakınlık sevkiyatı hızlandırır.",
    ],
    bolgeler: ["Kaleiçi", "Ferhatpaşa", "Ovayenice", "Hallaçlı", "Karacaköy", "Ormanlı", "Subaşı", "Çanakça"],
    faq: [
      {
        q: "Çatalca'da arazi tesviyesi yapıyor musunuz?",
        a: "Evet. Kot planına göre saha tesviyesi, kazı-dolgu dengesi hesabı ve serme-sıkıştırma işlerini tek teklif altında yürütüyoruz.",
      },
      {
        q: "Dolgu malzemesini de siz mi getiriyorsunuz?",
        a: "Getiriyoruz. Stabilize, tuvenan ve kırma taş dolgu malzemesini ocaktan sahaya taşıyor, kazı ve dolguyu tek fiyatla teklif ediyoruz.",
      },
    ],
  },
  {
    slug: "buyukcekmece",
    ad: "Büyükçekmece",
    parent: "istanbul",
    path: "/hafriyat/istanbul/buyukcekmece",
    title: "Büyükçekmece Hafriyat Firması | Kazı, Moloz, Teklif",
    h1: "Büyükçekmece Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Büyükçekmece'de hafriyat firması: villa ve site projelerinde temel kazısı, moloz kaldırma, dolgu ve hafriyat taşıma. Lisanslı araç, işinize özel teklif.",
    keywords:
      "büyükçekmece hafriyat firmaları, büyükçekmece hafriyat, büyükçekmece moloz taşıma, mimarsinan hafriyat, kumburgaz hafriyat, büyükçekmece temel kazısı",
    intro: [
      "Büyükçekmece; göl çevresindeki villa siteleri, Kumburgaz–Celaliye sahil hattı ve TÜYAP çevresindeki ticari yapılarla sürekli inşaat trafiğine sahne oluyor. Temel kazısı, hafriyat nakli, moloz kaldırma ve dolgu işlerinde ilçe genelinde hizmet veriyoruz.",
      "Sahil şeridindeki parsellerde taban suyu seviyesi yüksek olabildiği için kazı, susuzlaştırma planıyla birlikte kurulur. Site içi ve dar giriş gerektiren villa projelerinde küçük tonajlı araçlarla çalışıyoruz.",
    ],
    bolgeler: ["Mimarsinan", "Kumburgaz", "Celaliye", "Kamiloba", "Türkoba", "Atatürk", "Dizdariye", "Fatih"],
    faq: [
      {
        q: "Büyükçekmece'de villa temel kazısı yapıyor musunuz?",
        a: "Evet. Göl çevresi ve sahil hattındaki villa ve site projelerinde temel kazısı, hafriyat nakli ve dolgu hizmetini tek pakette veriyoruz.",
      },
      {
        q: "Taban suyu çıkan parsellerde ne yapıyorsunuz?",
        a: "Drenaj hendeği ve dalgıç pompayla susuzlaştırma planı kuruyor, kazıyı taban bozulmadan tamamlıyoruz; gerekirse kuyu tipi drenaj uyguluyoruz.",
      },
    ],
  },
  {
    slug: "eyupsultan",
    ad: "Eyüpsultan",
    parent: "istanbul",
    path: "/hafriyat/istanbul/eyupsultan",
    title: "Eyüpsultan Hafriyat Firması | Kazı, Moloz, Teklif",
    h1: "Eyüpsultan Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Eyüpsultan'da hafriyat firması: temel kazısı, moloz kaldırma, hafriyat taşıma. Odayeri döküm sahasına yakınlık avantajı. İşinize özel net teklif.",
    keywords:
      "eyüpsultan hafriyat, eyüpsultan hafriyat firmaları, alibeyköy hafriyat, göktürk hafriyat, kemerburgaz hafriyat, eyüpsultan moloz taşıma",
    intro: [
      "Eyüpsultan; Alibeyköy'ün dönüşüm alanlarından Göktürk ve Kemerburgaz'ın villa ve site projelerine kadar geniş bir yelpazede hafriyat talebi üretiyor. Temel kazısı, moloz kaldırma, hafriyat nakli ve dolgu işlerinde ilçe genelinde hizmet veriyoruz.",
      "İlçenin en belirgin avantajı, İstanbul'un ana hafriyat ve inert atık tesislerinden Odayeri'nin Eyüpsultan sınırlarında olması. Sahaya mesafe kısa olduğu için sefer süresi düşer; bu da m³ başına maliyeti çevre ilçelere göre aşağı çeker.",
    ],
    bolgeler: ["Alibeyköy", "Göktürk", "Kemerburgaz", "Akşemsettin", "Yeşilpınar", "Silahtarağa", "Güzeltepe", "Merkez"],
    faq: [
      {
        q: "Eyüpsultan'da hafriyat maliyeti neden daha uygun?",
        a: "Odayeri döküm tesisi ilçe sınırlarında; kamyon gidiş-dönüşü kısaldığı için günlük sefer sayısı artar ve m³ başına maliyet düşer.",
      },
      {
        q: "Göktürk ve Kemerburgaz'da villa kazısı yapıyor musunuz?",
        a: "Evet. Göktürk ve Kemerburgaz'daki villa ve site projelerinde temel kazısı, hafriyat nakli ve dolgu hizmetini tek pakette veriyoruz.",
      },
    ],
  },
  {
    slug: "sultanbeyli",
    ad: "Sultanbeyli",
    parent: "istanbul",
    path: "/hafriyat/istanbul/sultanbeyli",
    title: "Sultanbeyli Hafriyat Firması | Kazı, Moloz, Teklif",
    h1: "Sultanbeyli Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Sultanbeyli'de hafriyat firması: kentsel dönüşüm projelerinde temel kazısı, yıkım molozu kaldırma ve hafriyat taşıma. İşinize özel net fiyat teklifi.",
    keywords:
      "sultanbeyli hafriyat, sultanbeyli hafriyat firmaları, sultanbeyli moloz taşıma, sultanbeyli temel kazısı, sultanbeyli hafriyat firması",
    intro: [
      "Sultanbeyli, ruhsatsız yapı stokunun yenilendiği kapsamlı kentsel dönüşüm süreciyle Anadolu yakasının en yoğun yıkım-yeniden yapım bölgelerinden biri. Yıkım sonrası moloz kaldırma, temel kazısı ve hafriyat nakli ilçedeki ana işlerimiz.",
      "Parseller genellikle küçük ve sokaklar dar olduğu için sevkiyat planı kritik. TEM bağlantısı sayesinde Anadolu yakası döküm sahalarına erişim hızlı; küçük tonajlı araçlarla dar sokaklara girip ana yolda büyük araca aktarma yaparak programı hızlandırıyoruz.",
    ],
    bolgeler: ["Abdurrahmangazi", "Battalgazi", "Fatih", "Hasanpaşa", "Mehmet Akif", "Turgut Reis", "Mecidiye", "Orhangazi"],
    faq: [
      {
        q: "Sultanbeyli'de yıkım molozu alıyor musunuz?",
        a: "Evet. Kentsel dönüşüm yıkımları sonrası moloz yükleme, ayrıştırma ve ruhsatlı sahaya nakil ilçedeki en sık yaptığımız iştir; döküm fişleri iş sahibine iletilir.",
      },
      {
        q: "Dar sokaklara araç girebiliyor mu?",
        a: "Giriyor. Dar sokaklarda küçük tonajlı damperli araç kullanıyor, gerekirse ana yolda büyük araca aktarma yaparak sefer sayısını azaltıyoruz.",
      },
    ],
  },
  {
    slug: "cekmekoy",
    ad: "Çekmeköy",
    parent: "istanbul",
    path: "/hafriyat/istanbul/cekmekoy",
    title: "Çekmeköy Hafriyat Firması | Kazı, Moloz, Teklif",
    h1: "Çekmeköy Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Çekmeköy'de hafriyat firması: villa ve site projelerinde temel kazısı, moloz kaldırma, dolgu. Ömerli çevresine yakın filo, işinize özel teklif.",
    keywords:
      "çekmeköy hafriyat, çekmeköy hafriyat firmaları, alemdağ hafriyat, taşdelen hafriyat, ömerli hafriyat, çekmeköy moloz taşıma",
    intro: [
      "Çekmeköy; Alemdağ, Taşdelen ve Ömerli hattındaki villa ve site projeleriyle Anadolu yakasının hızlı büyüyen ilçelerinden. Temel kazısı, hafriyat nakli, moloz kaldırma ve dolgu işlerinde ilçe genelinde çalışıyoruz.",
      "Ömerli havzasına komşu bölgelerde imar ve çevre kısıtları nedeniyle hafriyatın ruhsatlı sahaya gitmesi ayrıca titizlik ister. Bölgedeki döküm sahalarına yakınlık sefer süresini kısaltır; belge takibini biz yürütürüz.",
    ],
    bolgeler: ["Alemdağ", "Taşdelen", "Ömerli", "Soğukpınar", "Hamidiye", "Mimarsinan", "Merkez", "Aydınlar"],
    faq: [
      {
        q: "Çekmeköy'de villa temel kazısı yapıyor musunuz?",
        a: "Evet. Alemdağ ve Taşdelen'deki villa ve site projelerinde temel kazısı, hafriyat nakli ve dolgu hizmetini tek pakette sunuyoruz.",
      },
      {
        q: "Ömerli çevresinde döküm izni sorun oluyor mu?",
        a: "Ruhsatlı saha seçimi ve taşıma izin belgeleri bizde olduğu için sorun yaşanmıyor; her seferin döküm fişi tarafınıza iletilir.",
      },
    ],
  },
  {
    slug: "beykoz",
    ad: "Beykoz",
    parent: "istanbul",
    path: "/hafriyat/istanbul/beykoz",
    title: "Beykoz Hafriyat Firması | Kazı, Moloz Taşıma, Teklif",
    h1: "Beykoz Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Beykoz'da hafriyat firması: yamaç arazide temel kazısı, moloz kaldırma, hafriyat taşıma. Dar yollara küçük tonajlı araç. İşinize özel teklif.",
    keywords:
      "beykoz hafriyat, beykoz hafriyat firmaları, kavacık hafriyat, paşabahçe hafriyat, beykoz moloz taşıma, beykoz temel kazısı",
    intro: [
      "Beykoz'da Kavacık'ın ofis ve ticari yapılarından boğaz yamaçlarındaki villa ve konak projelerine kadar kazı ve hafriyat hizmeti veriyoruz. Tadilat molozu kaldırmadan bodrum kazısına her ölçekte iş alıyoruz.",
      "İlçenin orman dokusu ve eğimli topografyası nedeniyle parsellere erişim çoğu zaman dar ve virajlı yollardan sağlanır. Bu bölgede araç seçimi işin süresini doğrudan belirler; küçük tonajlı damperli araç ve mini ekskavatör kombinasyonuyla çalışıyoruz.",
    ],
    bolgeler: ["Kavacık", "Paşabahçe", "Çubuklu", "Anadoluhisarı", "Acarlar", "Rüzgarlıbahçe", "Ortaçeşme", "Yenimahalle"],
    faq: [
      {
        q: "Beykoz'un dar yollarına araç girebiliyor mu?",
        a: "Evet. Yamaç ve dar yollu bölgelerde küçük tonajlı damperli araç ve mini ekskavatörle çalışıyor, sevkiyatı trafiğe göre planlıyoruz.",
      },
      {
        q: "Kavacık'taki ofis projelerinde bodrum kazısı yapıyor musunuz?",
        a: "Yapıyoruz. Kavacık ve çevresindeki ticari projelerde iksa ile koordineli, etaplı bodrum kazısı yürütüyoruz.",
      },
    ],
  },
  {
    slug: "sariyer",
    ad: "Sarıyer",
    parent: "istanbul",
    path: "/hafriyat/istanbul/sariyer",
    title: "Sarıyer Hafriyat Firması | Kazı, Moloz Taşıma, Teklif",
    h1: "Sarıyer Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Sarıyer'de hafriyat firması: villa ve site projelerinde temel kazısı, moloz kaldırma, istinatlı yamaç kazısı. İşinize özel net fiyat teklifi.",
    keywords:
      "sarıyer hafriyat, sarıyer hafriyat firmaları, zekeriyaköy hafriyat, istinye hafriyat, sarıyer moloz taşıma, sarıyer temel kazısı",
    intro: [
      "Sarıyer'de Zekeriyaköy ve Bahçeköy'ün villa siteleri, İstinye–Tarabya hattındaki konut projeleri ve Maslak sınırındaki ticari yapılar için kazı ve hafriyat hizmeti veriyoruz. Temel kazısı, moloz kaldırma ve dolgu işleri ana kalemlerimiz.",
      "İlçenin eğimli arazisinde kazı çoğu zaman istinat ve şev çözümleriyle birlikte planlanır; yamaçta çalışan araç için manevra alanı ve güvenlik önceliklidir. Boğaz hattındaki dar yollarda sevkiyat saatleri trafik yoğunluğuna göre kurulur.",
    ],
    bolgeler: ["Zekeriyaköy", "Bahçeköy", "İstinye", "Tarabya", "Maslak", "Hacıosman", "Kilyos", "Rumelifeneri"],
    faq: [
      {
        q: "Sarıyer'de yamaç arazide kazı yapıyor musunuz?",
        a: "Evet. Eğimli parsellerde şev güvenliği ve istinat imalatıyla koordineli, etaplı kazı yürütüyoruz.",
      },
      {
        q: "Zekeriyaköy'deki site projelerinde çalışıyor musunuz?",
        a: "Çalışıyoruz. Zekeriyaköy ve Bahçeköy'deki villa ve site projelerinde temel kazısı, hafriyat nakli ve dolgu hizmeti veriyoruz.",
      },
    ],
  },
  {
    slug: "sultangazi",
    ad: "Sultangazi",
    parent: "istanbul",
    path: "/hafriyat/istanbul/sultangazi",
    title: "Sultangazi Hafriyat Firması | Kazı, Moloz, Teklif",
    h1: "Sultangazi Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Sultangazi'de hafriyat firması: kentsel dönüşümde temel kazısı, yıkım molozu kaldırma, hafriyat taşıma. Cebeci sanayi bölgesi. İşe özel teklif.",
    keywords:
      "sultangazi hafriyat, sultangazi hafriyat firmaları, cebeci hafriyat, habibler hafriyat, sultangazi moloz taşıma, sultangazi temel kazısı",
    intro: [
      "Sultangazi'de kentsel dönüşüm projeleri ve Cebeci sanayi bölgesindeki atölye-depo yapıları sürekli hafriyat talebi üretiyor. Yıkım molozu kaldırma, temel kazısı ve hafriyat nakli ilçedeki ana çalışma alanlarımız.",
      "İlçe, Avrupa yakasının kuzeyindeki döküm sahalarına ve Odayeri hattına yakın konumda; bu da sefer süresini kısaltır. Yoğun kent dokusunda çalışırken sevkiyatı okul ve mesai saatleri dışına planlayarak trafiği ve şikâyet riskini azaltıyoruz.",
    ],
    bolgeler: ["Cebeci", "Habibler", "Esentepe", "50. Yıl", "Gazi", "Sultançiftliği", "Yayla", "Uğur Mumcu"],
    faq: [
      {
        q: "Cebeci sanayi bölgesinde hizmet veriyor musunuz?",
        a: "Evet. Cebeci ve çevresindeki atölye, depo ve sanayi yapılarında kazı, tesviye ve moloz işlerini yürütüyoruz.",
      },
      {
        q: "Sultangazi'de yıkım sonrası saha temizliği yapıyor musunuz?",
        a: "Yapıyoruz. Yıkım molozunun yüklenmesi, ruhsatlı sahaya nakli ve arsanın inşaata hazır teslimi hizmetimize dahildir.",
      },
    ],
  },
  {
    slug: "bagcilar",
    ad: "Bağcılar",
    parent: "istanbul",
    path: "/hafriyat/istanbul/bagcilar",
    title: "Bağcılar Hafriyat Firması | Kazı, Moloz Taşıma, Teklif",
    h1: "Bağcılar Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Bağcılar'da hafriyat firması: dar sokaklarda temel kazısı, tadilat ve yıkım molozu kaldırma, hafriyat taşıma. İşinize özel net fiyat teklifi.",
    keywords:
      "bağcılar hafriyat, bağcılar hafriyat firmaları, güneşli hafriyat, mahmutbey hafriyat, bağcılar moloz taşıma, bağcılar temel kazısı",
    intro: [
      "Bağcılar, İstanbul'un en yoğun kent dokusuna sahip ilçelerinden; sanayi siteleri, iş hanları ve dönüşüm bekleyen konut stoku bir arada. Tadilat molozundan bina temeli kazısına kadar ilçe genelinde hizmet veriyoruz.",
      "Dar sokaklar, park sorunu ve gündüz trafiği Bağcılar'da sevkiyatın önündeki asıl engeldir. Küçük tonajlı araç kullanımı, gerekli izinlerle gece yüklemesi ve kısa mesafeli aktarma düzeniyle işin süresini kısaltıyoruz.",
    ],
    bolgeler: ["Güneşli", "Kirazlı", "Mahmutbey", "Yenimahalle", "Demirkapı", "Yıldıztepe", "Barbaros", "Fevzi Çakmak"],
    faq: [
      {
        q: "Bağcılar'da tek kamyonluk moloz işi alıyor musunuz?",
        a: "Alıyoruz. Daire ve dükkân tadilatlarında çuval ya da küçük tonajlı araçla tek seferlik moloz kaldırma yapıyoruz; minimum hacim şartımız yok.",
      },
      {
        q: "Dar sokakta yükleme nasıl yapılıyor?",
        a: "Küçük tonajlı araç ve mini ekskavatörle çalışıyor, gerekirse ana caddede büyük araca aktarma yaparak sefer sayısını azaltıyoruz.",
      },
    ],
  },
  {
    slug: "kagithane",
    ad: "Kağıthane",
    parent: "istanbul",
    path: "/hafriyat/istanbul/kagithane",
    title: "Kağıthane Hafriyat Firması | Kazı, Moloz, Teklif",
    h1: "Kağıthane Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Kağıthane'de hafriyat firması: ofis ve dönüşüm projelerinde bodrum kazısı, moloz kaldırma, hafriyat taşıma. Gece sevkiyatı, işe özel teklif.",
    keywords:
      "kağıthane hafriyat, kağıthane hafriyat firmaları, seyrantepe hafriyat, çağlayan hafriyat, kağıthane moloz taşıma, kağıthane temel kazısı",
    intro: [
      "Kağıthane; Seyrantepe ve Çağlayan hattındaki ofis kuleleri ile ilçe genelindeki konut dönüşümünün aynı anda yürüdüğü bir bölge. Derin bodrum kazılarından tadilat molozu kaldırmaya kadar her ölçekte iş üstleniyoruz.",
      "Merkezi konum ve yoğun trafik, Kağıthane şantiyelerinde sevkiyat saatlerini belirleyici kılıyor. Gerekli izinler alındığında gece yüklemesi planlayarak gündüz trafiğine takılmadan yüksek hacimli tahliye yapıyoruz.",
    ],
    bolgeler: ["Seyrantepe", "Çağlayan", "Gültepe", "Sanayi", "Merkez", "Nurtepe", "Hamidiye", "Talatpaşa"],
    faq: [
      {
        q: "Kağıthane'de derin bodrum kazısı yapıyor musunuz?",
        a: "Evet. Ofis ve rezidans projelerinde iksa imalatçısıyla koordineli, etaplı derin kazı yürütüyoruz.",
      },
      {
        q: "Gece hafriyat sevkiyatı mümkün mü?",
        a: "Gerekli izinler alındığında gece sevkiyatı planlıyoruz; Kağıthane'nin yoğun akslarında bu, iş programını belirgin şekilde hızlandırır.",
      },
    ],
  },
  {
    slug: "kadikoy",
    ad: "Kadıköy",
    parent: "istanbul",
    path: "/hafriyat/istanbul/kadikoy",
    title: "Kadıköy Hafriyat Firması | Moloz Taşıma, Kazı, Teklif",
    h1: "Kadıköy Hafriyat ve Moloz Taşıma",
    description:
      "Kadıköy'de hafriyat ve moloz taşıma: tadilat molozu, temel kazısı, hafriyat nakli. Fikirtepe dönüşüm bölgesi. Aynı gün servis, işe özel teklif.",
    keywords:
      "kadıköy hafriyat, kadıköy hafriyat firmaları, kadıköy moloz taşıma, fikirtepe hafriyat, kadıköy tadilat molozu, kadıköy temel kazısı",
    intro: [
      "Kadıköy'de iş iki koldan yürür: Fikirtepe ve çevresindeki büyük ölçekli kentsel dönüşüm kazıları ile Moda, Göztepe ve Suadiye hattındaki daire ve dükkân tadilatlarının molozu. İkisine de aynı ekiple cevap veriyoruz.",
      "Merkez mahallelerde park yoğunluğu ve dar sokaklar yüklemeyi zorlaştırır; bu bölgelerde çuval bazlı toplama ya da küçük tonajlı araçla çalışıyoruz. Fikirtepe gibi büyük şantiyelerde ise çok araçlı sevkiyat düzeni kuruyoruz.",
    ],
    bolgeler: ["Fikirtepe", "Göztepe", "Erenköy", "Suadiye", "Bostancı", "Koşuyolu", "Sahrayıcedit", "Moda"],
    faq: [
      {
        q: "Kadıköy'de daire tadilat molozu alıyor musunuz?",
        a: "Alıyoruz. Çuval bazlı toplama ya da küçük tonajlı araçla tek seferlik moloz kaldırma yapıyoruz; apartman içi taşıma da hizmete dahil edilebilir.",
      },
      {
        q: "Fikirtepe dönüşüm projelerinde çalışıyor musunuz?",
        a: "Evet. Fikirtepe ve çevresindeki yıkım sonrası moloz nakli ile bodrumlu blok kazılarında çok araçlı sevkiyat planıyla çalışıyoruz.",
      },
    ],
  },
  {
    slug: "uskudar",
    ad: "Üsküdar",
    parent: "istanbul",
    path: "/hafriyat/istanbul/uskudar",
    title: "Üsküdar Hafriyat Firması | Moloz Taşıma, Kazı, Teklif",
    h1: "Üsküdar Hafriyat ve Moloz Taşıma",
    description:
      "Üsküdar'da hafriyat ve moloz taşıma: tadilat molozu, temel kazısı, hafriyat nakli. Dar sokaklara küçük tonajlı araç. İşinize özel teklif.",
    keywords:
      "üsküdar hafriyat, üsküdar hafriyat firmaları, üsküdar moloz taşıma, kısıklı hafriyat, altunizade hafriyat, üsküdar tadilat molozu",
    intro: [
      "Üsküdar'da Altunizade ve Kısıklı'nın ticari yapılarından sahil hattındaki tarihi dokuya kadar geniş bir alanda moloz kaldırma ve kazı hizmeti veriyoruz. Tadilat molozu, bodrum kazısı ve hafriyat nakli ana işlerimiz.",
      "İlçenin eski yerleşim dokusunda sokaklar dar, eğim yüksektir; büyük araç çoğu parsele giremez. Küçük tonajlı damperli araç ve gerektiğinde ana caddede aktarma düzeniyle çalışarak hem süreyi hem komşuluk şikâyetini azaltıyoruz.",
    ],
    bolgeler: ["Altunizade", "Kısıklı", "Bulgurlu", "Ünalan", "Çengelköy", "Kuzguncuk", "Burhaniye", "Bahçelievler"],
    faq: [
      {
        q: "Üsküdar'ın dar sokaklarına araç girebiliyor mu?",
        a: "Giriyor. Küçük tonajlı damperli araç kullanıyor, gerekirse ana caddede büyük araca aktarma yaparak sefer sayısını düşürüyoruz.",
      },
      {
        q: "Üsküdar'da hafta sonu moloz kaldırıyor musunuz?",
        a: "Uygun araç varsa hafta sonu da servis veriyoruz; yoğun dönemlerde ertesi güne planlıyoruz. Acil işlerde telefonla arayın.",
      },
    ],
  },
  {
    slug: "sisli",
    ad: "Şişli",
    parent: "istanbul",
    path: "/hafriyat/istanbul/sisli",
    title: "Şişli Hafriyat Firması | Moloz Taşıma, Kazı, Teklif",
    h1: "Şişli Hafriyat ve Moloz Taşıma",
    description:
      "Şişli'de hafriyat ve moloz taşıma: ofis tadilat molozu, bodrum kazısı, hafriyat nakli. Gece sevkiyatı ile trafiksiz tahliye. İşe özel teklif.",
    keywords:
      "şişli hafriyat, şişli hafriyat firmaları, şişli moloz taşıma, mecidiyeköy hafriyat, bomonti hafriyat, şişli tadilat molozu",
    intro: [
      "Şişli'de Mecidiyeköy ve Esentepe'nin ofis kuleleri, Bomonti'nin dönüşen sanayi yapıları ve merkez mahallelerin konut tadilatları bir arada yürüyor. Ofis kat tadilatı molozundan bodrum kazısına kadar her ölçekte iş alıyoruz.",
      "İlçe İstanbul'un en yoğun trafik akslarının üzerinde; gündüz sevkiyat çoğu zaman verimsizdir. Gerekli izinler alındığında gece yüklemesi planlayarak hem işi hızlandırıyor hem bina sakinlerini rahatsız etmeden çalışıyoruz.",
    ],
    bolgeler: ["Mecidiyeköy", "Bomonti", "Esentepe", "Fulya", "Gülbağ", "Kuştepe", "Halaskargazi", "Teşvikiye"],
    faq: [
      {
        q: "Şişli'de ofis tadilat molozu alıyor musunuz?",
        a: "Evet. Plaza ve iş merkezlerinde kat tadilatı molozunu asansör ve yükleme saatlerine göre planlayarak kaldırıyoruz.",
      },
      {
        q: "Gece moloz sevkiyatı yapıyor musunuz?",
        a: "Gerekli izinler alındığında evet; Şişli'nin trafik yoğunluğunda gece sevkiyatı işi belirgin şekilde hızlandırır.",
      },
    ],
  },
  {
    slug: "besiktas",
    ad: "Beşiktaş",
    parent: "istanbul",
    path: "/hafriyat/istanbul/besiktas",
    title: "Beşiktaş Hafriyat Firması | Moloz Taşıma, Kazı, Teklif",
    h1: "Beşiktaş Hafriyat ve Moloz Taşıma",
    description:
      "Beşiktaş'ta hafriyat ve moloz taşıma: daire ve ofis tadilat molozu, bodrum kazısı. Etiler, Levent, Ortaköy. Dar sokağa uygun araç, işe özel teklif.",
    keywords:
      "beşiktaş hafriyat, beşiktaş hafriyat firmaları, beşiktaş moloz taşıma, etiler hafriyat, levent hafriyat, beşiktaş tadilat molozu",
    intro: [
      "Beşiktaş'ta Levent ve Etiler'in ofis ve rezidans projelerinden Ortaköy ve Bebek'in yamaçtaki konutlarına kadar moloz kaldırma ve kazı hizmeti veriyoruz. Tadilat molozu, bodrum kazısı ve hafriyat nakli ana kalemlerimiz.",
      "Boğaz hattındaki dar ve eğimli sokaklarda araç boyutu işin süresini doğrudan belirler. Küçük tonajlı araç, mini ekskavatör ve gerektiğinde el gücüyle yükleme kombinasyonuyla erişimi zor parsellerde de çalışıyoruz.",
    ],
    bolgeler: ["Levent", "Etiler", "Ortaköy", "Bebek", "Gayrettepe", "Balmumcu", "Ulus", "Sinanpaşa"],
    faq: [
      {
        q: "Beşiktaş'ta erişimi zor parsellerde çalışıyor musunuz?",
        a: "Evet. Dar ve eğimli sokaklarda küçük tonajlı araç ve mini ekskavatörle, gerekirse el gücüyle yükleme yaparak çalışıyoruz.",
      },
      {
        q: "Levent'teki ofis projelerinde bodrum kazısı yapıyor musunuz?",
        a: "Yapıyoruz. Levent ve Gayrettepe'deki ticari projelerde iksa ile koordineli, etaplı bodrum kazısı yürütüyoruz.",
      },
    ],
  },
  {
    slug: "zeytinburnu",
    ad: "Zeytinburnu",
    parent: "istanbul",
    path: "/hafriyat/istanbul/zeytinburnu",
    title: "Zeytinburnu Hafriyat Firması | Moloz Taşıma, Teklif",
    h1: "Zeytinburnu Hafriyat ve Moloz Taşıma",
    description:
      "Zeytinburnu'nda hafriyat ve moloz taşıma: dönüşüm projelerinde yıkım molozu, temel kazısı, hafriyat nakli. Lisanslı araç, işinize özel teklif.",
    keywords:
      "zeytinburnu hafriyat, zeytinburnu hafriyat firmaları, zeytinburnu moloz taşıma, kazlıçeşme hafriyat, zeytinburnu temel kazısı",
    intro: [
      "Zeytinburnu, Kazlıçeşme'deki büyük dönüşüm alanı ve ilçe genelindeki eski konut stokunun yenilenmesiyle sürekli yıkım ve kazı üretiyor. Yıkım molozu kaldırma, temel kazısı ve hafriyat nakli ilçedeki ana işlerimiz.",
      "Sahil yolu ve E-5 bağlantısı sevkiyatı kolaylaştırır; buna karşılık ilçenin iç mahallelerinde sokaklar dardır ve deri-tekstil atölyelerinin bulunduğu bölgelerde gündüz trafiği yoğundur. Sevkiyat saatlerini buna göre planlıyoruz.",
    ],
    bolgeler: ["Kazlıçeşme", "Merkezefendi", "Sümer", "Telsiz", "Veliefendi", "Yeşiltepe", "Beştelsiz", "Çırpıcı"],
    faq: [
      {
        q: "Zeytinburnu'nda yıkım molozu kaldırıyor musunuz?",
        a: "Evet. Yıkım sonrası moloz yükleme, ayrıştırma ve ruhsatlı sahaya nakil ile arsanın inşaata hazır teslimi hizmetimize dahildir.",
      },
      {
        q: "Atölye ve iş yeri boşaltma atığı alıyor musunuz?",
        a: "Alıyoruz. Atölye söküm ve boşaltma atıklarını türüne göre ayrıştırıp uygun tesise götürüyoruz.",
      },
    ],
  },
  {
    slug: "bayrampasa",
    ad: "Bayrampaşa",
    parent: "istanbul",
    path: "/hafriyat/istanbul/bayrampasa",
    title: "Bayrampaşa Hafriyat Firması | Moloz Taşıma, Teklif",
    h1: "Bayrampaşa Hafriyat ve Moloz Taşıma",
    description:
      "Bayrampaşa'da hafriyat ve moloz taşıma: depo ve iş hanı söküm atığı, temel kazısı, yıkım molozu. E-5 aksına yakın filo, işinize özel teklif.",
    keywords:
      "bayrampaşa hafriyat, bayrampaşa hafriyat firmaları, bayrampaşa moloz taşıma, bayrampaşa temel kazısı, bayrampaşa yıkım molozu",
    intro: [
      "Bayrampaşa; depo, iş hanı ve toptancı sitelerinin yoğun olduğu yapısıyla hem ticari söküm atığı hem konut dönüşümü molozu üretiyor. Temel kazısı, yıkım molozu kaldırma ve hafriyat nakli ilçede düzenli yürüttüğümüz işler.",
      "E-5 ve TEM bağlantılarına yakınlık, Avrupa yakası döküm sahalarına erişimi hızlandırır. Toptancı bölgelerinde gündüz yoğunluğu nedeniyle yüklemeyi sabah erken ya da akşam saatlerine planlıyoruz.",
    ],
    bolgeler: ["Yenidoğan", "Muratpaşa", "Terazidere", "Vatan", "Kartaltepe", "Altıntepsi", "Orta", "İsmetpaşa"],
    faq: [
      {
        q: "Depo ve iş hanı söküm atığı alıyor musunuz?",
        a: "Alıyoruz. Ticari alan söküm ve boşaltma atıklarını ayrıştırıp lisanslı tesise götürüyor, döküm fişini iletiyoruz.",
      },
      {
        q: "Bayrampaşa'da sabah erken yükleme mümkün mü?",
        a: "Mümkün. Toptancı bölgelerinde trafiği beklememek için sabah erken ya da akşam saatlerinde yükleme planlıyoruz.",
      },
    ],
  },
  {
    slug: "gaziosmanpasa",
    ad: "Gaziosmanpaşa",
    parent: "istanbul",
    path: "/hafriyat/istanbul/gaziosmanpasa",
    title: "Gaziosmanpaşa Hafriyat Firması | Moloz Taşıma, Teklif",
    h1: "Gaziosmanpaşa Hafriyat ve Moloz Taşıma",
    description:
      "Gaziosmanpaşa'da hafriyat: kentsel dönüşümde yıkım molozu, temel kazısı, hafriyat nakli. Dar sokaklara uygun araç, işinize özel net teklif.",
    keywords:
      "gaziosmanpaşa hafriyat, gaziosmanpaşa hafriyat firmaları, gaziosmanpaşa moloz taşıma, gop hafriyat, gaziosmanpaşa temel kazısı",
    intro: [
      "Gaziosmanpaşa, İstanbul'un en kapsamlı kentsel dönüşüm programlarından birinin yürüdüğü ilçe. Ada bazlı yıkımlar, yıkım molozu kaldırma ve ardından gelen temel kazıları ilçedeki iş hacminin çoğunu oluşturuyor.",
      "Dönüşüm adalarında birden fazla bina aynı anda yıkıldığı için moloz hacmi kısa sürede büyür; bu da çok araçlı, programlı sevkiyat gerektirir. Dar sokaklı mahallelerde küçük tonajlı araçla ana yola aktarma düzeni kuruyoruz.",
    ],
    bolgeler: ["Karayolları", "Karadeniz", "Sarıgöl", "Yıldıztabya", "Barbaros Hayrettin", "Merkez", "Pazariçi", "Bağlarbaşı"],
    faq: [
      {
        q: "Ada bazlı yıkımlarda çok araçlı çalışıyor musunuz?",
        a: "Evet. Aynı anda birden fazla binanın yıkıldığı adalarda günlük kamyon planı çıkarıp programlı sevkiyatla molozu biriktirmeden kaldırıyoruz.",
      },
      {
        q: "Gaziosmanpaşa'da döküm belgesi veriyor musunuz?",
        a: "Veriyoruz. Tüm taşımalar lisanslı araçlarla, ruhsatlı sahaya yapılır; döküm fişleri iş sahibine iletilir.",
      },
    ],
  },
  {
    slug: "esenler",
    ad: "Esenler",
    parent: "istanbul",
    path: "/hafriyat/istanbul/esenler",
    title: "Esenler Hafriyat Firması | Moloz Taşıma, Kazı, Teklif",
    h1: "Esenler Hafriyat ve Moloz Taşıma",
    description:
      "Esenler'de hafriyat ve moloz taşıma: dönüşüm projelerinde yıkım molozu, temel kazısı, hafriyat nakli. Lisanslı araç, işinize özel teklif.",
    keywords:
      "esenler hafriyat, esenler hafriyat firmaları, esenler moloz taşıma, atışalanı hafriyat, esenler temel kazısı, esenler yıkım molozu",
    intro: [
      "Esenler'de yenilenen konut stoku ve Atışalanı çevresindeki dönüşüm alanları sürekli yıkım ve kazı üretiyor. Yıkım molozu kaldırma, temel kazısı ve hafriyat nakli ilçedeki ana çalışma alanlarımız.",
      "Otogar ve TEM bağlantısı sayesinde Avrupa yakası döküm sahalarına erişim hızlıdır. Yoğun kent dokusunda park ve manevra sorunu yaşamamak için sevkiyatı mesai ve okul saatleri dışına planlıyoruz.",
    ],
    bolgeler: ["Atışalanı", "Havaalanı", "Menderes", "Oruçreis", "Turgutreis", "Nine Hatun", "Kemer", "Tuna"],
    faq: [
      {
        q: "Esenler'de küçük ölçekli moloz işi alıyor musunuz?",
        a: "Alıyoruz. Tek kamyonluk tadilat molozundan ada bazlı yıkım molozuna kadar her ölçekte iş kabul ediyoruz.",
      },
      {
        q: "Sevkiyat saatlerini biz belirleyebilir miyiz?",
        a: "Belirleyebilirsiniz. İş programınıza göre sabah erken, akşam ya da izin alındığında gece sevkiyatı planlıyoruz.",
      },
    ],
  },
  {
    slug: "bahcelievler",
    ad: "Bahçelievler",
    parent: "istanbul",
    path: "/hafriyat/istanbul/bahcelievler",
    title: "Bahçelievler Hafriyat Firması | Moloz Taşıma, Teklif",
    h1: "Bahçelievler Hafriyat ve Moloz Taşıma",
    description:
      "Bahçelievler'de hafriyat ve moloz taşıma: daire tadilat molozu, dönüşüm kazıları, hafriyat nakli. Dar sokaklara uygun araç, işe özel teklif.",
    keywords:
      "bahçelievler hafriyat, bahçelievler hafriyat firmaları, bahçelievler moloz taşıma, şirinevler hafriyat, bahçelievler temel kazısı",
    intro: [
      "Bahçelievler, yoğun apartman dokusu ve yenilenen konut stokuyla hem tadilat molozu hem dönüşüm kazısı üretiyor. Şirinevler ve Kocasinan hattındaki ticari yapılar da düzenli söküm atığı çıkarıyor.",
      "İlçede sokaklar dar ve park yoğunluğu yüksek olduğu için büyük araçla yükleme çoğu adreste mümkün olmaz. Küçük tonajlı araç ve çuval bazlı toplama seçenekleriyle apartman içi işlere de giriyoruz.",
    ],
    bolgeler: ["Şirinevler", "Kocasinan", "Soğanlı", "Zafer", "Siyavuşpaşa", "Çobançeşme", "Yenibosna Merkez", "Fevziçakmak"],
    faq: [
      {
        q: "Apartman içinden moloz taşıyor musunuz?",
        a: "Taşıyoruz. Kat içi toplama ve çuvallama dahil çalışabiliyoruz; talebinizde kat ve asansör bilgisini belirtmeniz yeterli.",
      },
      {
        q: "Bahçelievler'de aynı gün servis var mı?",
        a: "Uygun araç varsa aynı gün, yoğun dönemlerde ertesi gün sabah kaldırıyoruz.",
      },
    ],
  },
  {
    slug: "sile",
    ad: "Şile",
    parent: "istanbul",
    path: "/hafriyat/istanbul/sile",
    title: "Şile Hafriyat Firması | Kazı, Moloz Taşıma, Teklif",
    h1: "Şile Hafriyat Firması — Temel Kazısı ve Moloz Taşıma",
    description:
      "Şile'de hafriyat firması: villa ve yazlık projelerinde temel kazısı, moloz taşıma, dolgu. Kömürcüoda tesisine yakınlık avantajı, işe özel teklif.",
    keywords:
      "şile hafriyat, şile hafriyat firmaları, şile moloz taşıma, ağva hafriyat, şile hafriyat döküm sahası, şile temel kazısı",
    intro: [
      "Şile'de villa, yazlık ve site projelerinin yoğunlaştığı sahil hattı ile Ağva çevresinde temel kazısı, hafriyat nakli, moloz kaldırma ve dolgu hizmeti veriyoruz. Sezon öncesi biten inşaat takvimlerine uyum sağlıyoruz.",
      "İlçenin belirgin avantajı, İstanbul'un ana inert atık ve hafriyat tesislerinden Kömürcüoda'nın Şile sınırlarında olması. Sahaya mesafe kısa olduğu için döküm sefer süresi ve buna bağlı maliyet düşük kalır.",
    ],
    bolgeler: ["Merkez", "Ağva", "Çayırbaşı", "Kumbaba", "Balibey", "Doğancılı", "Ahmetli", "Karakiraz"],
    faq: [
      {
        q: "Şile'de villa temel kazısı yapıyor musunuz?",
        a: "Evet. Sahil hattı ve Ağva çevresindeki villa ve site projelerinde temel kazısı, hafriyat nakli ve dolgu hizmetini tek pakette veriyoruz.",
      },
      {
        q: "Şile'de hafriyat maliyeti neden avantajlı?",
        a: "Kömürcüoda tesisi ilçe sınırlarında; döküm mesafesi kısa olduğu için sefer süresi ve m³ başına maliyet düşer.",
      },
    ],
  },
];

export const HAFRIYAT_LOKASYONLAR: HafriyatLokasyon[] = [
  ...HAFRIYAT_ILLER,
  ...HAFRIYAT_ILCELER,
];

export function getHafriyatLokasyon(slug: string, parent?: string): HafriyatLokasyon | undefined {
  return HAFRIYAT_LOKASYONLAR.find((l) => l.slug === slug && l.parent === parent);
}

/** "İstanbul'da", "Pendik'te", "Kocaeli'de" gibi bulunma hali üretir. */
export function hafriyatLokatif(lokasyon: HafriyatLokasyon): string {
  if (lokasyon.lokatif) return lokasyon.lokatif;
  const ad = lokasyon.ad;
  const kucuk = ad.toLocaleLowerCase("tr-TR");
  const unluler = "aeıioöuü";
  const sertUnsuzler = "fstkçşhp";
  const sonHarf = kucuk[kucuk.length - 1];
  let sonUnlu = "a";
  for (let i = kucuk.length - 1; i >= 0; i--) {
    if (unluler.includes(kucuk[i])) {
      sonUnlu = kucuk[i];
      break;
    }
  }
  const kalin = "aıou".includes(sonUnlu);
  const unsuz = sertUnsuzler.includes(sonHarf) ? "t" : "d";
  return `${ad}'${unsuz}${kalin ? "a" : "e"}`;
}
