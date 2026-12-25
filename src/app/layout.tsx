import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || "G-8Q9GMZWFK6";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NOVA GLOBAL | Otel, Fabrika Operasyonu & İzin, Vize Danışmanlığı",
  description:
    "Antalya ve Ege otellerinde restoran, kat hizmetleri, animasyon şovları ve fabrika operasyonları; çalışma izni, ikamet ve öğrenci vizesi dosya danışmanlığı.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
  keywords: [
    "antalya otel kat hizmetleri temizlik operasyonu",
    "antalya otel animasyon sahne şovları canlı müzik",
    "otel tesis hizmet alımı antalya",
    "antalya fabrika paketleme saha operasyonu",
    "antalya çalışma izni dosya danışmanlığı",
    "antalya ikamet izni danışmanlığı",
    "öğrenci vizesi başvuru dosyası danışmanlığı",
    "otel banket kongre organizasyonu antalya",
    "kosgeb sgk devlet teşvik danışmanlığı antalya",
    "nova global antalya",
  ],
  authors: [{ name: "NOVA GLOBAL", url: "https://www.novaorganizasyon7.com.tr" }],
  creator: "NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ",
  metadataBase: new URL("https://www.novaorganizasyon7.com.tr"),
  alternates: {
    canonical: "https://www.novaorganizasyon7.com.tr",
  },
  verification: {
    google: "fR8NTGZT48RtZOrNp-z6DJl1H_eieUF7__6y7cIq4LU",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://www.novaorganizasyon7.com.tr",
    title: "NOVA GLOBAL | Otel, Fabrika Operasyonu & İzin, Vize Danışmanlığı",
    description:
      "Antalya ve Ege otellerinde restoran, kat hizmetleri, animasyon şovları ve fabrika operasyonları; çalışma izni, ikamet ve öğrenci vizesi dosya danışmanlığı.",
    siteName: "NOVA GLOBAL",
    images: [
      {
        url: "/images/nova-hero-service.jpg",
        width: 1200,
        height: 675,
        alt: "NOVA GLOBAL Antalya Otel Restoran, Fabrika Operasyonu ve İzin Danışmanlığı",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVA GLOBAL | Otel, Fabrika Operasyonu & İzin, Vize Danışmanlığı",
    description:
      "Antalya ve Ege otellerinde restoran, kat hizmetleri, animasyon şovları ve fabrika operasyonları; çalışma izni, ikamet ve öğrenci vizesi dosya danışmanlığı.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.novaorganizasyon7.com.tr/#organization",
      name: "NOVA GLOBAL",
      legalName: "NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ",
      url: "https://www.novaorganizasyon7.com.tr",
      logo: "https://www.novaorganizasyon7.com.tr/images/nova-emblem.jpg",
      telephone: "+905070871789",
      email: "iknovaofis@gmail.com",
      parentOrganization: {
        "@type": "Organization",
        "@id": "https://novadigital.com.tr/#organization",
        name: "NOVA GLOBAL",
        legalName: "NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ",
        url: "https://novadigital.com.tr",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+905070871789",
        contactType: "customer service",
        availableLanguage: ["Turkish", "English"],
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://www.novaorganizasyon7.com.tr/#localbusiness",
      name: "NOVA GLOBAL Antalya",
      image: "https://www.novaorganizasyon7.com.tr/images/nova-hero-service.jpg",
      url: "https://www.novaorganizasyon7.com.tr",
      telephone: "+905070871789",
      email: "iknovaofis@gmail.com",
      priceRange: "₺₺₺",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Antalya",
        addressRegion: "Antalya",
        addressCountry: "TR",
      },
      areaServed: ["Antalya", "Belek", "Kundu", "Kemer", "Alanya", "Bodrum", "Marmaris", "Türkiye"],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.novaorganizasyon7.com.tr/#website",
      url: "https://www.novaorganizasyon7.com.tr",
      name: "NOVA GLOBAL",
      publisher: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      inLanguage: ["tr-TR", "en-US"],
    },
    {
      "@type": "Service",
      name: "Otel Kat Hizmetleri ve Tesis Temizlik Operasyonu",
      description:
        "Antalya ve Ege otelleri için kendi saha ekibimiz, ekipmanımız ve sorumlumuzla oda ve genel alan temizlik operasyonu.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Belek", "Kemer", "Alanya", "Bodrum", "Marmaris"],
      serviceType: "Otel ve Tesis Operasyon Hizmetleri",
    },
    {
      "@type": "Service",
      name: "Banket, Gala ve Kongre Operasyon Yönetimi",
      description:
        "Otel davetleri, kongre, lansman ve gala organizasyonlarında salon kurulumu ve servis akışı yönetimi.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Türkiye"],
      serviceType: "Kurumsal Etkinlik ve Banket Operasyonu",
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
      name: "Otel Animasyon, Sahne Şovları ve Canlı Müzik Prodüksiyonu",
      description:
        "Antalya ve Ege 5 yıldızlı resort otelleri için profesyonel dans revüleri, akrobasi, canlı müzik ve sezonluk akşam sahne şovları prodüksiyon yönetimi.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Belek", "Kemer", "Alanya", "Bodrum", "Marmaris"],
      serviceType: "Otel Animasyon ve Sahne Prodüksiyonu",
    },
    {
      "@type": "Service",
      name: "Devlet Destekleri ve Teşvik Danışmanlığı",
      description:
        "SGK prim teşvikleri, KOSGEB hibe başvuruları ve Ticaret Bakanlığı ihracat ile fuar desteği dosya yönetimi.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Türkiye"],
      serviceType: "Devlet Teşvikleri Danışmanlığı",
    },
    {
      "@type": "Service",
      name: "İkamet İzni, Öğrenci Vizesi ve Çalışma İzni Dosya Danışmanlığı",
      description:
        "Kısa dönem ve öğrenci ikamet izni, yurt dışı öğrenci vizesi ile mevcut çalışanlar için çalışma izni başvuru dosyası hazırlık ve randevu rehberliği.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Türkiye"],
      serviceType: "İkamet, Öğrenci Vizesi ve Çalışma İzni Dosya Danışmanlığı",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="nova-ga4" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', { page_path: window.location.pathname });
          `}
        </Script>
      </head>
      <body className={`${inter.variable} ${jakarta.variable} antialiased selection:bg-[#5B0810] selection:text-white`}>
        <LanguageProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
