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
  title: "Antalya İkamet, Çalışma İzni ve Saha Operasyonu | NOVA Global",
  description:
    "Antalya'da ikamet izni (e-İkamet), 6735 çalışma izni, öğrenci vizesi dosya danışmanlığı (TR/EN/RU) ve sözleşmeli otel-fabrika saha operasyonları.",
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
    "antalya ikamet izni danışmanlığı",
    "antalya oturma izni e-ikamet",
    "antalya çalışma izni dosya danışmanlığı",
    "yurt dışı öğrenci vizesi danışmanlığı",
    "antalya residence permit advisory",
    "внж в анталии икамет",
    "antalya otel restoran kat hizmetleri operasyonu",
    "antalya fabrika paketleme saha operasyonu",
    "antalya otel animasyon sahne şovları",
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
    title: "Antalya İkamet, Çalışma İzni ve Saha Operasyonu | NOVA Global",
    description:
      "Antalya'da ikamet izni (e-İkamet), 6735 çalışma izni, öğrenci vizesi dosya danışmanlığı (TR/EN/RU) ve sözleşmeli otel-fabrika saha operasyonları.",
    siteName: "NOVA GLOBAL",
    images: [
      {
        url: "/images/nova-hero-service.jpg",
        width: 1200,
        height: 675,
        alt: "NOVA GLOBAL Antalya Saha Operasyonu ve İzin, Vize Danışmanlığı",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Antalya İkamet, Çalışma İzni ve Saha Operasyonu | NOVA Global",
    description:
      "Antalya'da ikamet izni (e-İkamet), 6735 çalışma izni, öğrenci vizesi dosya danışmanlığı (TR/EN/RU) ve sözleşmeli otel-fabrika saha operasyonları.",
    images: ["/images/nova-hero-service.jpg"],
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
      sameAs: ["https://instagram.com/novaofisss", "https://novadigital.com.tr"],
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
        availableLanguage: ["Turkish", "English", "Russian"],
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
      knowsLanguage: ["tr", "en", "ru"],
      sameAs: ["https://instagram.com/novaofisss", "https://novadigital.com.tr"],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:00",
          closes: "18:30",
        },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Antalya",
        addressRegion: "Antalya",
        addressCountry: "TR",
      },
      areaServed: ["Antalya", "Konyaaltı", "Muratpaşa", "Belek", "Kundu", "Kemer", "Alanya", "Bodrum", "Marmaris", "Türkiye"],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.novaorganizasyon7.com.tr/#website",
      url: "https://www.novaorganizasyon7.com.tr",
      name: "NOVA GLOBAL",
      publisher: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      inLanguage: ["tr-TR", "en-US", "ru-RU"],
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
