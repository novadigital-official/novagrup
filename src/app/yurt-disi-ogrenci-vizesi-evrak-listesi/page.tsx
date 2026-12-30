import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/yurt-disi-ogrenci-vizesi-evrak-listesi";
const PARENT_URL = "https://www.novaorganizasyon7.com.tr/ogrenci-vizesi-danismanligi";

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
    siteName: "NOVA GLOBAL",
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/images/nova-advisory-office.jpg",
        width: 1200,
        height: 675,
        alt: "Yurt Dışı Öğrenci Vizesi Evrak Listesi | NOVA Global",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yurt Dışı Öğrenci Vizesi Evrak Listesi | NOVA Global",
    description:
      "Yurt dışı üniversite ve dil okulu öğrenci vizesi için güncel evrak listesi, finansal kanıtlar ve niyet mektubu rehberi.",
    images: ["/images/nova-advisory-office.jpg"],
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
    q: "Üniversite ve dil okulu vizesi belgeleri arasındaki temel fark nedir?",
    a: "Üniversite başvurularında diploma, transkript, dil skoru ve bloke hesap öne çıkarken; dil okulu başvurularında kayıt/ödeme belgesi, sponsorun düzenli gelir kanıtı ve eğitim sonrası kariyer/dönüş planının tutarlılığı belirleyicidir.",
  },
  {
    q: "Vize harcı kime ödenir ve değerlendirme yetkisi kime aittir?",
    a: "Tüm konsolosluk vize harçları ve yetkili başvuru merkezi ücretleri doğrudan ilgili resmi kanallara başvuru sahibi tarafından ödenir. Değerlendirme ve onay yetkisi yalnızca ilgili ülkenin büyükelçilik ve konsolosluklarına aittir.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Yurt Dışı Öğrenci Vizesi Evrak Listesi | NOVA Global",
      inLanguage: "tr-TR",
      dateModified: "2026-12-31",
    },
    {
      "@type": "Service",
      name: "Yurt Dışı Öğrenci Vizesi Evrak Kontrolü ve Dosya Danışmanlığı",
      url: PAGE_URL,
      description:
        "Üniversite ve dil okulu öğrenci vizesi başvuruları için eksiksiz evrak listesi, finansal belge düzeni ve randevu hazırlık danışmanlığı.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Türkiye"],
      serviceType: "Öğrenci Vizesi Dosya Danışmanlığı",
      inLanguage: "tr-TR",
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
        { "@type": "ListItem", position: 2, name: "Öğrenci Vizesi Danışmanlığı", item: PARENT_URL },
        { "@type": "ListItem", position: 3, name: "Öğrenci Vizesi Evrak Listesi", item: PAGE_URL },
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
      parentBreadcrumb={{ label: "Öğrenci Vizesi Danışmanlığı", href: "/ogrenci-vizesi-danismanligi" }}
      h1="Yurt Dışı Üniversite ve Dil Okulu Öğrenci Vizesi Evrak Listesi"
      lead="Kabul mektubunuz geldikten sonra vize dosyanızı eksik veya çelişkili evrak riskine bırakmayın. Akademik belgeler, sponsorluk/bloke hesap, niyet mektubu ve konsolosluk randevu dosyanızı adım adım düzenliyoruz."
      whatsappText="Merhaba, yurt dışı öğrenci vizesi evrak listesi ve dosya hazırlık danışmanlığı hakkında bilgi almak istiyorum."
      scopeTitle="Öğrenci vizesi dosyasının 4 temel sütunu"
      scopeSubtitle="Ülkelere göre detaylar değişse de konsolosluk değerlendirmesinde dosyanın gücünü belirleyen 4 ana başlık şunlardır:"
      scopeItems={[
        {
          title: "Kabul ve Akademik Evraklar",
          desc: "Resmi okul kabul mektubu, diploma, güncel transkript, dil yeterlilik belgesi ve yeminli tercümeler.",
        },
        {
          title: "Finansal Sponsorluk",
          desc: "Bloke hesap, burs yazısı veya sponsorun gelir/SGK/vergi levhası ve banka hesap dökümlerinin tutarlı sunumu.",
        },
        {
          title: "Niyet Mektubu ve CV",
          desc: "Eğitim seçiminizi ve kariyer planınızı belgelerle destekleyen, sade ve tutarlı niyet mektubu düzeni.",
        },
        {
          title: "Sigorta ve Konaklama",
          desc: "Hedef ülkenin teminat şartlarına uygun öğrenci sağlık sigortası ve yurt/konaklama onay yazıları.",
        },
      ]}
      extraSectionTitle="Yurt Dışı Öğrenci Vizesi Güncel Evrak Kontrol Tablosu (2026)"
      extraSectionSubtitle="Üniversite (lisans / yüksek lisans) ve dil okulu başvurularında konsoloslukların istediği temel belge setleri:"
      extraBlocks={[
        {
          heading: "Üniversite Evrakları",
          items: [
            "Resmi kabul mektubu (Letter of Acceptance)",
            "Diploma, güncel transkript ve yeminli tercümeler",
            "Gerekli ülkelerde apostil ve dil skoru belgesi",
          ],
        },
        {
          heading: "Dil Okulu Evrakları",
          items: [
            "Dil okulu resmi kayıt ve ödeme onay yazısı",
            "Mevcut öğrencilik veya SGK/işyeri izin belgeleri",
            "Eğitim amacı ve dönüş planı içeren niyet mektubu",
          ],
        },
        {
          heading: "Finans ve Sponsor",
          items: [
            "Bloke hesap onayı veya resmi burs yazısı",
            "Sponsorun son 3–6 aylık kaşeli banka dökümü",
            "Sponsor gelir, vergi levhası veya maaş bordroları",
          ],
        },
        {
          heading: "Kimlik ve Randevu",
          items: [
            "Geçerli pasaport, biyometrik fotoğraf, vize formu",
            "Kapsamlı öğrenci/seyahat sağlık sigortası",
            "Yurt veya konaklama rezervasyon onay belgesi",
          ],
        },
      ]}
      processTitle="Başvuru dosyanızı nasıl hazırlıyoruz?"
      processSteps={[
        {
          title: "Ülke ve Program Analizi",
          desc: "Gideceğiniz ülke, eğitim türü ve randevu takvimine göre size özel liste çıkarılır.",
        },
        {
          title: "Belge ve Finans Kontrolü",
          desc: "Banka hareketleri, sponsorluk belgeleri ve tercüme/apostil gereklilikleri kontrol edilir.",
        },
        {
          title: "Form ve Niyet Mektubu",
          desc: "Başvuru formu ve niyet mektubunun tüm ek belgelerle çelişkisiz olması sağlanır.",
        },
        {
          title: "Randevu Dosyası Teslimi",
          desc: "Konsolosluk veya yetkili başvuru merkezi randevusu öncesi son klasör kontrolü yapılır.",
        },
      ]}
      faqs={faqs}
      legalNote="NOVA Global yalnızca öğrenci vizesi dosya hazırlık ve evrak kontrol danışmanlığı sunar. Vize değerlendirme ve onay yetkisi yalnızca ilgili ülkenin büyükelçilik ve konsolosluklarına aittir; onay garantisi sunulmaz."
      relatedLinks={[
        { label: "Öğrenci Vizesi Danışmanlığı", href: "/ogrenci-vizesi-danismanligi" },
        { label: "Antalya İkamet İzni Danışmanlığı", href: "/antalya-ikamet-izni-danismanligi" },
        { label: "Çalışma İzni 5 Türk Şartı ve Kriterleri", href: "/calisma-izni-5-turk-sarti-kriterleri" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
