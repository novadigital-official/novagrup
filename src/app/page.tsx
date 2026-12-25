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

const homeFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "NOVA Global bir Özel İstihdam Bürosu mudur veya işçi temini yapar mı?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Hayır. NOVA Global 4904 sayılı Kanun kapsamında Özel İstihdam Bürosu değildir; iş arayanlara iş bulma veya işverenlere işçi aracılığı faaliyeti yürütmez. Faaliyetlerimiz sahne prodüksiyonu, etkinlik yönetimi, tanımlı kapsamda tesis hizmetleri ve kurumsal danışmanlık ile sınırlıdır.",
      },
    },
    {
      "@type": "Question",
      name: "Otel sahne şovları ve canlı müzik programları nasıl planlanır?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Otelinizin haftalık veya sezonluk akşam programına göre dans grupları, akrobasi, lobi canlı müzik ve DJ performansları tek prodüksiyon sözleşmesi kapsamında planlanır ve faturalandırılır.",
      },
    },
    {
      "@type": "Question",
      name: "Devlet teşvikleri ve hibe danışmanlığı hangi alanları kapsar?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "İşletmenizin mevcut SGK prim teşvikleri, KOSGEB programları ve Ticaret Bakanlığı fuar ve ihracat desteklerinden yararlanma uygunluğu analiz edilir ve resmi başvuru dosyaları hazırlanır.",
      },
    },
    {
      "@type": "Question",
      name: "İkamet izni, öğrenci vizesi ve çalışma izni danışmanlığı neleri kapsar?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Başvuru türüne göre gerekli evrak listesinin çıkarılması, dosya düzeninin kontrolü ve resmi randevu sürecinde rehberlik hizmetini kapsar. Nihai değerlendirme ve onay yetkisi yalnızca ilgili konsolosluklara, Göç İdaresi Başkanlığı'na ve Çalışma ve Sosyal Güvenlik Bakanlığı'na aittir; onay garantisi, iş bulma aracılığı veya avukatlık temsili sunulmaz.",
      },
    },
    {
      "@type": "Question",
      name: "Hizmetleriniz hangi bölgelerde sunulmaktadır?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Merkezimiz Antalya olmak üzere Belek, Kundu, Lara, Kemer, Manavgat, Alanya ve Ege bölgesindeki otel ve kurumsal tesislere hizmet veriyoruz.",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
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

