import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/ogrenci-vizesi-danismanligi";

export const metadata: Metadata = {
  title: "Yurt Dışı Öğrenci Vizesi Danışmanlığı | NOVA Global",
  description:
    "Yurt dışı dil okulu, lisans ve yüksek lisans öğrenci vizesi başvurularında kabul sonrası evrak kontrolü, finansal dosya, niyet mektubu ve randevu danışmanlığı.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Yurt Dışı Öğrenci Vizesi Danışmanlığı | NOVA Global",
    description:
      "Yurt dışı öğrenci vizesi başvurularında okul kabulü sonrası dosya hazırlığı, bloke hesap/sponsor kontrolü ve randevu rehberliği.",
    url: PAGE_URL,
    siteName: "NOVA GLOBAL",
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/images/nova-advisory-office.jpg",
        width: 1200,
        height: 675,
        alt: "Yurt Dışı Öğrenci Vizesi Danışmanlığı | NOVA Global",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yurt Dışı Öğrenci Vizesi Danışmanlığı | NOVA Global",
    description:
      "Yurt dışı üniversite ve dil okulu öğrenci vizesi dosya hazırlık ve konsolosluk randevu danışmanlığı.",
    images: ["/images/nova-advisory-office.jpg"],
  },
};

const faqs = [
  {
    q: "Yurt dışı öğrenci vizesi dosya danışmanlığı neleri kapsar?",
    a: "Okul kabul mektubu (Letter of Acceptance) sonrası hedef ülkenin güncel konsolosluk listesine göre akademik evrak kontrolü, bloke hesap veya sponsor finansal belgelerinin düzenlenmesi, niyet mektubu (SOP) hazırlığı, form kontrolü ve randevu dosyası kurgusunu kapsar.",
  },
  {
    q: "Öğrenci vizesi hazırlığına okul başlangıcından ne kadar önce başlanmalıdır?",
    a: "Konsolosluk ve yetkili başvuru merkezi randevu yoğunlukları dönemlere göre birkaç haftayı bulabildiği için kabul mektubu ulaştığı gün dosya hazırlığına başlanması önerilir.",
  },
  {
    q: "Türkiye'de eğitim alacak yabancı öğrenciler için de destek veriyor musunuz?",
    a: "Evet. Türkiye'deki üniversite ve TÖMER/dil okullarına kayıtlı yabancı öğrencilerin Antalya öğrenci ikamet izni (e-İkamet) başvuru dosyalarının hazırlanmasında da rehberlik sunuyoruz.",
  },
  {
    q: "Konsolosluk harçları nasıl ödenir ve vize kararını kim verir?",
    a: "Tüm konsolosluk vize harçları ve başvuru merkezi ücretleri başvuru sahibi tarafından doğrudan resmi kanallara ödenir. Değerlendirme ve onay yetkisi yalnızca ilgili ülkenin büyükelçilik ve konsolosluklarına aittir.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Yurt Dışı Öğrenci Vizesi Danışmanlığı | NOVA Global",
      inLanguage: "tr-TR",
      dateModified: "2026-12-31",
    },
    {
      "@type": "Service",
      name: "Yurt Dışı Öğrenci Vizesi Başvuru Dosyası Danışmanlığı",
      url: PAGE_URL,
      description:
        "Yurt dışı dil okulu, lisans ve yüksek lisans öğrenci vizesi başvurularında evrak hazırlığı, finansal dosya kontrolü, niyet mektubu ve randevu rehberliği.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Türkiye"],
      serviceType: "Öğrenci Vizesi Dosya Hazırlık Danışmanlığı",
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
        { "@type": "ListItem", position: 2, name: "Öğrenci Vizesi Danışmanlığı", item: PAGE_URL },
      ],
    },
  ],
};

export default function OgrenciVizesiPage() {
  return (
    <AdvisoryLandingPage
      lang="tr"
      wizardTopic="ogrenci"
      breadcrumbLabel="Yurt Dışı Öğrenci Vizesi Danışmanlığı"
      h1="Yurt Dışı Öğrenci Vizesi Başvuru Dosyası Danışmanlığı"
      lead="Yurt dışı dil okulu, lisans, yüksek lisans ve değişim programları için kabul mektubu sonrası öğrenci vizesi dosyanızı düzenli, tutarlı ve konsolosluk gereksinimlerine uygun şekilde hazırlamanıza rehberlik ediyoruz."
      whatsappText="Merhaba, yurt dışı öğrenci vizesi dosya danışmanlığı hakkında bilgi almak istiyorum."
      scopeTitle="Dosya hazırlığında neler yapıyoruz?"
      scopeSubtitle="Başvurunun eksik veya tutarsız belge nedeniyle aksamaması için tüm dosya adımlarını planlı şekilde kontrol ediyoruz."
      scopeItems={[
        {
          title: "Evrak Listesi ve Kontrol",
          desc: "Hedef ülkenin güncel konsolosluk kriterlerine göre kişisel, akademik ve apostilli belge listesinin oluşturulması.",
        },
        {
          title: "Finansal ve Sponsor Dosyası",
          desc: "Bloke hesap, burs yazısı veya sponsor banka/gelir belgelerinin tutarlı biçimde dosyalanması.",
        },
        {
          title: "Form ve Niyet Mektubu",
          desc: "Vize başvuru formlarının eksiksiz ve tutarlı düzenlenmesi ile eğitim hedefini net anlatan niyet mektubu kurgusu.",
        },
        {
          title: "Randevu ve Takip Rehberliği",
          desc: "Resmi başvuru merkezi adımları, randevu günü evrak sırası ve süreç takibi bilgilendirmesi.",
        },
      ]}
      processTitle="Başvuru süreci nasıl ilerler?"
      processSteps={[
        {
          title: "Hedef Ülke Analizi",
          desc: "Eğitim programınız, kabul belgeniz ve başlangıç tarihinize göre başvuru takvimi çıkarılır.",
        },
        {
          title: "Belge Planlaması",
          desc: "Akademik, finansal ve konaklama belgeleri için eksiksiz kontrol listesi paylaşılır.",
        },
        {
          title: "Dosya Hazırlığı",
          desc: "Tercüme, form, niyet mektubu ve destekleyici evrakların tamamı tutarlılık açısından incelenir.",
        },
        {
          title: "Randevu Hazırlığı",
          desc: "Başvuru günü teslim edilecek düzenli dosya hazır hale getirilir ve süreç anlatılır.",
        },
      ]}
      faqs={faqs}
      legalNote="NOVA Global yalnızca öğrenci vizesi başvuru dosyası hazırlık ve süreç danışmanlığı sunar. Vize değerlendirme, randevu ve onay yetkisi yalnızca ilgili ülkenin büyükelçilik ve konsolosluklarına aittir; onay garantisi sunulmaz."
      relatedLinks={[
        { label: "Yurt Dışı Öğrenci Vizesi Evrak Listesi", href: "/yurt-disi-ogrenci-vizesi-evrak-listesi" },
        { label: "Antalya İkamet İzni Danışmanlığı", href: "/antalya-ikamet-izni-danismanligi" },
        { label: "Çalışma İzni Dosya Danışmanlığı", href: "/calisma-izni-dosya-danismanligi" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
