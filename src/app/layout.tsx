import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || "G-8Q9GMZWFK6";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NOVA GLOBAL | Otel Sahne Prodüksiyon & Kurumsal Etkinlik",
  description:
    "Antalya ve Ege bölgesindeki otel ve tesisler için sahne şovları, canlı müzik prodüksiyonu, kongre etkinlik yönetimi, tesis hizmetleri ve teşvik danışmanlığı.",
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
    "antalya otel sahne şovları dans grupları canlı müzik",
    "antalya kongre fuar etkinlik yönetimi",
    "kurumsal gala banket organizasyonu antalya",
    "otel genel alan temizlik hizmetleri",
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
    title: "NOVA GLOBAL | Otel Sahne Prodüksiyon & Kurumsal Etkinlik",
    description:
      "Antalya ve Ege otelleri için sahne şovları, canlı müzik prodüksiyonu, kongre etkinlik yönetimi, tesis hizmetleri ve teşvik danışmanlığı.",
    siteName: "NOVA GLOBAL",
    images: [
      {
        url: "/images/hotel-animation-concert.jpg",
        width: 1200,
        height: 630,
        alt: "NOVA GLOBAL Otel Sahne Prodüksiyon ve Kurumsal Etkinlik",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVA GLOBAL | Otel Sahne Prodüksiyon & Kurumsal Etkinlik",
    description:
      "Antalya ve Ege otelleri için sahne prodüksiyonu, kurumsal etkinlik yönetimi, tesis hizmetleri ve teşvik danışmanlığı.",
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
      image: "https://www.novaorganizasyon7.com.tr/images/hotel-animation-concert.jpg",
      url: "https://www.novaorganizasyon7.com.tr",
      telephone: "+905070871789",
      email: "iknovaofis@gmail.com",
      priceRange: "₺₺₺",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Kültür Mah. 3856 Sk. 1. Yeşil Yayla Apt. No:2 İç Kapı No:1",
        addressLocality: "Kepez",
        addressRegion: "Antalya",
        postalCode: "07090",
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
          name: "Hizmetleriniz hangi bölgelerde sunulmaktadır?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Merkezimiz Antalya olmak üzere Belek, Kundu, Lara, Kemer, Manavgat, Alanya ve Ege bölgesindeki otel ve kurumsal tesislere hizmet veriyoruz.",
          },
        },
      ],
    },
    {
      "@type": "Service",
      name: "Otel Sahne Şovları ve Canlı Müzik Prodüksiyonu",
      description:
        "Antalya ve Ege 5 yıldızlı otelleri için dans revüleri, akrobasi, canlı müzik ve sezonluk sahne prodüksiyon yönetimi.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Belek", "Kemer", "Alanya", "Bodrum", "Marmaris"],
      serviceType: "Sahne Prodüksiyon ve Canlı Müzik",
    },
    {
      "@type": "Service",
      name: "Kongre, Fuar ve Kurumsal Etkinlik Yönetimi",
      description:
        "Kongre, lansman, gala ve kurumsal etkinliklerde sahne, karşılama ve salon koordinasyonu.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Türkiye"],
      serviceType: "Kurumsal Etkinlik Yönetimi",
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
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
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
      <body className={`${inter.variable} antialiased selection:bg-[#6B1525] selection:text-white`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
