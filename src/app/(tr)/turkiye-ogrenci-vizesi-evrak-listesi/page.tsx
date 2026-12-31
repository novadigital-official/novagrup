import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/turkiye-ogrenci-vizesi-evrak-listesi";
const PARENT_URL = "https://www.novaorganizasyon7.com.tr/ogrenci-vizesi-danismanligi";

export const metadata: Metadata = {
  title: "Türkiye Öğrenci Vizesi Evrak Listesi (2026) | NOVA Global",
  description:
    "Türkiye'deki özel üniversiteler için öğrenci vizesi ve öğrenci ikamet izni (e-İkamet) evrak listesi: kabul mektubu, denklik, sigorta, yurt ve apostil rehberi.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Türkiye Öğrenci Vizesi Evrak Listesi (2026) | NOVA Global",
    description:
      "Türkiye'deki özel (vakıf) üniversitelere kayıt, T.C. öğrenci vizesi ve öğrenci e-İkamet başvurusu için güncel evrak listesi.",
    url: PAGE_URL,
    siteName: "NOVA Global",
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/images/og-student-visa.jpg",
        width: 1200,
        height: 630,
        alt: "Türkiye Öğrenci Vizesi Evrak Listesi | NOVA Global",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Türkiye Öğrenci Vizesi Evrak Listesi (2026) | NOVA Global",
    description:
      "Özel üniversite kabul mektubu, T.C. öğrenci vizesi ve öğrenci ikamet izni (e-İkamet) güncel belge kontrol listesi.",
    images: ["/images/og-student-visa.jpg"],
  },
};

const faqs = [
  {
    q: "Türkiye özel üniversite öğrenci vizesi için ilk hangi belgeler gerekir?",
    a: "Üniversiteden alınmış resmi kabul mektubu (Acceptance Letter), geçerli pasaport, lise veya üniversite diploması, transkript, yeminli tercümeler, öğrenim ücreti ön ödeme/burs dekontu ve finansal destek belgeleri temel başlangıç setini oluşturur.",
  },
  {
    q: "Öğrenci ikamet izni (e-İkamet) için denklik ve apostil gerekir mi?",
    a: "Ülkeye göre diploma ve transkriptler ile 18 yaş altı öğrencilerin doğum belgesi ve aile muvafakatnamesinde apostil (veya konsolosluk tasdiki) ve noter onaylı Türkçe tercüme istenir. Lise denkliği İl Milli Eğitim Müdürlükleri veya dış temsilciliklerden alınır.",
  },
  {
    q: "Türkiye'de öğrenci sağlık sigortası (GSS) nasıl seçilir?",
    a: "Yabancı öğrenciler ilk kayıt tarihinden itibaren 3 ay içinde Sosyal Güvenlik Kurumu'ndan Genel Sağlık Sigortası (GSS) talebinde bulunabilir ya da tüm eğitim/ikamet süresini kapsayan özel yabancı sağlık sigortası yaptırabilir.",
  },
  {
    q: "Resmi harçlar ve okul ücretleri nereye ödenir?",
    a: "Öğrenim ücretleri doğrudan üniversitenin resmi hesabına, vize harçları ve ikamet kart bedelleri ise yalnızca ilgili kamu kurumlarına/bankalarına başvuru sahibi tarafından ödenir. Nihai onay yetkisi ilgili T.C. resmi makamlarına aittir.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Türkiye Öğrenci Vizesi Evrak Listesi (2026) | NOVA Global",
      inLanguage: "tr-TR",
      dateModified: "2026-12-31",
    },
    {
      "@type": "Service",
      name: "Türkiye Öğrenci Vizesi ve Özel Üniversite Evrak Kontrolü",
      url: PAGE_URL,
      description:
        "Türkiye'deki özel üniversitelere kayıt, eğitim vizesi ve öğrenci ikamet izni (e-İkamet) başvuruları için güncel evrak listesi ve dosya danışmanlığı.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "İstanbul", "Ankara", "İzmir", "Türkiye"],
      serviceType: "Türkiye Öğrenci Vizesi Dosya Danışmanlığı",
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
        { "@type": "ListItem", position: 2, name: "Türkiye Öğrenci Vizesi", item: PARENT_URL },
        { "@type": "ListItem", position: 3, name: "Öğrenci Vizesi Evrak Listesi", item: PAGE_URL },
      ],
    },
  ],
};

export default function TurkiyeOgrenciVizesiEvrakListesiPage() {
  return (
    <AdvisoryLandingPage
      lang="tr"
      wizardTopic="ogrenci"
      breadcrumbLabel="Öğrenci Vizesi Evrak Listesi"
      parentBreadcrumb={{ label: "Türkiye Öğrenci Vizesi", href: "/ogrenci-vizesi-danismanligi" }}
      h1="Türkiye Özel Üniversite ve Öğrenci Vizesi Evrak Listesi"
      lead="Türkiye'deki özel (vakıf) üniversitelerde eğitim için kabul mektubu aldıktan sonra konsolosluk öğrenci vizesi ve giriş sonrası öğrenci ikamet izni (e-İkamet) dosyanızı eksik belge riski olmadan adım adım hazırlayın."
      whatsappText="Merhaba, Türkiye'deki özel üniversiteler için öğrenci vizesi evrak listesi ve dosya kontrolü hakkında bilgi almak istiyorum."
      scopeTitle="Dosyanın 4 temel belge grubu"
      scopeSubtitle="Özel üniversite kabulünden öğrenci ikamet kartına kadar eksik evrak kaynaklı gecikmeleri önleyen temel başlıklar:"
      scopeItems={[
        {
          title: "Kabul ve Akademik Evraklar",
          desc: "Özel üniversite kabul mektubu, lise/lisans diploması, güncel transkript, denklik ve yeminli tercümeler.",
        },
        {
          title: "Finansal ve Dekont Belgeleri",
          desc: "Öğrenim ücreti ön ödeme/depozito dekontu, burs yazısı veya sponsor banka hesap dökümleri.",
        },
        {
          title: "Vize ve Konaklama",
          desc: "T.C. dış temsilciliği vize formu, pasaport, biyometrik fotoğraf ve yurt/noterli kira belgesi.",
        },
        {
          title: "Sigorta ve e-İkamet",
          desc: "GSS veya özel sağlık sigortası poliçesi, aktif öğrenci belgesi ve kart bedeli dekontu.",
        },
      ]}
      extraSectionTitle="Türkiye Öğrenci Vizesi ve e-İkamet Evrak Kontrol Tablosu (2026)"
      extraSectionSubtitle="Özel üniversite (lisans / yüksek lisans) ve TÖMER hazırlık öğrencileri için konsolosluk ve İl Göç İdaresi temel belge setleri:"
      extraBlocks={[
        {
          heading: "Kabul ve Eğitim",
          items: [
            "Resmi kabul mektubu (Acceptance Letter)",
            "Diploma, transkript ve yeminli Türkçe tercümeler",
            "Denklik belgesi ve gerekiyorsa dil skoru",
          ],
        },
        {
          heading: "TÖMER / Hazırlık",
          items: [
            "Akredite TÖMER veya hazırlık kayıt yazısı",
            "Program tarihlerini gösteren eğitim takvimi",
            "Ücret ödeme makbuzu ve devamlılık belgesi",
          ],
        },
        {
          heading: "Adres ve Sigorta",
          items: [
            "Üniversite/özel yurt yazısı veya noterli kira",
            "GSS (ilk 3 ay) veya özel sağlık sigortası",
            "Uzatmalarda güncel yerleşim yeri belgesi",
          ],
        },
        {
          heading: "18 Yaş Altı ve Kimlik",
          items: [
            "Geçerli pasaport ve 4 biyometrik fotoğraf",
            "Apostilli doğum belgesi (18 yaş altı)",
            "Apostilli aile muvafakatnamesi ve tercümesi",
          ],
        },
      ]}
      processTitle="Evrak hazırlık sürecimiz nasıl işler?"
      processSteps={[
        {
          title: "Üniversite ve Ülke Kontrolü",
          desc: "Geldiğiniz ülke ve kayıtlı özel üniversite programına göre tam belge listesi çıkarılır.",
        },
        {
          title: "Tercüme ve Apostil Teyidi",
          desc: "Diploma, transkript ve 18 yaş altı evrakların onay/tercüme gereksinimleri kontrol edilir.",
        },
        {
          title: "Konsolosluk Vize Dosyası",
          desc: "T.C. dış temsilciliğine sunulacak öğrenci vizesi evrak sırası tutarlı şekilde hazırlanır.",
        },
        {
          title: "e-İkamet Klasörü",
          desc: "Kesin kayıt sonrası öğrenci ikamet izni randevu ve sağlık sigortası dosyası tamamlanır.",
        },
      ]}
      faqs={faqs}
      legalNote="NOVA Global yalnızca Türkiye'deki özel üniversiteler için öğrenci vizesi ve öğrenci ikamet izni dosya hazırlık danışmanlığı sunar. Vize ve ikamet onay yetkisi yalnızca ilgili T.C. kamu kurumlarına aittir; onay garantisi sunulmaz."
      relatedLinks={[
        { label: "Türkiye Öğrenci Vizesi Danışmanlığı", href: "/ogrenci-vizesi-danismanligi" },
        { label: "Turkey Student Visa (English)", href: "/en/turkey-student-visa-private-universities" },
        { label: "Студенческая виза в Турцию (Русский)", href: "/ru/studencheskaya-viza-turtsiya" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
