import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/calisma-izni-dosya-danismanligi";

export const metadata: Metadata = {
  title: "Çalışma İzni Dosya Hazırlık Danışmanlığı | 6735 Evrak Rehberi",
  description:
    "İşverenlerin kendi çalışanları için yapacağı çalışma izni ve uzatma başvurularında 6735 evrak kontrolü, e-İzin dosya hazırlığı ve süreç rehberliği.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Çalışma İzni Dosya Hazırlık Danışmanlığı | NOVA Global",
    description:
      "Mevcut çalışanı için başvuru yapacak işletmelere yönelik çalışma izni dosya hazırlığı ve evrak kontrol danışmanlığı.",
    url: PAGE_URL,
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/images/nova-office-advisory.jpg",
        width: 1200,
        height: 675,
        alt: "Çalışma İzni Dosya Hazırlık Danışmanlığı | NOVA Global",
      },
    ],
  },
};

const faqs = [
  {
    q: "Çalışma izni danışmanlığı kapsamında işçi veya personel buluyor musunuz?",
    a: "Hayır. NOVA Global 4904 sayılı Kanun kapsamında Özel İstihdam Bürosu değildir; iş arayanlara iş bulma veya işverenlere işçi temini aracılığı yapmaz. Bu hizmet yalnızca kendi çalışanı için başvuru yapacak işverenlere veya başvuru sahiplerine evrak ve dosya hazırlık rehberliğidir.",
  },
  {
    q: "Çalışma izni başvurusunu kim yapar ve kim onaylar?",
    a: "6735 sayılı Uluslararası İşgücü Kanunu gereği resmi başvurular e-İzin sistemi üzerinden doğrudan işveren veya yasal temsilcisi tarafından yapılır; değerlendirme ve onay yetkisi yalnızca Çalışma ve Sosyal Güvenlik Bakanlığı'na aittir.",
  },
  {
    q: "Çalışma izni onayı için garanti veriliyor mu?",
    a: "Hayır. Onay kararı tamamen Çalışma ve Sosyal Güvenlik Bakanlığı kriterlerine ve değerlendirmesine bağlıdır. Danışmanlık hizmetimiz başvuru öncesi mali kriterlerin ve evrakların eksiksiz kontrol edilmesine yöneliktir.",
  },
  {
    q: "Uzatma başvurularında ne zaman hazırlığa başlanmalıdır?",
    a: "Mevcut çalışma izninin bitiş tarihinden en az 60 gün önce evrak ve SGK yükümlülüklerinin kontrol edilmesi önerilir.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Çalışma İzni Dosya Hazırlık Danışmanlığı",
      description:
        "Kendi çalışanı için başvuru yapacak işletmelere yönelik 6735 sayılı Kanun kapsamında evrak kontrolü ve e-İzin dosya hazırlık rehberliği.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Türkiye"],
      serviceType: "Çalışma İzni Dosya Hazırlık Danışmanlığı",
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
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: "https://www.novaorganizasyon7.com.tr/" },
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
      eyebrow="İşverenler İçin 6735 Evrak Rehberliği"
      h1="Çalışma İzni Dosya Hazırlık Danışmanlığı"
      lead="Kendi bünyesinde istihdam edeceği yabancı personel için e-İzin başvurusu yapacak işletmelere, başvuru öncesi evrak kontrolü, dosya düzeni ve uzatma takvimi konusunda şeffaf danışmanlık sunuyoruz."
      whatsappText="Merhaba, işveren olarak mevcut çalışanımız için çalışma izni dosya danışmanlığı hakkında bilgi almak istiyorum."
      scopeTitle="Dosya danışmanlığı neleri kapsar?"
      scopeSubtitle="İşverenlerin kendi e-İzin başvurularını hatasız hazırlayabilmeleri için evrak ve süreç rehberliği sağlıyoruz."
      scopeItems={[
        {
          title: "Ön Uygunluk İncelemesi",
          desc: "Şirketin faaliyet alanı, bilanço ve istihdam kriterlerinin başvuru öncesi kontrol edilmesi.",
        },
        {
          title: "Yurt İçi ve Yurt Dışı Dosya",
          desc: "Geçerli ikameti olan veya konsolosluk referans numarasıyla yapılacak başvuruların belge listesi.",
        },
        {
          title: "Uzatma Başvurusu Hazırlığı",
          desc: "Süresi dolmak üzere olan izinler için SGK, vergi ve güncel evrak kontrolü.",
        },
        {
          title: "Süreç Takip Bilgilendirmesi",
          desc: "Ek belge talepleri ve başvuru aşamalarında işverene düzenli evrak rehberliği.",
        },
      ]}
      processTitle="Süreç nasıl ilerler?"
      processSteps={[
        {
          title: "Kriter Kontrolü",
          desc: "İşletmenin 6735 sayılı Kanun kapsamındaki temel başvuru şartları gözden geçirilir.",
        },
        {
          title: "Belge Listesi",
          desc: "İşveren ve başvuru sahibinin hazırlayacağı resmi evrakların tam listesi çıkarılır.",
        },
        {
          title: "Dosya Düzeni",
          desc: "Belgelerin formatı, güncelliği ve bilgi tutarlılığı kontrol edilir.",
        },
        {
          title: "Başvuru Rehberliği",
          desc: "İşverenin resmi e-İzin portalı üzerinden yapacağı başvuru ve takip adımları planlanır.",
        },
      ]}
      faqs={faqs}
      legalNote="NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ, 4904 sayılı Kanun kapsamında Özel İstihdam Bürosu değildir; iş arayanlara iş bulma veya işverenlere işçi temini aracılığı yapmaz. Çalışma izni başvurularında değerlendirme ve onay yetkisi yalnızca T.C. Çalışma ve Sosyal Güvenlik Bakanlığı'na aittir; onay garantisi ve 1136 sayılı Avukatlık Kanunu kapsamına giren hukuki temsil sunulmaz."
      relatedLinks={[
        { label: "Çalışma İzni 5 Türk Şartı & 6735 Kriterleri", href: "/calisma-izni-5-turk-sarti-kriterleri" },
        { label: "Antalya İkamet İzni Danışmanlığı", href: "/antalya-ikamet-izni-danismanligi" },
        { label: "Öğrenci Vizesi Danışmanlığı", href: "/ogrenci-vizesi-danismanligi" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
