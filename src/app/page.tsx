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
      name: "NOVA Global bir Özel İstihdam Bürosu mudur veya işçi aracılığı yapar mı?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Hayır. NOVA Global 4904 sayılı Kanun kapsamında Özel İstihdam Bürosu değildir; iş arayanlara iş bulma veya işverenlere işçi aracılığı faaliyeti yürütmez. Faaliyetlerimiz kendi saha ekibimizle üstlendiğimiz otel/tesis operasyon hizmetleri (kat hizmetleri, temizlik, banket, kongre) ile izin, vize ve teşvik dosya danışmanlığı ile sınırlıdır.",
      },
    },
    {
      "@type": "Question",
      name: "Otel kat hizmetleri ve tesis operasyon hizmeti nasıl yürütülür?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Otel veya tesisin oda sayısı, genel alan metrajı ve sezon yoğunluğuna göre hizmet kapsamı belirlenir. Temizlik ve operasyon süreci, NOVA Global'in kendi saha ekibi, ekipmanı ve sabit saha sorumlusu ile hizmet alımı sözleşmesi kapsamında yürütülür ve faturalandırılır.",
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

