import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/ogrenci-vizesi-danismanligi";

export const metadata: Metadata = {
  title: "Öğrenci Vizesi Dosya Danışmanlığı | Başvuru & Evrak Rehberliği",
  description:
    "Dil okulu, lisans ve yüksek lisans öğrenci vizesi başvurularında evrak listesi kontrolü, niyet mektubu düzeni ve konsolosluk dosya hazırlık danışmanlığı.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Öğrenci Vizesi Dosya Danışmanlığı | NOVA Global",
    description:
      "Öğrenci vizesi başvurularında okul kabulü sonrası dosya hazırlığı, finansal belge kontrolü ve randevu süreci rehberliği.",
    url: PAGE_URL,
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/images/nova-office-advisory.jpg",
        width: 1200,
        height: 675,
        alt: "Öğrenci Vizesi Dosya Danışmanlığı | NOVA Global",
      },
    ],
  },
};

const faqs = [
  {
    q: "Öğrenci vizesi onay garantisi veriliyor mu?",
    a: "Hayır. Vize değerlendirme ve onay yetkisi yalnızca ilgili ülkenin büyükelçilik ve konsolosluklarına aittir. Danışmanlık hizmetimiz başvuru dosyasının eksiksiz, tutarlı ve konsolosluk kriterlerine uygun hazırlanmasını destekler.",
  },
  {
    q: "Öğrenci vizesi dosya danışmanlığı neleri içerir?",
    a: "Okul kabul mektubu kontrolü, başvuru formunun doğru doldurulması, finansal sponsorluk belgelerinin listelenmesi, niyet mektubu düzeni ve resmi randevu hazırlığı aşamalarını kapsar.",
  },
  {
    q: "Konsolosluk vize harcı danışmanlık ücretine dahil mi?",
    a: "Hayır. Konsolosluk vize harçları ve yetkili başvuru merkezi ücretleri başvuru sahibi tarafından doğrudan resmi kanallara ödenir. Danışmanlık hizmet bedeli sözleşmeli ve faturalıdır.",
  },
  {
    q: "Türkiye'de eğitim alacak yabancı öğrenciler için de destek veriyor musunuz?",
    a: "Evet. Türkiye'deki üniversite ve dil okullarına kayıtlı öğrencilerin öğrenci ikamet izni başvuru dosyalarının hazırlanmasında da rehberlik sunuyoruz.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Öğrenci Vizesi Başvuru Dosyası Danışmanlığı",
      description:
        "Dil okulu, lisans ve yüksek lisans öğrenci vizesi başvurularında evrak hazırlığı, dosya kontrolü ve randevu rehberliği.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Türkiye"],
      serviceType: "Öğrenci Vizesi Dosya Hazırlık Danışmanlığı",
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
      breadcrumbLabel="Öğrenci Vizesi Danışmanlığı"
      eyebrow="Öğrenci Vizesi Başvuru Rehberliği"
      h1="Öğrenci Vizesi Başvuru Dosyası Danışmanlığı"
      lead="Dil okulu, lisans, yüksek lisans ve değişim programları için öğrenci vizesi başvuru dosyanızı düzenli, tutarlı ve konsolosluk gereksinimlerine uygun şekilde hazırlamanıza rehberlik ediyoruz."
      whatsappText="Merhaba, öğrenci vizesi dosya danışmanlığı hakkında bilgi almak istiyorum."
      scopeTitle="Dosya hazırlığında neler yapıyoruz?"
      scopeSubtitle="Başvurunun eksik belge nedeniyle aksamaması için tüm dosya adımlarını planlı şekilde kontrol ediyoruz."
      scopeItems={[
        {
          title: "Evrak Listesi ve Kontrol",
          desc: "Hedef ülkenin güncel konsolosluk kriterlerine göre kişisel ve akademik belge listesinin oluşturulması.",
        },
        {
          title: "Finansal ve Sponsor Dosyası",
          desc: "Banka dökümü, gelir belgesi ve sponsorluk evraklarının tutarlı biçimde dosyalanması.",
        },
        {
          title: "Başvuru Formu ve Niyet Mektubu",
          desc: "Vize başvuru formlarının hatasız düzenlenmesi ve eğitim amacını net anlatan dosya kurgusu.",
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
          desc: "Eğitim programınız, kabul belgeniz ve başlangıç tarihinize göre takvim çıkarılır.",
        },
        {
          title: "Belge Planlaması",
          desc: "Akademik, finansal ve konaklama belgeleri için eksiksiz kontrol listesi paylaşılır.",
        },
        {
          title: "Dosya Hazırlığı",
          desc: "Tercüme, form ve destekleyici evrakların tamamı tutarlılık açısından incelenir.",
        },
        {
          title: "Randevu Hazırlığı",
          desc: "Başvuru günü teslim edilecek düzenli dosya hazır hale getirilir ve süreç anlatılır.",
        },
      ]}
      faqs={faqs}
      legalNote="NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ, konsoloslukların veya büyükelçiliklerin resmi temsilcisi değildir. Vize değerlendirme, randevu atama ve onay yetkisi yalnızca ilgili konsolosluklara aittir; hiçbir başvuru için vize veya randevu garantisi verilmez. Tüm danışmanlık hizmetleri yazılı sözleşme ve fatura ile sunulur."
      relatedLinks={[
        { label: "Yurt Dışı Öğrenci Vizesi Evrak Listesi", href: "/yurt-disi-ogrenci-vizesi-evrak-listesi" },
        { label: "Antalya İkamet İzni Danışmanlığı", href: "/antalya-ikamet-izni-danismanligi" },
        { label: "Çalışma İzni Dosya Danışmanlığı", href: "/calisma-izni-dosya-danismanligi" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
