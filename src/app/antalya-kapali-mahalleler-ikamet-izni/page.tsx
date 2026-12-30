import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/antalya-kapali-mahalleler-ikamet-izni";

export const metadata: Metadata = {
  title: "Antalya İkamet İznine Kapalı Mahalleler Rehberi | NOVA Global",
  description:
    "Antalya Konyaaltı, Alanya, Muratpaşa ve Döşemealtı'nda yeni yabancı ikamet iznine kapalı mahalleler, kira/tapu öncesi adres teyidi ve dosya rehberliği.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Antalya İkamet İznine Kapalı Mahalleler Rehberi | NOVA Global",
    description:
      "Antalya'da kira veya tapu öncesi yabancı ikamet iznine kapalı mahalleleri ve güncel teyit adımlarını inceleyin.",
    url: PAGE_URL,
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/images/nova-office-advisory.jpg",
        width: 1200,
        height: 675,
        alt: "Antalya İkamet İznine Kapalı Mahalleler Rehberi | NOVA Global",
      },
    ],
  },
};

const faqs = [
  {
    q: "Kapalı mahallede daha önceden ikamet iznim varsa uzatma yapabilir miyim?",
    a: "Göç İdaresi düzenlemeleri kural olarak ilk kez ikamet başvurusu yapacak veya başka bir adresten kapalı mahalleye taşınacak yabancıları kapsar; önceden o adreste geçerli kaydı bulunanların uzatma hakları mevcut mevzuat şartları çerçevesinde değerlendirilir.",
  },
  {
    q: "Kapalı mahalleden ev (tapu) alırsam oturma izni alabilir miyim?",
    a: "Yabancı uyrukluların kapalı mahallelerden gayrimenkul satın almasına tapu yönünden engel bulunmamakla birlikte, mahalle ikamet başvurularına kapalı olduğu sürece o adres üzerinden yeni ikamet izni düzenlenmemektedir.",
  },
  {
    q: "Kira sözleşmesi imzalamadan önce mahallenin açık olduğunu nasıl kesin doğrularım?",
    a: "Göç İdaresi mahalle listelerini nüfus yoğunluğuna göre güncelleyebildiği için kira kontratı veya noter işlemi yapmadan önce e-İkamet sistemi, YİMER 157 hattı veya Antalya İl Göç İdaresi üzerinden adres uygunluğunun teyit edilmesi gerekir.",
  },
  {
    q: "Başvuru öncesi adres ve evrak kontrolü için destek veriyor musunuz?",
    a: "Evet. Antalya genelinde kira sözleşmesi, numarataj, sağlık sigortası ve e-İkamet dosya düzeninin başvuru öncesi kontrolünde rehberlik sunuyoruz. Nihai değerlendirme yetkisi yalnızca Göç İdaresi Başkanlığı'na aittir.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Antalya Kapalı Mahalleler ve e-İkamet Dosya Rehberliği",
      description:
        "Antalya'da yeni yabancı ikamet iznine kapalı mahalleler hakkında güncel bilgilendirme ve e-İkamet dosya hazırlık danışmanlığı.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Konyaaltı", "Alanya", "Muratpaşa", "Döşemealtı", "Kepez"],
      serviceType: "İkamet İzni Dosya Danışmanlığı",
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
        { "@type": "ListItem", position: 2, name: "Antalya Kapalı Mahalleler", item: PAGE_URL },
      ],
    },
  ],
};

export default function AntalyaKapaliMahallelerPage() {
  return (
    <AdvisoryLandingPage
      lang="tr"
      wizardTopic="ikamet"
      breadcrumbLabel="Antalya Kapalı Mahalleler"
      eyebrow="ANTALYA e-İKAMET · ADRES UYGUNLUĞU"
      h1="Antalya İkamet İznine Kapalı Mahalleler ve Başvuru Rehberi"
      lead="Antalya’da kira kontratı imzalamadan veya gayrimenkul almadan önce yabancı ikamet iznine kapalı mahalleleri bilmek, başvurunuzun adres nedeniyle reddedilmesini önlemenin ilk adımıdır."
      whatsappText="Merhaba, Antalya'da ikamet iznine açık/kapalı mahalle kontrolü ve e-İkamet dosyası hakkında bilgi almak istiyorum."
      scopeTitle="Adres ve mahalle kontrolünde nelere dikkat edilmeli?"
      scopeSubtitle="Kira veya tapu işlemi öncesinde yapılan basit bir ön kontrol, noter masrafı ve zaman kaybını önler."
      scopeItems={[
        {
          title: "İlk Başvuru Kısıtı",
          desc: "Yabancı yoğunluğu nedeniyle kapatılan mahallelerde yeni kısa dönem ve taşınmaz ikameti başvuruları kabul edilmez.",
        },
        {
          title: "Adres Taşıma Kontrolü",
          desc: "Mevcut ikamet sahipleri farklı bir mahalleden kapalı bir mahalleye adres nakli yapmadan önce resmi uygunluk teyidi almalıdır.",
        },
        {
          title: "Noter & Numarataj Uyumu",
          desc: "Kira sözleşmesindeki açık adresin UAVT / belediye numarataj kayıtlarıyla birebir örtüşmesi gerekir.",
        },
        {
          title: "Anlık Güncelleme Teyidi",
          desc: "Göç İdaresi listeleri dönemsel güncellendiğinden imza öncesi e-İkamet ve YİMER 157'den anlık teyit alınmalıdır.",
        },
      ]}
      extraSectionTitle="Antalya’da resmi listelerde kısıtlama kapsamına alınan başlıca mahalleler"
      extraSectionSubtitle="Göç İdaresi Başkanlığı’nın 1 Temmuz 2022 tarihli düzenlemesiyle kısıtlama kapsamına alınan başlıca mahalleler aşağıdadır. Dönemsel açılma veya yeni eklemeler olabileceğinden kira/tapu öncesi YİMER 157 ve e-İkamet üzerinden güncel teyit zorunludur."
      extraBlocks={[
        {
          heading: "Konyaaltı",
          items: ["Liman Mahallesi", "Hurma Mahallesi", "Sarısu Mahallesi"],
        },
        {
          heading: "Alanya",
          items: ["Mahmutlar Mahallesi", "Kestel Mahallesi", "Avsallar Mahallesi", "Kargıcak Mahallesi"],
        },
        {
          heading: "Muratpaşa",
          items: ["Topçular Mahallesi"],
        },
        {
          heading: "Döşemealtı",
          items: ["AOSB 2. Kısım Mahallesi", "AOSB 3. Kısım Mahallesi"],
        },
      ]}
      processTitle="Açık mahallede sorunsuz ikamet dosyası nasıl hazırlanır?"
      processSteps={[
        {
          title: "Adres Ön Kontrolü",
          desc: "Kira sözleşmesi veya tapu öncesi adresin ikamet başvurusuna uygunluğu değerlendirilir.",
        },
        {
          title: "Evrak Listesi Planı",
          desc: "Kısa dönem, öğrenci veya aile kategorisine göre eksiksiz belge listesi çıkarılır.",
        },
        {
          title: "e-İkamet & Sigorta Uyumu",
          desc: "Form bilgileri, sigorta tarihleri ve gelir/adres belgeleri tutarlı şekilde düzenlenir.",
        },
        {
          title: "Randevu Hazırlığı",
          desc: "Resmi harç ödeme adımları ve randevu günü teslim klasörü hazırlanır.",
        },
      ]}
      faqs={faqs}
      legalNote="Bu sayfadaki mahalle bilgileri genel bilgilendirme amaçlıdır ve Göç İdaresi Başkanlığı tarafından her an güncellenebilir; kesin bilgi için YİMER 157 veya Antalya İl Göç İdaresi'nden teyit alınmalıdır. NOVA Global yalnızca dosya hazırlık rehberliği sunar; ikamet onayı garantisi, iş bulma aracılığı (4904) veya avukatlık temsili (1136) verilmez."
      relatedLinks={[
        { label: "Antalya İkamet İzni Danışmanlığı", href: "/antalya-ikamet-izni-danismanligi" },
        { label: "Antalya İkamet İzni Uzatma", href: "/antalya-ikamet-izni-uzatma" },
        { label: "ВНЖ в Анталии (Русский)", href: "/ru/vnzh-v-antalii" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
