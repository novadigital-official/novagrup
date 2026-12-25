import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RegionTicker from "@/components/RegionTicker";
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
        text: "Hayır. NOVA Global, 4904 sayılı Kanun kapsamında Özel İstihdam Bürosu değildir; iş arayanlara iş bulma veya işverenlere işçi aracılığı faaliyeti yürütmez. Faaliyetlerimiz kendi saha ekibimizle üstlendiğimiz otel ve fabrika operasyon hizmetleri (hizmet alımı), otel sahne/animasyon prodüksiyonu ile çalışma izni, ikamet izni, öğrenci vizesi ve teşvik dosya danışmanlığı ile sınırlıdır.",
      },
    },
    {
      "@type": "Question",
      name: "Otel restoran servisi, kat hizmetleri, animasyon ve fabrika operasyonu nasıl yürütülür?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "İşletmenin sezon, akşam programı veya vardiya takvimine göre yapılacak iş kalemleri yazılı sözleşmeyle netleştirilir. Operasyon, NOVA Global'in kendi saha ekibi ve sabit proje sorumlusu tarafından bağımsız hizmet alımı modeliyle yürütülür ve resmi fatura ile belgelenir.",
      },
    },
    {
      "@type": "Question",
      name: "Antalya ikamet izni (oturma izni) ve öğrenci vizesi danışmanlığı neleri kapsar?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Kısa dönem, öğrenci ve aile ikamet izni (e-İkamet) ile yurt dışı üniversite/dil okulu öğrenci vizesi başvurularında güncel evrak listesinin çıkarılması, dosya düzeninin kontrolü ve randevu sürecinde rehberlik sağlanır. Nihai değerlendirme ve onay yetkisi yalnızca ilgili konsolosluklara ve Göç İdaresi Başkanlığı'na aittir; onay garantisi veya avukatlık temsili sunulmaz.",
      },
    },
    {
      "@type": "Question",
      name: "Çalışma izni dosya danışmanlığında hangi aşamaları takip ediyorsunuz?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "6735 sayılı Uluslararası İşgücü Kanunu kapsamında işyerinin mevcut yabancı çalışanları için istihdam ve ödenmiş sermaye kriterlerinin ön kontrolü, ilk başvuru veya süre uzatma evraklarının hazırlanması ve e-İzin sistemine uygun dosya düzeni konusunda rehberlik sunuyoruz. Nihai karar yetkisi Çalışma ve Sosyal Güvenlik Bakanlığı'na aittir.",
      },
    },
    {
      "@type": "Question",
      name: "Hangi il ve ilçelerde hizmet veriyorsunuz?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Merkezimiz Antalya'dadır. Saha operasyonları ve otel animasyon prodüksiyonlarında Antalya Merkez, Belek, Kundu, Lara, Kemer, Manavgat, Alanya, Antalya Organize Sanayi Bölgesi (OSB) ile Ege'de Bodrum, Marmaris ve Fethiye'ye hizmet veriyoruz. İzin, vize ve teşvik dosya danışmanlığında Türkiye geneli çevrimiçi ve yüz yüze destek sağlıyoruz.",
      },
    },
    {
      "@type": "Question",
      name: "Teklif ve ön değerlendirme için ne kadar bekleriz?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Form, telefon (0507 087 17 89) veya WhatsApp üzerinden ulaştığınızda aynı iş günü içinde dönüş yapıyor ve kapsam netleştikten sonra yazılı teklif iletiyoruz.",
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
        <RegionTicker />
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
