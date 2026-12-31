import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/calisma-izni-dosya-danismanligi";

export const metadata: Metadata = {
  title: "Antalya Yabancı Çalışma İzni Danışmanlığı (6735) | NOVA Global",
  description:
    "Antalya ve Türkiye genelinde işverenlerin mevcut çalışanları ve şirket ortakları için 6735 çalışma izni, 5 Türk şartı analizi ve e-İzin dosya danışmanlığı.",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      tr: PAGE_URL,
      en: "https://www.novaorganizasyon7.com.tr/en/turkey-work-permit-6735",
      ru: "https://www.novaorganizasyon7.com.tr/ru/razreshenie-na-rabotu-turtsiya",
      "x-default": PAGE_URL,
    },
  },
  openGraph: {
    title: "Antalya Yabancı Çalışma İzni Danışmanlığı (6735) | NOVA Global",
    description:
      "6735 sayılı Kanun kapsamında 5 Türk çalışan ve mali kriter kontrolü, e-İzin dosya hazırlığı ve çalışma izni uzatma danışmanlığı.",
    url: PAGE_URL,
    siteName: "NOVA Global",
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/images/og-work-permit.jpg",
        width: 1200,
        height: 630,
        alt: "Antalya Yabancı Çalışma İzni Dosya Danışmanlığı | NOVA Global",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Antalya Yabancı Çalışma İzni Danışmanlığı (6735) | NOVA Global",
    description:
      "İşverenler ve şirket ortakları için 6735 çalışma izni kriter kontrolü ve e-İzin dosya hazırlık danışmanlığı.",
    images: ["/images/og-work-permit.jpg"],
  },
};

const faqs = [
  {
    q: "6735 sayılı Kanun'da işveren çalışma izni için temel şartlar nelerdir?",
    a: "Genel kural olarak her yabancı çalışan için işyerinde en az 5 Türk vatandaşının istihdam edilmesi gerekir (son yıl net satışı 50.000.000 TL ve üzeri olan işyerlerinde ilk 5 yabancı için muafiyet uygulanır). Mali kriter olarak en az 500.000 TL ödenmiş sermaye veya faal şirketlerde 8.000.000 TL net satış ya da 150.000 USD ihracat aranır.",
  },
  {
    q: "Yabancı şirket ortağı kendi şirketinde çalışma iznine nasıl başvurur?",
    a: "Sermaye payı en az %20 ve 500.000 TL olan yabancı şirket ortağının ilk çalışma izninde ilk 6 ay 5 Türk vatandaşı istihdam şartı aranmaz; bu şart 7. aydan itibaren uygulanır. Sermaye payı 100.000 USD ve üzeri olan ortaklarda istihdam ve mali kriter muafiyeti bulunur.",
  },
  {
    q: "Çalışma izni uzatma başvurusu için hazırlığa ne zaman başlanmalıdır?",
    a: "Yasal uzatma başvurusu mevcut çalışma izninin bitişinden önceki 60 gün içinde yapılmalıdır. SGK prim, bilanço ve sözleşme kontrollerinin 60 günlük uzatma penceresi açılmadan önce başlatılması aksaklık riskini azaltır.",
  },
  {
    q: "Başvuruyu kim yapar ve değerlendirme yetkisi kime aittir?",
    a: "Resmi başvurular e-İzin sistemi üzerinden doğrudan işveren veya yasal temsilcisi tarafından e-imza ile yapılır; değerlendirme ve onay yetkisi yalnızca T.C. Çalışma ve Sosyal Güvenlik Bakanlığı'na aittir. NOVA Global yalnızca mevcut çalışanlar ve şirket ortakları için dosya hazırlık danışmanlığı sunar.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Antalya Yabancı Çalışma İzni Danışmanlığı (6735) | NOVA Global",
      inLanguage: "tr-TR",
      dateModified: "2026-12-31",
    },
    {
      "@type": "Service",
      name: "Antalya Yabancı Çalışma İzni Dosya Danışmanlığı (6735)",
      url: PAGE_URL,
      description:
        "İşverenlerin kendi çalışanları ve yabancı şirket ortakları için 6735 sayılı Kanun kapsamında 5 Türk çalışan ve mali kriter kontrolü, e-İzin dosya hazırlığı ve SGK/KOSGEB teşvik rehberliği.",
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
        { "@type": "ListItem", position: 2, name: "Çalışma İzni Dosya Danışmanlığı", item: PAGE_URL },
      ],
    },
  ],
};

export default function CalismaIzniPage() {
  return (
    <AdvisoryLandingPage
      lang="tr"
      wizardTopic="calisma"
      breadcrumbLabel="Çalışma İzni Dosya Danışmanlığı"
      h1="Antalya Yabancı Çalışma İzni Dosya Danışmanlığı (6735)"
      lead="Kendi bünyesinde istihdam edeceği yabancı personel veya yabancı şirket ortağı için e-İzin başvurusu yapacak işletmelere 5 Türk çalışan ve mali kriter kontrolü, eksiksiz evrak hazırlığı ve uzatma takvimi danışmanlığı sunuyoruz."
      whatsappText="Merhaba, işveren olarak mevcut çalışanımız veya şirket ortağımız için çalışma izni dosya danışmanlığı hakkında bilgi almak istiyorum."
      scopeTitle="Dosya danışmanlığı neleri kapsar?"
      scopeSubtitle="İşverenlerin kendi e-İzin başvurularını eksiksiz ve mevzuata uygun hazırlayabilmeleri için evrak ve süreç rehberliği sağlıyoruz."
      scopeItems={[
        {
          title: "6735 Ön Uygunluk Analizi",
          desc: "5 Türk çalışan oranı, 500.000 TL ödenmiş sermaye, 8M TL net satış veya 150K USD ihracat kriterlerinin başvuru öncesi kontrolü.",
        },
        {
          title: "Yurt İçi ve Yurt Dışı Dosya",
          desc: "En az 6 aylık geçerli ikameti olan veya konsolosluk referans numarasıyla yapılacak başvuruların belge listesi ve dosya düzeni.",
        },
        {
          title: "Uzatma ve Şirket Ortağı",
          desc: "60 günlük uzatma penceresi, SGK borç/prim kontrolü ve %20 pay / 500.000 TL yabancı şirket ortağı dosya hazırlığı.",
        },
        {
          title: "SGK ve KOSGEB Teşvik Rehberliği",
          desc: "İşletmelerin çalışma izni dosyalarına ek olarak yararlanabileceği SGK prim teşviki ve KOSGEB destek dosya yönlendirmesi.",
        },
      ]}
      extraSectionTitle="6735 Çalışma İzni Temel İşveren Kriterleri (Özet)"
      extraSectionSubtitle="Başvuru öncesinde şirketinizin ve pozisyonun karşılaması gereken güncel Bakanlık kriterleri:"
      extraBlocks={[
        {
          heading: "İstihdam Kotası",
          items: [
            "1 yabancı çalışan için en az 5 Türk vatandaşı",
            "50M TL+ net satışta ilk 5 yabancı muaf",
            "Güncel SGK hizmet listesi doğrulaması",
          ],
        },
        {
          heading: "Mali Yeterlilik",
          items: [
            "En az 500.000 TL ödenmiş sermaye (yeni şirket zorunlu)",
            "Veya faal şirketlerde 8.000.000 TL net satış",
            "Veya son yıl 150.000 USD ihracat tutarı",
          ],
        },
        {
          heading: "Şirket Ortakları",
          items: [
            "En az %20 hisse ve 500.000 TL sermaye payı",
            "İlk 6 ay 5 Türk şartı muafiyeti (7. ay başlar)",
            "100.000 USD+ payda kriter muafiyeti",
          ],
        },
        {
          heading: "e-İzin Evrakları",
          items: [
            "İş sözleşmesi, TTSG, faaliyet belgesi, vergi levhası",
            "SMMM onaylı bilanço ve gelir tablosu",
            "Pasaport, diploma tercümesi ve işveren e-İmzası",
          ],
        },
      ]}
      processTitle="Süreç nasıl ilerler?"
      processSteps={[
        {
          title: "Kriter Kontrolü",
          desc: "İşletmenin 6735 sayılı Kanun kapsamındaki istihdam ve mali şartları başvuru öncesi incelenir.",
        },
        {
          title: "Belge Listesi",
          desc: "İşveren ve başvuru sahibinin hazırlayacağı resmi evrakların tam listesi çıkarılır.",
        },
        {
          title: "Dosya Düzeni",
          desc: "Sözleşme, ücret katsayısı, tercüme ve bilanço evraklarının bilgi tutarlılığı kontrol edilir.",
        },
        {
          title: "Başvuru Rehberliği",
          desc: "İşverenin resmi e-İzin portalı üzerinden yapacağı başvuru, harç ve takip adımları planlanır.",
        },
      ]}
      faqs={faqs}
      legalNote="NOVA Global yalnızca mevcut çalışanı veya şirket ortağı için başvuru yapacak işverenlere 6735 dosya hazırlık danışmanlığı sunar; 4904 sayılı Kanun kapsamında Özel İstihdam Bürosu değildir ve işçi aracılığı yapmaz. Nihai karar yetkisi yalnızca Çalışma ve Sosyal Güvenlik Bakanlığı'na aittir; onay garantisi ve 1136 sayılı Kanun kapsamında hukuki temsil sunulmaz."
      relatedLinks={[
        { label: "Çalışma İzni 5 Türk Şartı ve 6735 Kriterleri", href: "/calisma-izni-5-turk-sarti-kriterleri" },
        { label: "Antalya İkamet İzni Danışmanlığı", href: "/antalya-ikamet-izni-danismanligi" },
        { label: "Turkey Work Permit (English)", href: "/en/turkey-work-permit-6735" },
        { label: "Разрешение на работу (Русский)", href: "/ru/razreshenie-na-rabotu-turtsiya" },
        { label: "Türkiye Öğrenci Vizesi ve Özel Üniversite", href: "/ogrenci-vizesi-danismanligi" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
