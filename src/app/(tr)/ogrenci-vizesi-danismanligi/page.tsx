import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/ogrenci-vizesi-danismanligi";

export const metadata: Metadata = {
  title: "Türkiye Öğrenci Vizesi ve Özel Üniversite | NOVA Global",
  description:
    "Türkiye'deki özel üniversitelerde ön lisans, lisans ve yüksek lisans için kabul mektubu, öğrenci vizesi ve öğrenci ikamet izni (e-İkamet) dosya danışmanlığı.",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      tr: PAGE_URL,
      en: "https://www.novaorganizasyon7.com.tr/en/turkey-student-visa-private-universities",
      ru: "https://www.novaorganizasyon7.com.tr/ru/studencheskaya-viza-turtsiya",
      "x-default": PAGE_URL,
    },
  },
  openGraph: {
    title: "Türkiye Öğrenci Vizesi ve Özel Üniversite | NOVA Global",
    description:
      "Türkiye'deki özel (vakıf) üniversitelere kabul sonrası öğrenci vizesi ve öğrenci ikamet izni (e-İkamet) dosya hazırlık danışmanlığı.",
    url: PAGE_URL,
    siteName: "NOVA Global",
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/images/og-student-visa.jpg",
        width: 1200,
        height: 630,
        alt: "Türkiye Öğrenci Vizesi ve Özel Üniversite Danışmanlığı | NOVA Global",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Türkiye Öğrenci Vizesi ve Özel Üniversite | NOVA Global",
    description:
      "Türkiye'deki özel üniversitelere kabul, öğrenci vizesi ve öğrenci e-İkamet dosya danışmanlığı (TR/EN/RU).",
    images: ["/images/og-student-visa.jpg"],
  },
};

const faqs = [
  {
    q: "Türkiye'deki özel üniversiteler için öğrenci vizesi danışmanlığı neleri kapsar?",
    a: "Türkiye'de ön lisans, lisans, yüksek lisans veya TÖMER hazırlık okumak isteyen yabancı öğrencilerin özel (vakıf) üniversiteden şartlı/kesin kabul mektubu alması, T.C. dış temsilciliği öğrenci vizesi dosyası ve Türkiye'ye giriş sonrası öğrenci ikamet izni (e-İkamet) dosya düzeni süreçlerinde rehberlik sunuyoruz.",
  },
  {
    q: "Kabul mektubu geldikten sonra hangi aşamalar izlenir?",
    a: "Üniversiteden resmi kabul mektubu (Acceptance Letter) ve ön ödeme dekontu alındıktan sonra hedef ülkedeki T.C. konsolosluğu üzerinden eğitim vizesi başvurusu yapılır. Öğrenci Türkiye'ye giriş yapıp kesin kaydını tamamladığında öğrenci ikamet izni (e-İkamet) dosyası hazırlanır.",
  },
  {
    q: "Özel üniversitelerde TÖMER / Türkçe hazırlık için de başvuru yapılır mı?",
    a: "Evet. Türkiye'deki özel üniversitelere bağlı Türkçe hazırlık (TÖMER) ve İngilizce hazırlık programlarının kabul sonrası vize ve öğrenci ikamet izni evrak listeleri program süresine göre planlanır.",
  },
  {
    q: "Okul ücretleri, harçlar ve vize onay yetkisi nasıl işler?",
    a: "Tüm üniversite öğrenim ücretleri doğrudan ilgili üniversitenin resmi banka hesaplarına, konsolosluk vize harçları ve ikamet kart bedelleri ise doğrudan resmi kurumlara ödenir. Kabul kararı üniversiteye, vize ve ikamet onayı yalnızca ilgili T.C. kamu kurumlarına aittir.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Türkiye Öğrenci Vizesi ve Özel Üniversite | NOVA Global",
      inLanguage: "tr-TR",
      dateModified: "2026-12-31",
    },
    {
      "@type": "Service",
      name: "Türkiye Öğrenci Vizesi ve Özel Üniversite Dosya Danışmanlığı",
      url: PAGE_URL,
      description:
        "Türkiye'deki özel (vakıf) üniversitelerde eğitim alacak yabancı öğrenciler için kabul mektubu, öğrenci vizesi ve öğrenci ikamet izni (e-İkamet) dosya hazırlık danışmanlığı.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "İstanbul", "Ankara", "İzmir", "Türkiye"],
      serviceType: "Türkiye Öğrenci Vizesi ve Özel Üniversite Danışmanlığı",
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
        { "@type": "ListItem", position: 2, name: "Türkiye Öğrenci Vizesi", item: PAGE_URL },
      ],
    },
  ],
};

export default function OgrenciVizesiPage() {
  return (
    <AdvisoryLandingPage
      lang="tr"
      wizardTopic="ogrenci"
      breadcrumbLabel="Türkiye Öğrenci Vizesi ve Özel Üniversite"
      h1="Türkiye Öğrenci Vizesi ve Özel Üniversite Dosya Danışmanlığı"
      lead="Türkiye'deki özel (vakıf) üniversitelerde ön lisans, lisans, yüksek lisans veya TÖMER hazırlık okumak isteyen yabancı öğrenciler için kabul mektubu, T.C. konsolosluğu öğrenci vizesi ve giriş sonrası öğrenci ikamet izni (e-İkamet) dosyalarını eksiksiz hazırlamanıza rehberlik ediyoruz."
      whatsappText="Merhaba, Türkiye'deki özel üniversiteler için öğrenci vizesi ve öğrenci ikamet izni dosya danışmanlığı hakkında bilgi almak istiyorum."
      scopeTitle="Dosya hazırlığında neler yapıyoruz?"
      scopeSubtitle="Kayıt ve vize sürecinin eksik belge nedeniyle aksamaması için okul kabulünden öğrenci ikamet kartına kadar tüm adımları kontrol ediyoruz."
      scopeItems={[
        {
          title: "Özel Üniversite Kabul Dosyası",
          desc: "Ön lisans, lisans, yüksek lisans ve hazırlık programları için diploma, transkript ve kabul mektubu başvuru dosyası düzeni.",
        },
        {
          title: "Öğrenci Vizesi (T.C. Konsolosluğu)",
          desc: "Kabul mektubu ve depozito dekontu sonrası ilgili ülkedeki T.C. dış temsilciliği öğrenci vizesi evrak kontrolü.",
        },
        {
          title: "Öğrenci İkamet İzni (e-İkamet)",
          desc: "Türkiye'ye giriş ve kesin kayıt sonrasında öğrenci belgesi, yurt/adres, GSS veya özel sağlık sigortası ile e-İkamet klasörü.",
        },
        {
          title: "Denklik ve Tercüme Rehberliği",
          desc: "Lise/üniversite diplomaları, apostil, yeminli tercüme ve 18 yaş altı öğrenciler için muvafakatname kontrol listesi.",
        },
      ]}
      extraSectionTitle="Türkiye’de Öğrenci Vizesi ve Özel Üniversite Temel Bilgiler (2026)"
      extraSectionSubtitle="Yabancı öğrencilerin Türkiye’deki özel (vakıf) üniversitelere kabul, vize ve öğrenci ikamet izni sürecinde bilmesi gereken 4 ana başlık:"
      extraBlocks={[
        {
          heading: "Kabul Aşaması",
          items: [
            "Özel üniversite şartlı/kesin kabul mektubu",
            "Pasaport, diploma ve transkript tercümesi",
            "Varsa dil yeterlilik veya hazırlık seçimi",
          ],
        },
        {
          heading: "Öğrenci Vizesi",
          items: [
            "Kabul mektubu + öğrenim ücreti ön dekontu",
            "T.C. dış temsilciliği randevu dosyası",
            "Finansal destek ve sağlık sigortası beyanı",
          ],
        },
        {
          heading: "Giriş ve e-İkamet",
          items: [
            "Kesin kayıt sonrası aktif öğrenci belgesi",
            "Yurt yazısı veya noter onaylı adres kaydı",
            "GSS veya özel yabancı sağlık sigortası",
          ],
        },
        {
          heading: "Önemli Sınırlar",
          items: [
            "Okul ücreti doğrudan üniversiteye ödenir",
            "Harçlar yalnızca resmi kamu kanallarına yatar",
            "18 yaş altı için apostilli muvafakatname",
          ],
        },
      ]}
      processTitle="Başvuru süreci nasıl ilerler?"
      processSteps={[
        {
          title: "Program ve Evrak Kontrolü",
          desc: "Hedef özel üniversite bölümü, mezuniyet belgeleri ve dil hazırlık ihtiyacınız incelenir.",
        },
        {
          title: "Kabul Mektubu Dosyası",
          desc: "Şartlı/kesin kabul başvurusu için gerekli tercüme ve akademik belgeler eksiksiz derlenir.",
        },
        {
          title: "Konsolosluk Vize Dosyası",
          desc: "Kabul mektubu ve resmi dekontlarla T.C. dış temsilciliği eğitim vizesi klasörü hazırlanır.",
        },
        {
          title: "Türkiye İkamet Geçişi",
          desc: "Kesin kayıt sonrası öğrenci ikamet izni (e-İkamet) ve sağlık sigortası dosyası tamamlanır.",
        },
      ]}
      faqs={faqs}
      legalNote="NOVA Global yalnızca Türkiye'deki özel üniversiteler için başvuru dosyası, öğrenci vizesi ve öğrenci ikamet izni hazırlık danışmanlığı sunar. Okul kabul kararı ilgili üniversiteye, vize ve ikamet onayı yalnızca T.C. resmi kurumlarına aittir; onay garantisi ve 1136 sayılı Kanun kapsamında hukuki temsil sunulmaz."
      relatedLinks={[
        { label: "Türkiye Öğrenci Vizesi Evrak Listesi", href: "/turkiye-ogrenci-vizesi-evrak-listesi" },
        { label: "Turkey Student Visa (English)", href: "/en/turkey-student-visa-private-universities" },
        { label: "Студенческая виза в Турцию (Русский)", href: "/ru/studencheskaya-viza-turtsiya" },
        { label: "Antalya İkamet İzni Danışmanlığı", href: "/antalya-ikamet-izni-danismanligi" },
        { label: "Çalışma İzni Dosya Danışmanlığı (6735)", href: "/calisma-izni-dosya-danismanligi" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
