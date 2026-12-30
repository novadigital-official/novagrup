import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/yurt-disi-ogrenci-vizesi-evrak-listesi";

export const metadata: Metadata = {
  title: "Yurt Dışı Öğrenci Vizesi Evrak Listesi | NOVA Global",
  description:
    "Yurt dışı üniversite ve dil okulu öğrenci vizesi için gerekli evrak listesi: kabul mektubu, sponsor banka dökümü, niyet mektubu ve randevu dosya hazırlığı.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Yurt Dışı Öğrenci Vizesi Evrak Listesi | NOVA Global",
    description:
      "Lisans, yüksek lisans ve dil okulu öğrenci vizesi başvurularında güncel evrak listesi ve eksiksiz dosya hazırlık danışmanlığı.",
    url: PAGE_URL,
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/images/nova-office-advisory.jpg",
        width: 1200,
        height: 675,
        alt: "Yurt Dışı Öğrenci Vizesi Evrak Listesi | NOVA Global",
      },
    ],
  },
};

const faqs = [
  {
    q: "Öğrenci vizesi başvurusu için finansal belgelerde nelere dikkat edilir?",
    a: "Başvurulan ülkenin belirlediği yıllık yaşam ve okul giderlerini karşılayan bloke hesap, burs belgesi veya sponsora ait son 3–6 aylık kaşeli/imzalı banka hareketleri ile gelir kaynaklarının tutarlı olması gerekir.",
  },
  {
    q: "Niyet mektubu (Statement of Purpose) öğrenci vizesinde neden kritiktir?",
    a: "Konsolosluk yetkilileri seçtiğiniz bölüm veya dil okulunun mevcut eğitim ve kariyer geçmişinizle mantıklı bağ kurmasını bekler. Kopyala-yapıştır yerine size özel, net ve belgelerle uyumlu bir niyet mektubu hazırlanmalıdır.",
  },
  {
    q: "Vize harcı ve randevu merkezi ücretleri kime ödenir?",
    a: "Tüm konsolosluk vize harçları ve yetkili başvuru merkezi ücretleri doğrudan ilgili resmi kanallara başvuru sahibi tarafından ödenir. Danışmanlık ücretimiz ayrı olarak sözleşme ve fatura kapsamında alınır.",
  },
  {
    q: "Öğrenci vizesinde onay garantisi veriyor musunuz?",
    a: "Hayır. Vize değerlendirme ve onay yetkisi münhasıran ilgili ülkenin büyükelçilik ve konsolosluklarına aittir. Biz dosyanızın eksiksiz, tutarlı ve randevuya hazır olmasını destekliyoruz.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Yurt Dışı Öğrenci Vizesi Evrak Kontrolü ve Dosya Danışmanlığı",
      description:
        "Üniversite ve dil okulu öğrenci vizesi başvuruları için eksiksiz evrak listesi, finansal belge düzeni ve randevu hazırlık danışmanlığı.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Türkiye"],
      serviceType: "Öğrenci Vizesi Dosya Danışmanlığı",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: "https://www.novaorganizasyon7.com.tr" },
        { "@type": "ListItem", position: 2, name: "Öğrenci Vizesi Evrak Listesi", item: PAGE_URL },
      ],
    },
  ],
};

export default function OgrenciVizesiEvrakListesiPage() {
  return (
    <AdvisoryLandingPage
      lang="tr"
      wizardTopic="ogrenci"
      breadcrumbLabel="Öğrenci Vizesi Evrak Listesi"
      eyebrow="YURT DIŞI EĞİTİM · VİZE DOSYASI"
      h1="Yurt Dışı Üniversite ve Dil Okulu Öğrenci Vizesi Evrak Listesi"
      lead="Kabul mektubunuz geldikten sonra vize dosyanızı eksik veya çelişkili evrak riskine bırakmayın. Akademik belgeler, sponsorluk/bloke hesap, niyet mektubu ve konsolosluk randevu dosyanızı adım adım düzenliyoruz."
      whatsappText="Merhaba, yurt dışı öğrenci vizesi evrak listesi ve dosya hazırlık danışmanlığı hakkında bilgi almak istiyorum."
      scopeTitle="Öğrenci vizesi dosyasının 4 temel sütunu"
      scopeSubtitle="Ülkelere göre detaylar değişse de konsolosluk değerlendirmesinde dosyanın gücünü belirleyen 4 ana başlık şunlardır:"
      scopeItems={[
        {
          title: "Kabul & Akademik Evraklar",
          desc: "Resmi okul kabul mektubu, diploma, güncel transkript, dil yeterlilik belgesi ve yeminli tercümeler.",
        },
        {
          title: "Finansal Sponsorluk",
          desc: "Bloke hesap, burs yazısı veya sponsorun gelir/SGK/vergi levhası ve banka hesap dökümlerinin tutarlı sunumu.",
        },
        {
          title: "Niyet Mektubu & CV",
          desc: "Eğitim seçiminizi ve kariyer planınızı belgelerle destekleyen, sade ve inandırıcı niyet mektubu düzeni.",
        },
        {
          title: "Sigorta & Konaklama",
          desc: "Hedef ülkenin teminat şartlarına uygun öğrenci sağlık sigortası ve yurt/konaklama onay yazıları.",
        },
      ]}
      processTitle="Başvuru dosyanızı nasıl hazırlıyoruz?"
      processSteps={[
        {
          title: "Ülke & Program Analizi",
          desc: "Gideceğiniz ülke, eğitim türü ve randevu takvimine göre size özel liste çıkarılır.",
        },
        {
          title: "Belge & Finans Kontrolü",
          desc: "Banka hareketleri, sponsorluk belgeleri ve tercüme/apostil gereklilikleri kontrol edilir.",
        },
        {
          title: "Form & Niyet Mektubu",
          desc: "Başvuru formu ve niyet mektubunun tüm ek belgelerle çelişkisiz olması sağlanır.",
        },
        {
          title: "Randevu Dosyası Teslimi",
          desc: "Konsolosluk veya yetkili başvuru merkezi randevusu öncesi son klasör kontrolü yapılır.",
        },
      ]}
      faqs={faqs}
      legalNote="NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ yalnızca öğrenci vizesi dosya hazırlık ve evrak kontrol danışmanlığı sunar. Vize onay veya ret yetkisi yalnızca ilgili ülkenin büyükelçilik ve konsolosluklarına aittir; hiçbir başvuru için onay garantisi verilmez ve konsolosluk harçları başvuru sahibince doğrudan resmi kanallara ödenir."
      relatedLinks={[
        { label: "Öğrenci Vizesi Danışmanlığı", href: "/ogrenci-vizesi-danismanligi" },
        { label: "Antalya İkamet İzni Danışmanlığı", href: "/antalya-ikamet-izni-danismanligi" },
        { label: "Çalışma İzni 5 Türk Şartı & Kriterleri", href: "/calisma-izni-5-turk-sarti-kriterleri" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
