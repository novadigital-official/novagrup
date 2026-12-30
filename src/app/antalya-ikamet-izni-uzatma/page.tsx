import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/antalya-ikamet-izni-uzatma";

export const metadata: Metadata = {
  title: "Antalya İkamet İzni Uzatma Evrakları & Rehberi | NOVA Global",
  description:
    "Antalya ikamet izni (oturma izni) uzatma başvurusu ne zaman yapılır, hangi evraklar gerekir? 60 gün kuralı, e-İkamet formu ve dosya kontrol danışmanlığı.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Antalya İkamet İzni Uzatma Evrakları & Rehberi | NOVA Global",
    description:
      "Antalya kısa dönem, öğrenci ve aile ikamet izni uzatma başvurularında 60 gün kuralı ve eksiksiz dosya hazırlığı.",
    url: PAGE_URL,
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/images/nova-office-advisory.jpg",
        width: 1200,
        height: 675,
        alt: "Antalya İkamet İzni Uzatma Danışmanlığı | NOVA Global",
      },
    ],
  },
};

const faqs = [
  {
    q: "İkamet izni uzatma başvurusu kart bitmeden kaç gün önce yapılmalıdır?",
    a: "6458 sayılı Kanun kapsamında uzatma başvuruları, mevcut ikamet izni süresinin bitmesine 60 gün kalmasından itibaren ve her hâlükârda süre dolmadan önce yapılmalıdır.",
  },
  {
    q: "Uzatma başvurusunda adres kaydım (Yerleşim Yeri Belgesi) neden önemli?",
    a: "Antalya İl Göç İdaresi uzatma dosyalarında Nüfus Müdürlüğü'ne kayıtlı güncel yerleşim yeri belgesini kontrol eder. Adres değişikliği yapılmışsa yasal süresi içinde bildirilmiş olmalıdır.",
  },
  {
    q: "Sağlık sigortamı uzatma tarihine göre nasıl ayarlamalıyım?",
    a: "Yeni yabancı sağlık sigortası poliçesinin başlangıç tarihi mevcut ikamet bitişiyle boşluk bırakmayacak şekilde hizalanmalı ve talep edilen yeni uzatma süresini tam kapsamalıdır.",
  },
  {
    q: "Uzatma dosyasında onay garantisi veriliyor mu?",
    a: "Hayır. Değerlendirme ve onay yetkisi yalnızca Göç İdaresi Başkanlığı'na aittir. Danışmanlık hizmetimiz süre kaçırma, eksik belge veya hatalı form girişlerini önlemeye yönelik dosya rehberliğidir.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Antalya İkamet İzni Uzatma Dosya Danışmanlığı",
      description:
        "Antalya kısa dönem, öğrenci ve aile ikamet izni uzatma başvurularında 60 gün takibi, evrak kontrolü ve e-İkamet rehberliği.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Türkiye"],
      serviceType: "İkamet İzni Uzatma Dosya Danışmanlığı",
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
        { "@type": "ListItem", position: 2, name: "Antalya İkamet İzni Uzatma", item: PAGE_URL },
      ],
    },
  ],
};

export default function AntalyaIkametUzatmaPage() {
  return (
    <AdvisoryLandingPage
      lang="tr"
      wizardTopic="ikamet"
      breadcrumbLabel="Antalya İkamet İzni Uzatma"
      eyebrow="ANTALYA e-İKAMET · 60 GÜN KURALI"
      h1="Antalya İkamet İzni Uzatma Evrakları ve Dosya Danışmanlığı"
      lead="Mevcut oturma izninizin süresi dolmadan son 60 gün içinde eksiksiz e-İkamet uzatma dosyanızı hazırlayın. Adres kaydı, yenilenmiş sağlık sigortası ve gelir belgelerinizi başvuru öncesi tek tek kontrol ediyoruz."
      whatsappText="Merhaba, Antalya ikamet izni uzatma başvurusu ve gerekli evraklar için ön bilgi almak istiyorum."
      scopeTitle="Uzatma dosyasında kontrol ettiğimiz 4 kritik nokta"
      scopeSubtitle="Uzatma başvurularında en sık yapılan eksikler adres kaydı, sigorta tarih boşluğu ve pasaport geçerlilik süresidir."
      scopeItems={[
        {
          title: "60 Günlük Süre Takibi",
          desc: "Mevcut kartınızın bitiş tarihine göre en uygun başvuru penceresinin ve pasaport geçerliliğinin kontrolü.",
        },
        {
          title: "Yerleşim Yeri & Adres Kaydı",
          desc: "Nüfus Müdürlüğü / e-Devlet adres kaydının mevcut ikamet adresinizle birebir tutarlılığının teyidi.",
        },
        {
          title: "Sigorta Tarih Hizalaması",
          desc: "Yeni yabancı sağlık sigortasının önceki poliçe bitişiyle kesintisiz şekilde eşleştirilmesi.",
        },
        {
          title: "Harç & Teslim Düzeni",
          desc: "e-İkamet uzatma formu çıktısı, resmi harç/kart ödeme makbuzları ve eksiksiz başvuru klasörü.",
        },
      ]}
      processTitle="Uzatma dosyanızı 4 adımda tamamlıyoruz"
      processSteps={[
        {
          title: "Mevcut Kart İncelemesi",
          desc: "Kart bitiş tarihi, ikamet türü ve pasaport süresi incelenerek uzatma takvimi çıkarılır.",
        },
        {
          title: "Eksik Evrak Tespiti",
          desc: "Adres kaydı, gelir/banka dökümü veya öğrenci belgesindeki eksikler baştan belirlenir.",
        },
        {
          title: "Form & Dosya Hazırlığı",
          desc: "e-İkamet uzatma bilgileri eksiksiz düzenlenir ve tüm ek belgeler sıraya konur.",
        },
        {
          title: "Resmi Başvuru Rehberliği",
          desc: "Harç ödemesi ve Göç İdaresi teslim/randevu adımları net şekilde yönlendirilir.",
        },
      ]}
      faqs={faqs}
      legalNote="NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ, 4904 sayılı Kanun kapsamında Özel İstihdam Bürosu değildir ve 1136 sayılı Kanun kapsamında avukatlık hizmeti sunmaz. İkamet izni uzatma değerlendirme ve onay yetkisi yalnızca Göç İdaresi Başkanlığı'na aittir; tüm resmi harçlar başvuru sahibi tarafından doğrudan devlet kanallarına ödenir."
      relatedLinks={[
        { label: "Antalya İkamet İzni Danışmanlığı", href: "/antalya-ikamet-izni-danismanligi" },
        { label: "Antalya Kapalı Mahalleler", href: "/antalya-kapali-mahalleler-ikamet-izni" },
        { label: "Antalya Residence Permit (EN)", href: "/en/antalya-residence-permit" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
