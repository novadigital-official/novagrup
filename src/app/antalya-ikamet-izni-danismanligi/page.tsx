import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/antalya-ikamet-izni-danismanligi";

export const metadata: Metadata = {
  title: "Antalya İkamet İzni Dosya Danışmanlığı | e-İkamet Rehberliği",
  description:
    "Antalya kısa dönem, öğrenci ve aile ikamet izni (oturma izni) başvurularında e-İkamet evrak kontrolü, dosya hazırlığı ve randevu rehberliği.",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      tr: PAGE_URL,
      en: "https://www.novaorganizasyon7.com.tr/en/antalya-residence-permit",
      ru: "https://www.novaorganizasyon7.com.tr/ru/vnzh-v-antalii",
    },
  },
  openGraph: {
    title: "Antalya İkamet İzni Dosya Danışmanlığı | NOVA Global",
    description:
      "Antalya oturma izni ve uzatma başvurularında evrak listesi kontrolü, dosya hazırlığı ve süreç rehberliği.",
    url: PAGE_URL,
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/images/nova-office-advisory.jpg",
        width: 1200,
        height: 675,
        alt: "Antalya İkamet İzni Dosya Danışmanlığı | NOVA Global",
      },
    ],
  },
};

const faqs = [
  {
    q: "İkamet izni (oturma izni) başvurusunu kim onaylar?",
    a: "İkamet izni değerlendirme ve onay yetkisi 6458 sayılı Kanun kapsamında yalnızca T.C. İçişleri Bakanlığı Göç İdaresi Başkanlığı'na aittir. Firmamız yalnızca başvuru dosyasının eksiksiz hazırlanması ve evrak düzeni konusunda rehberlik sunar.",
  },
  {
    q: "İkamet izni danışmanlığında onay garantisi veriliyor mu?",
    a: "Hayır. Yasal olarak hiçbir danışmanlık şirketi ikamet izni onayı garantisi veremez. Amacımız eksik evrak, yanlış form bilgisi veya süre aşımı kaynaklı hataları önlemeye yardımcı olmaktır.",
  },
  {
    q: "Devlet harçları ve kart bedeli nasıl ödenir?",
    a: "Tüm resmi ikamet harçları, kart bedeli ve yasal ödemeler başvuru sahibi tarafından doğrudan ilgili devlet bankalarına veya vergi dairesi kanallarına yatırılır. Danışmanlık hizmet bedeli için resmi fatura kesilir.",
  },
  {
    q: "Hangi ikamet izni türlerinde dosya rehberliği veriyorsunuz?",
    a: "Kısa dönem ikamet izni, öğrenci ikamet izni, aile ikamet izni, uzun dönem başvuru dosyaları ve mevcut ikamet izni uzatma süreçlerinde evrak hazırlık desteği sunuyoruz.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Antalya İkamet İzni Dosya Danışmanlığı",
      description:
        "Antalya kısa dönem, öğrenci ve aile ikamet izni başvurularında evrak kontrolü, e-İkamet rehberliği ve dosya hazırlığı.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Türkiye"],
      serviceType: "İkamet İzni Dosya Hazırlık Danışmanlığı",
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
        { "@type": "ListItem", position: 2, name: "Antalya İkamet İzni Danışmanlığı", item: PAGE_URL },
      ],
    },
  ],
};

export default function IkametIzniPage() {
  return (
    <AdvisoryLandingPage
      lang="tr"
      wizardTopic="ikamet"
      breadcrumbLabel="Antalya İkamet İzni Danışmanlığı"
      eyebrow="Antalya e-İkamet Dosya Rehberliği"
      h1="Antalya İkamet İzni (Oturma İzni) Dosya Danışmanlığı"
      lead="Kısa dönem, öğrenci, aile ve uzatma ikamet izni başvurularınızda gerekli evrakların eksiksiz hazırlanması, sağlık sigortası ve adres belgelerinin kontrolü ile e-İkamet randevu sürecinde planlı rehberlik sunuyoruz."
      whatsappText="Merhaba, Antalya ikamet izni (oturma izni) dosya danışmanlığı hakkında bilgi almak istiyorum."
      scopeTitle="Hangi başvurularda destek sunuyoruz?"
      scopeSubtitle="6458 sayılı Kanun kapsamında yapılan bireysel başvurularda dosya düzeni ve evrak kontrolü sağlıyoruz."
      scopeItems={[
        {
          title: "Kısa Dönem İkamet",
          desc: "İlk başvuru ve uzatma dosyalarında adres, noter onaylı belgeler ve genel evrak listesi kontrolü.",
        },
        {
          title: "Öğrenci İkamet İzni",
          desc: "Üniversite ve dil okulu öğrencilerinin kayıt belgeleri, sağlık sigortası ve e-İkamet dosya düzeni.",
        },
        {
          title: "Aile İkamet İzni",
          desc: "Destekleyici gelir, nüfus ve evlilik belgelerinin mevzuata uygun dosya sırasıyla hazırlanması.",
        },
        {
          title: "Uzatma ve Geçiş Dosyaları",
          desc: "Süre bitmeden önce yenileme takvimi, eksik belge kontrolü ve randevu dosya hazırlığı.",
        },
      ]}
      processTitle="Danışmanlık süreci nasıl ilerler?"
      processSteps={[
        {
          title: "Ön Değerlendirme",
          desc: "Başvuru türünüz, mevcut vize veya ikamet süreniz ve ikamet adresiniz incelenir.",
        },
        {
          title: "Evrak Listesi Hazırlığı",
          desc: "Durumunuza özel güncel belge listesi paylaşılır ve eksik evraklar belirlenir.",
        },
        {
          title: "Dosya ve Form Kontrolü",
          desc: "e-İkamet başvuru formundaki bilgiler ile belgeleriniz birebir karşılaştırılır.",
        },
        {
          title: "Randevu Dosyası Teslimi",
          desc: "Randevu gününde sunacağınız düzenli dosya hazırlanır; süreç boyunca bilgilendirme yapılır.",
        },
      ]}
      faqs={faqs}
      legalNote="NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ, Göç İdaresi Başkanlığı'nın resmi temsilcisi veya aracı kurumu değildir. Sunulan hizmet yalnızca başvuru dosyası hazırlık ve süreç rehberliğidir; nihai karar yetkisi münhasıran Göç İdaresi Başkanlığı'na aittir. Onay garantisi verilmez, 1136 sayılı Avukatlık Kanunu kapsamına giren dava/itiraz ve hukuki temsil hizmeti sunulmaz."
      relatedLinks={[
        { label: "Antalya Kapalı Mahalleler Rehberi", href: "/antalya-kapali-mahalleler-ikamet-izni" },
        { label: "Antalya İkamet İzni Uzatma (60 Gün)", href: "/antalya-ikamet-izni-uzatma" },
        { label: "EN: Residence Permit · RU: ВНЖ в Анталии", href: "/en/antalya-residence-permit" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
