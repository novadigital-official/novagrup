import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/calisma-izni-5-turk-sarti-kriterleri";
const PARENT_URL = "https://www.novaorganizasyon7.com.tr/calisma-izni-dosya-danismanligi";

export const metadata: Metadata = {
  title: "Çalışma İzni 5 Türk Şartı ve 6735 Kriterleri | NOVA Global",
  description:
    "Yabancı çalışma izni 5 Türk vatandaşı istihdam şartı, 500.000 TL ödenmiş sermaye, 8 milyon TL ciro ve şirket ortağı istisnaları hakkında 6735 dosya rehberi.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Çalışma İzni 5 Türk Şartı ve 6735 Kriterleri | NOVA Global",
    description:
      "6735 sayılı Kanun işveren çalışma izni değerlendirme kriterleri, 5 Türk çalışan şartı, sermaye/ciro sınırları ve dosya hazırlığı.",
    url: PAGE_URL,
    siteName: "NOVA GLOBAL",
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/images/nova-grants-meeting.jpg",
        width: 1200,
        height: 675,
        alt: "Çalışma İzni 5 Türk Şartı ve 6735 Kriterleri | NOVA Global",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Çalışma İzni 5 Türk Şartı ve 6735 Kriterleri | NOVA Global",
    description:
      "5 Türk çalışan şartı, 500.000 TL sermaye, 8M TL ciro ve şirket ortağı muafiyetleri hakkında 6735 rehberi.",
    images: ["/images/nova-grants-meeting.jpg"],
  },
};

const faqs = [
  {
    q: "Her yabancı çalışan için 5 Türk vatandaşı çalıştırmak zorunlu mudur?",
    a: "Genel kural olarak bilanço esasına tabi işyerlerinde çalışma izni talep edilen her bir yabancı için en az 5 Türk vatandaşı istihdamı aranır. Ancak son yıl net satışı 50.000.000 TL ve üzeri olan işyerlerinde ilk 5 yabancı için bu kriter uygulanmaz; ayrıca şirket ortakları ve sektörel istisnalar Bakanlık kriterlerine göre değerlendirilir.",
  },
  {
    q: "Şirketimin ödenmiş sermayesi 500.000 TL altındaysa başvuru yapabilir miyim?",
    a: "En az 1 yılını doldurmuş ve yılsonu bilançosu bulunan şirketlerde ödenmiş sermaye 500.000 TL altında olsa dahi son yıl net satışların en az 8.000.000 TL veya ihracatın en az 150.000 ABD Doları olması halinde mali yeterlilik kriteri karşılanmış sayılır. Yeni kurulan şirketlerde ise en az 500.000 TL ödenmiş sermaye aranır.",
  },
  {
    q: "Yabancı şirket ortağı kendi şirketinde ilk 6 ay 5 Türk şartına tabi midir?",
    a: "Sermaye payı en az %20 ve en az 500.000 TL olan yabancı şirket ortağının yeni kurulan şirketindeki ilk çalışma izninde ilk 6 ay 5 Türk vatandaşı istihdam şartı aranmaz; bu şart 7. aydan itibaren uygulanır. Sermaye payı 100.000 ABD Doları ve üzeri olan ortaklarda istihdam ve mali kriter muafiyeti bulunur.",
  },
  {
    q: "Başvuru süreci nasıl işler ve kimler yararlanabilir?",
    a: "Hizmetimiz kendi mevcut yabancı çalışanı veya şirket ortağı için e-İzin başvurusu yapacak işletmelere yönelik kriter analizi ve dosya hazırlık danışmanlığıdır. Resmi başvurular işveren veya yetkilisi tarafından e-İzin portalından yapılır; nihai onay yetkisi Çalışma ve Sosyal Güvenlik Bakanlığı'na aittir.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Çalışma İzni 5 Türk Şartı ve 6735 Kriterleri | NOVA Global",
      inLanguage: "tr-TR",
      dateModified: "2026-12-31",
    },
    {
      "@type": "Service",
      name: "6735 Çalışma İzni Kriter Kontrolü ve Dosya Danışmanlığı",
      url: PAGE_URL,
      description:
        "İşverenler ve yabancı şirket ortakları için 5 Türk çalışan şartı, 500.000 TL sermaye/ciro kriteri ön analizi ve e-İzin dosya hazırlık danışmanlığı.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Türkiye"],
      serviceType: "Çalışma İzni Dosya Hazırlık Danışmanlığı",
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
        { "@type": "ListItem", position: 2, name: "Çalışma İzni Dosya Danışmanlığı", item: PARENT_URL },
        { "@type": "ListItem", position: 3, name: "Çalışma İzni 5 Türk Şartı ve Kriterleri", item: PAGE_URL },
      ],
    },
  ],
};

export default function CalismaIzniKriterleriPage() {
  return (
    <AdvisoryLandingPage
      lang="tr"
      wizardTopic="calisma"
      breadcrumbLabel="5 Türk Şartı ve 6735 Kriterleri"
      parentBreadcrumb={{ label: "Çalışma İzni Danışmanlığı", href: "/calisma-izni-dosya-danismanligi" }}
      h1="Yabancı Çalışma İzni 5 Türk Şartı ve 6735 Değerlendirme Kriterleri"
      lead="İşletmenizin mevcut yabancı çalışanı veya yabancı şirket ortağı için e-İzin başvurusu yapmadan önce 5 Türk çalışan kotası, 500.000 TL ödenmiş sermaye ve ciro/ihracat muafiyetlerini başvuru öncesi netleştirin."
      whatsappText="Merhaba, şirketimiz için 6735 çalışma izni kriter kontrolü (5 Türk şartı / sermaye) ve dosya danışmanlığı hakkında bilgi almak istiyorum."
      scopeTitle="Başvuru öncesi incelediğimiz temel 6735 kriterleri"
      scopeSubtitle="Eksik mali veya SGK kriteriyle yapılan başvurular reddedilir; ön analiz ile tüm şartları baştan kontrol ediyoruz."
      scopeItems={[
        {
          title: "5 Türk Vatandaşı Kriteri",
          desc: "SGK hizmet listesi üzerinden her yabancı çalışan için 5 Türk istihdamı ve 50 milyon TL net satış muafiyeti incelemesi.",
        },
        {
          title: "Mali Yeterlilik Kontrolü",
          desc: "500.000 TL ödenmiş sermaye, 8.000.000 TL net satış veya 150.000 USD ihracat belgelerinin SMMM tablolarıyla uyumu.",
        },
        {
          title: "Yabancı Şirket Ortağı",
          desc: "En az %20 hisse ve 500.000 TL sermaye payı ile ilk 6 ay istihdam muafiyeti ve 7. ay planlaması.",
        },
        {
          title: "e-İzin Dosya Düzeni",
          desc: "İş sözleşmesi, ücret katsayısı, faaliyet belgesi, diploma tercümesi ve e-imza başvuru akışı rehberliği.",
        },
      ]}
      extraSectionTitle="Özet 6735 mali ve istihdam kriterleri tablosu (2026)"
      extraSectionSubtitle="Çalışma ve Sosyal Güvenlik Bakanlığı değerlendirme kriterleri sektöre ve cari yıl düzenlemelerine göre güncellenebilir; kesin başvuru öncesi güncel mevzuat kontrolü yapılır."
      extraBlocks={[
        {
          heading: "İstihdam Şartı",
          items: [
            "1 yabancı için en az 5 Türk çalışan",
            "50M TL+ net satışta ilk 5 yabancı muaf",
            "SGK prim ve kayıt düzeni kontrolü",
          ],
        },
        {
          heading: "Yeni Şirketler",
          items: [
            "En az 500.000 TL ödenmiş sermaye",
            "SMMM sermaye tespit raporu",
            "Ticaret Sicil Gazetesi ve faaliyet belgesi",
          ],
        },
        {
          heading: "1+ Yıllık Şirketler",
          items: [
            "500.000 TL ödenmiş sermaye VEYA",
            "8.000.000 TL net satış VEYA",
            "150.000 USD yıllık ihracat",
          ],
        },
        {
          heading: "Şirket Ortakları",
          items: [
            "En az %20 hisse + 500.000 TL pay",
            "İlk 6 ay 5 Türk şartı aranmaz (7. ay başlar)",
            "100.000 USD+ payda kriter muafiyeti",
          ],
        },
      ]}
      processTitle="İşveren dosya hazırlık süreci"
      processSteps={[
        {
          title: "Mali ve SGK Ön Analizi",
          desc: "Şirketinizin sermaye, ciro, ihracat ve SGK çalışan sayısı incelenir.",
        },
        {
          title: "Evrak ve Sözleşme Kontrolü",
          desc: "İş sözleşmesi, görev unvanı, ücret düzeyi ve tercüme belgeleri kontrol edilir.",
        },
        {
          title: "e-İzin Hazırlığı",
          desc: "Resmi portal yüklemesi için tüm PDF evraklar eksiksiz hazırlanır.",
        },
        {
          title: "Süreç ve Uzatma Takibi",
          desc: "Resmi harç ve 60 günlük uzatma penceresi açılmadan önceki hazırlık takvimi planlanır.",
        },
      ]}
      faqs={faqs}
      legalNote="NOVA Global yalnızca mevcut çalışanı veya şirket ortağı için başvuru yapacak işletmelere 6735 dosya hazırlık danışmanlığı sunar; 4904 sayılı Kanun kapsamında Özel İstihdam Bürosu değildir ve işçi aracılığı yapmaz. Nihai değerlendirme ve onay yetkisi yalnızca Çalışma ve Sosyal Güvenlik Bakanlığı'na aittir; onay garantisi ve 1136 sayılı Kanun kapsamında hukuki temsil sunulmaz."
      relatedLinks={[
        { label: "Çalışma İzni Dosya Danışmanlığı", href: "/calisma-izni-dosya-danismanligi" },
        { label: "Antalya İkamet İzni Danışmanlığı", href: "/antalya-ikamet-izni-danismanligi" },
        { label: "Yurt Dışı Öğrenci Vizesi Danışmanlığı", href: "/ogrenci-vizesi-danismanligi" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
