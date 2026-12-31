import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Services from "@/components/Services";
import Workflow from "@/components/Workflow";
import WhyUs from "@/components/WhyUs";
import Faq from "@/components/Faq";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Antalya İkamet İzni (e-İkamet) Dosya Danışmanlığı",
      description:
        "Antalya kısa dönem, tapu, aile ve öğrenci ikamet izni ilk başvuru, 60 günlük süre uzatma ve kapalı mahalle kontrol rehberliği (TR/EN/RU).",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Konyaaltı", "Muratpaşa", "Alanya", "Türkiye"],
      serviceType: "İkamet İzni Dosya Danışmanlığı",
      url: "https://www.novaorganizasyon7.com.tr/antalya-ikamet-izni-danismanligi",
    },
    {
      "@type": "Service",
      name: "İşveren Çalışma İzni (6735) Dosya Danışmanlığı",
      description:
        "6735 sayılı kanun kapsamında 5 Türk çalışan ve mali kriter kontrolü, e-İzin başvuru dosyası hazırlığı ve SGK/KOSGEB teşvik rehberliği.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Türkiye"],
      serviceType: "Çalışma İzni Dosya Danışmanlığı",
      url: "https://www.novaorganizasyon7.com.tr/calisma-izni-dosya-danismanligi",
    },
    {
      "@type": "Service",
      name: "Türkiye Öğrenci Vizesi ve Özel Üniversite Dosya Danışmanlığı",
      description:
        "Türkiye'deki özel (vakıf) üniversitelerde ön lisans, lisans, yüksek lisans ve TÖMER eğitimi için kabul mektubu, öğrenci vizesi ve öğrenci e-İkamet dosya hazırlığı.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Türkiye"],
      serviceType: "Öğrenci Vizesi Dosya Danışmanlığı",
      url: "https://www.novaorganizasyon7.com.tr/ogrenci-vizesi-danismanligi",
    },
    {
      "@type": "Service",
      name: "Otel Restoran, Banket ve Kat Hizmetleri Operasyonu",
      description:
        "Antalya ve Ege otelleri için kendi saha ekibimiz ve sorumlumuzla restoran, banket ve kat temizliği operasyon yönetimi.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Belek", "Kemer", "Alanya", "Bodrum", "Marmaris"],
      serviceType: "Otel ve Tesis Operasyon Hizmetleri",
    },
    {
      "@type": "Service",
      name: "Fabrika, Paketleme ve Depo Saha Operasyonu",
      description:
        "Antalya OSB ve sanayi tesislerinde paketleme, ayrıştırma ve vardiya uyumlu yardımcı saha operasyon hizmetleri.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Antalya OSB", "Türkiye"],
      serviceType: "Fabrika ve Tesis Saha Operasyonu",
    },
    {
      "@type": "Service",
      name: "Otel Animasyon, Sahne Şovları ve Kongre Koordinasyonu",
      description:
        "Antalya ve Ege resort otelleri için akşam sahne şovları, canlı müzik prodüksiyonu ve ANFAŞ/otel kongre salon koordinasyonu.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Belek", "Kemer", "Alanya", "Bodrum", "Marmaris"],
      serviceType: "Otel Animasyon ve Kongre Organizasyonu",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Antalya ikamet izni (oturma izni) başvurusunda nelere dikkat edilmelidir?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Antalya’da Konyaaltı (Liman, Hurma, Sarısu), Alanya (Mahmutlar, Kestel, Avsallar, Kargıcak), Muratpaşa (Topçular) ve Döşemealtı (AOSB 2-3. Kısım) mahalleleri yeni ikamet başvurularına kapalıdır. Göç İdaresi listeyi güncelleyebileceğinden kira kontratı veya başvuru öncesi adresin uygunluğu e-İkamet ve YİMER 157 üzerinden teyit edilmeli; pasaport geçerliliği, sağlık sigortası ve gelir belgeleri eksiksiz hazırlanmalıdır.",
          },
        },
        {
          "@type": "Question",
          name: "İşveren çalışma izni (6735) için temel şartlar nelerdir?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "6735 sayılı kanun kapsamında genel kural olarak her yabancı çalışan için işyerinde en az 5 Türk vatandaşının istihdam edilmesi gerekir. Ayrıca şirketin en az 500.000 TL ödenmiş sermayeye (veya faal şirketlerde 8.000.000 TL net satış ya da 150.000 USD ihracata) sahip olması aranır. Dosya öncesi şirket uygunluk kontrolü yapıp e-İzin başvuru evraklarını eksiksiz hazırlıyoruz.",
          },
        },
        {
          "@type": "Question",
          name: "Türkiye’deki özel üniversiteler için öğrenci vizesi dosyası nasıl hazırlanır?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Türkiye’deki özel (vakıf) üniversiteden şartlı veya kesin kabul mektubu (Acceptance Letter) ve ön ödeme dekontu alındıktan sonra ilgili ülkedeki T.C. dış temsilciliği öğrenci vizesi evrakları ile Türkiye’ye giriş sonrası öğrenci ikamet izni (e-İkamet), sağlık sigortası ve yurt/adres belgeleri tek tek kontrol edilerek hazırlanır.",
          },
        },
        {
          "@type": "Question",
          name: "Otel ve fabrika operasyon hizmetleriniz nasıl yürütülür?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "İşletmenin sezon, gala, animasyon veya vardiya takvimine göre iş kapsamı yazılı sözleşmeyle belirlenir. Operasyon, NOVA Global’in kendi saha ekibi ve sabit proje sorumlusu tarafından sözleşmeli hizmet modeliyle yürütülür ve resmi fatura ile belgelenir.",
          },
        },
        {
          "@type": "Question",
          name: "Hangi bölgelerde ve dillerde hizmet veriyorsunuz?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Saha operasyonları ve otel animasyonlarında Antalya Merkez, Belek, Kundu, Lara, Kemer, Manavgat, Alanya, Antalya OSB ile Bodrum, Marmaris ve Fethiye’ye hizmet veriyoruz. İkamet, çalışma izni ve öğrenci vizesi dosya danışmanlığında Türkçe, İngilizce ve Rusça destek sağlıyoruz.",
          },
        },
        {
          "@type": "Question",
          name: "Ön değerlendirme ve teklif ne kadar sürede iletilir?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Form, telefon (+90 507 087 17 89) veya WhatsApp üzerinden ulaştığınızda aynı iş günü içinde dönüş yapıyor, kapsam netleştikten sonra yazılı teklifimizi paylaşıyoruz.",
          },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <Services />
        <Workflow />
        <WhyUs />
        <Faq />
        <ContactCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
