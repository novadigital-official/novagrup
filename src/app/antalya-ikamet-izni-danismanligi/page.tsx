import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/antalya-ikamet-izni-danismanligi";

export const metadata: Metadata = {
  title: "Antalya İkamet İzni (e-İkamet) Danışmanlığı | NOVA Global",
  description:
    "Antalya kısa dönem, öğrenci, aile ikamet izni (oturma izni) ilk başvuru ve 60 günlük uzatma dosyalarında kapalı mahalle kontrolü ve e-İkamet rehberliği.",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      tr: PAGE_URL,
      en: "https://www.novaorganizasyon7.com.tr/en/antalya-residence-permit",
      ru: "https://www.novaorganizasyon7.com.tr/ru/vnzh-v-antalii",
      "x-default": PAGE_URL,
    },
  },
  openGraph: {
    title: "Antalya İkamet İzni (e-İkamet) Danışmanlığı | NOVA Global",
    description:
      "Antalya oturma izni ve uzatma başvurularında evrak listesi kontrolü, kapalı mahalle teyidi ve e-İkamet dosya hazırlığı.",
    url: PAGE_URL,
    siteName: "NOVA GLOBAL",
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
  twitter: {
    card: "summary_large_image",
    title: "Antalya İkamet İzni (e-İkamet) Danışmanlığı | NOVA Global",
    description:
      "Antalya kısa dönem, öğrenci, aile ikamet izni ilk başvuru ve 60 günlük uzatma dosyalarında e-İkamet rehberliği.",
    images: ["/images/nova-office-advisory.jpg"],
  },
};

const faqs = [
  {
    q: "Antalya'da hangi mahalleler yeni ikamet iznine kapalıdır?",
    a: "Göç İdaresi Başkanlığı düzenlemelerine göre Antalya'da Konyaaltı (Liman, Hurma, Sarısu), Alanya (Mahmutlar, Kestel, Avsallar, Kargıcak), Muratpaşa (Topçular) ve Döşemealtı (AOSB 2. ve 3. Kısım) mahalleleri yeni yabancı ikamet başvurularına kapalıdır. Liste dönemsel güncellenebileceğinden kira veya tapu öncesi e-İkamet ve YİMER 157 üzerinden teyit alınmalıdır.",
  },
  {
    q: "İkamet izni uzatma başvurusu ne zaman yapılmalıdır?",
    a: "6458 sayılı Kanun kapsamında uzatma başvuruları mevcut ikamet kartı bitiş tarihinden önceki 60 gün içinde ve süre dolmadan yapılmalıdır. Pasaportun talep edilen yeni süreden en az 60 gün fazla geçerliliğe sahip olması gerekir.",
  },
  {
    q: "Hangi ikamet izni türlerinde dosya hazırlığı yapıyorsunuz?",
    a: "Kısa dönem (kira ve taşınmaz/tapu), öğrenci ikamet izni, aile ikamet izni, uzun dönem başvuru dosyaları ve mevcut ikamet izni uzatma süreçlerinde Türkçe, İngilizce ve Rusça dosya hazırlık rehberliği sunuyoruz.",
  },
  {
    q: "Devlet harçları nasıl ödenir ve değerlendirme yetkisi kime aittir?",
    a: "Tüm resmi ikamet harçları ve kart bedelleri başvuru sahibi tarafından doğrudan devlet bankalarına veya vergi dairesine yatırılır. Nihai değerlendirme ve onay yetkisi yalnızca T.C. İçişleri Bakanlığı Göç İdaresi Başkanlığı'na aittir.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Antalya İkamet İzni (e-İkamet) Danışmanlığı | NOVA Global",
      inLanguage: "tr-TR",
      dateModified: "2026-12-31",
    },
    {
      "@type": "Service",
      name: "Antalya İkamet İzni Dosya Danışmanlığı",
      url: PAGE_URL,
      description:
        "Antalya kısa dönem, öğrenci ve aile ikamet izni başvurularında kapalı mahalle kontrolü, evrak listesi, e-İkamet rehberliği ve 60 günlük uzatma dosya hazırlığı.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Konyaaltı", "Muratpaşa", "Alanya", "Kemer", "Türkiye"],
      serviceType: "İkamet İzni Dosya Hazırlık Danışmanlığı",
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
      h1="Antalya İkamet İzni (Oturma İzni) Dosya Danışmanlığı"
      lead="Kısa dönem, tapu, öğrenci, aile ve uzatma ikamet izni başvurularınızda kapalı mahalle kontrolü, sağlık sigortası, noter onaylı adres belgeleri ve e-İkamet randevu dosyanızı eksiksiz hazırlıyoruz."
      whatsappText="Merhaba, Antalya ikamet izni (oturma izni) dosya danışmanlığı hakkında bilgi almak istiyorum."
      scopeTitle="Hangi başvurularda destek sunuyoruz?"
      scopeSubtitle="6458 sayılı Kanun kapsamındaki bireysel başvurularda güncel mevzuata uygun dosya düzeni ve evrak kontrolü sağlıyoruz."
      scopeItems={[
        {
          title: "Kısa Dönem ve Tapu",
          desc: "İlk başvuru ve uzatma dosyalarında açık mahalle teyidi, noter onaylı kira veya tapu belgeleri ile finansal evrak kontrolü.",
        },
        {
          title: "Öğrenci İkamet İzni",
          desc: "Üniversite ve TÖMER/dil okulu öğrencilerinin kayıt belgeleri, GSS/özel sağlık sigortası ve e-İkamet dosya düzeni.",
        },
        {
          title: "Aile İkamet İzni",
          desc: "Destekleyici gelir, SGK, adli sicil ve apostilli nüfus/evlilik belgelerinin mevzuata uygun dosya sırasıyla hazırlanması.",
        },
        {
          title: "60 Günlük Uzatma Dosyası",
          desc: "Kart bitişine 60 gün kala yenileme takvimi, güncel yerleşim yeri kaydı, kesintisiz sigorta ve başvuru klasörü.",
        },
      ]}
      extraSectionTitle="Antalya e-İkamet başvurusu öncesi temel kontrol noktaları"
      extraSectionSubtitle="Antalya İl Göç İdaresi başvurularında dosya reddi veya eksik evrak uyarısına en sık yol açan 4 ana kontrol başlığı:"
      extraBlocks={[
        {
          heading: "Kapalı Mahalleler",
          items: [
            "Konyaaltı: Liman, Hurma, Sarısu",
            "Alanya: Mahmutlar, Kestel, Avsallar, Kargıcak",
            "Muratpaşa: Topçular · Döşemealtı: AOSB 2-3",
            "Kira öncesi YİMER 157 / e-İkamet teyidi",
          ],
        },
        {
          heading: "Pasaport ve Süre",
          items: [
            "Talep edilen süreden +60 gün pasaport geçerliliği",
            "Uzatmada kart bitişinden önceki 60 gün penceresi",
            "Vize veya muafiyet süresi dolmadan e-İkamet kaydı",
          ],
        },
        {
          heading: "Temel İlk Başvuru",
          items: [
            "Noter onaylı kira kontratı veya güncel tapu/DASK",
            "Süreyi kapsayan yabancı sağlık sigortası poliçesi",
            "4 biyometrik fotoğraf, gelir/banka dökümü, harç makbuzu",
          ],
        },
        {
          heading: "Uzatma ve Adres",
          items: [
            "e-Devlet / Nüfus Müdürlüğü yerleşim yeri belgesi",
            "Önceki poliçeyle boşluksuz yenilenmiş sigorta",
            "Mevcut ikamet kartı fotokopisi ve uzatma formu",
          ],
        },
      ]}
      processTitle="Danışmanlık süreci nasıl ilerler?"
      processSteps={[
        {
          title: "Ön Değerlendirme",
          desc: "Başvuru türünüz, pasaport geçerliliğiniz, mevcut vize veya kart süreniz ve adres uygunluğunuz incelenir.",
        },
        {
          title: "Evrak Listesi Hazırlığı",
          desc: "Durumunuza özel güncel belge listesi paylaşılır ve eksik evraklar randevu öncesi belirlenir.",
        },
        {
          title: "Dosya ve Form Kontrolü",
          desc: "e-İkamet formundaki bilgiler ile kira/tapu, sigorta ve gelir belgeleriniz birebir karşılaştırılır.",
        },
        {
          title: "Randevu Dosyası Teslimi",
          desc: "Resmi harç ödeme adımları ve randevu gününde sunacağınız düzenli dosya teslim edilir.",
        },
      ]}
      faqs={faqs}
      legalNote="NOVA Global yalnızca ikamet izni başvuru dosyası hazırlık ve süreç danışmanlığı sunar. Nihai değerlendirme ve onay yetkisi münhasıran T.C. İçişleri Bakanlığı Göç İdaresi Başkanlığı'na aittir; onay garantisi ve 1136 sayılı Kanun kapsamında hukuki temsil sunulmaz."
      relatedLinks={[
        { label: "Antalya Kapalı Mahalleler Rehberi", href: "/antalya-kapali-mahalleler-ikamet-izni" },
        { label: "Antalya İkamet İzni Uzatma (60 Gün)", href: "/antalya-ikamet-izni-uzatma" },
        { label: "Antalya Residence Permit (English)", href: "/en/antalya-residence-permit" },
        { label: "ВНЖ в Анталии / Икамет (Русский)", href: "/ru/vnzh-v-antalii" },
        { label: "Çalışma İzni Dosya Danışmanlığı (6735)", href: "/calisma-izni-dosya-danismanligi" },
        { label: "Yurt Dışı Öğrenci Vizesi Danışmanlığı", href: "/ogrenci-vizesi-danismanligi" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
