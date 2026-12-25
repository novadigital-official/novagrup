import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || "G-8Q9GMZWFK6";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NOVA GLOBAL | Uluslararası İşgücü & Sahne Prodüksiyon",
  description:
    "Antalya otel, sanayi ve inşaat projeleri için 6735 uluslararası işgücü koordinasyonu, sahne şovları & canlı müzik ve entegre tesis destek çözümleri.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },
  keywords: [
    "yabancı personel çalışma izni koordinasyonu 6735",
    "inşaat şantiyesi yabancı işgücü nepal sri lanka pakistan",
    "50 milyon tl ciro yabancı istihdam kotası",
    "otel sahne şovları dans grupları canlı müzik 2027",
    "antalya ege resort animasyon sahne prodüksiyon nace 90.20.03",
    "fabrika sanayi uluslararası işgücü tedariki",
    "antalya otel departman işletimi",
    "4857 alt işverenlik entegre tesis destek",
    "nace 70.20.01 idari danışmanlık",
    "nova global antalya",
  ],
  authors: [{ name: "NOVA GLOBAL", url: "https://www.novaorganizasyon7.com.tr" }],
  creator: "NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON DANIŞMANLIK VE LİMİTED ŞİRKETİ",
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
    title: "NOVA GLOBAL | Uluslararası İşgücü, Şantiye & Otel Sahne Prodüksiyon",
    description:
      "Otel, sanayi ve inşaat projeleri için 6735 sayılı Kanun kapsamında uluslararası işgücü koordinasyonu, 2027 sezonu otel sahne şovları & canlı müzik ve entegre tesis destek.",
    siteName: "NOVA GLOBAL",
    images: [
      {
        url: "/images/international-workforce.jpg",
        width: 1200,
        height: 630,
        alt: "NOVA GLOBAL Uluslararası İşgücü ve Sahne Prodüksiyon Çözümleri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVA GLOBAL | Uluslararası İşgücü, Şantiye & Sahne Prodüksiyon",
    description:
      "Otel, sanayi ve inşaat projeleri için 6735 uluslararası işgücü koordinasyonu, 2027 sahne şovları (NACE 90.20.03) ve entegre tesis destek.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.novaorganizasyon7.com.tr/#organization",
      name: "NOVA GLOBAL",
      legalName: "NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON DANIŞMANLIK VE LİMİTED ŞİRKETİ",
      url: "https://www.novaorganizasyon7.com.tr",
      logo: "https://www.novaorganizasyon7.com.tr/images/nova-emblem.jpg",
      telephone: "+905070871789",
      email: "iknovaofis@gmail.com",
      parentOrganization: {
        "@type": "Organization",
        "@id": "https://novadigital.com.tr/#organization",
        name: "NOVA GLOBAL",
        legalName: "NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON DANIŞMANLIK VE LİMİTED ŞİRKETİ",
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
      name: "NOVA GLOBAL Antalya — Uluslararası İşgücü & Sahne Prodüksiyon",
      image: "https://www.novaorganizasyon7.com.tr/images/international-workforce.jpg",
      url: "https://www.novaorganizasyon7.com.tr",
      telephone: "+905070871789",
      email: "iknovaofis@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Kültür Mah. 3856 Sk. 1. Yeşil Yayla Apt. No:2 İç Kapı No:1",
        addressLocality: "Kepez",
        addressRegion: "Antalya",
        addressCountry: "TR",
      },
      areaServed: [
        "Antalya",
        "Belek",
        "Kundu",
        "Kemer",
        "Alanya",
        "Bodrum",
        "Marmaris",
        "İstanbul",
        "Ankara",
        "Türkiye",
      ],
      parentOrganization: {
        "@id": "https://www.novaorganizasyon7.com.tr/#organization",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.novaorganizasyon7.com.tr/#website",
      url: "https://www.novaorganizasyon7.com.tr",
      name: "NOVA GLOBAL",
      publisher: {
        "@id": "https://www.novaorganizasyon7.com.tr/#organization",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.novaorganizasyon7.com.tr/#faq",
      inLanguage: "tr-TR",
      mainEntity: [
        {
          "@type": "Question",
          name: "Oteller, fabrikalar ve inşaat şantiyeleri için yabancı personel süreci nasıl işler?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Nepal, Sri Lanka, Pakistan ve Türkmenistan kaynaklı ekiplerde işverene 0 $ uçak bileti maliyeti, ön onaylı CV/canlı mülakat ve 6735 sayılı Kanun kapsamında yasal çalışma izni koordinasyonu sunuyoruz. Çalışma izinleri doğrudan işletmenizin SGK siciline tescil edilir.",
          },
        },
        {
          "@type": "Question",
          name: "50 Milyon TL üzeri cirosu olan şirketlerde yabancı istihdam kotası nedir?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Çalışma Bakanlığı kriterlerine göre yıllık net satışı 50 Milyon TL ve üzeri işletmelerde ilk 5 yabancı için 5 Türk çalışan kotası aranmamaktadır.",
          },
        },
        {
          "@type": "Question",
          name: "Otellere hangi sahne şovlarını ve canlı müzik gruplarını sunuyorsunuz?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Haftalık veya sezonluk periyotlarla uluslararası dans grupları (Latin, Samba, Etnik), akrobasi/LED/ateş ve sirk şovları, lobi duo-trio canlı müzik orkestraları, DJ + elektro keman performansları ve konsept gece partileri sunuyoruz.",
          },
        },
        {
          "@type": "Question",
          name: "Fatura ve sözleşme modeli mevzuata nasıl uyumludur?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Tüm operasyonlar NACE 70.20.01 (İdari Danışmanlık) ve 90.20.03 (Canlı Sahne Şovları) kapsamında %100 sözleşmeli ve faturalı yürütülür.",
          },
        },
      ],
    },
    {
      "@type": "Service",
      name: "Otel Sahne Şovları, Dans Grupları ve Canlı Müzik Prodüksiyonu",
      description:
        "Antalya ve Ege 5 yıldızlı resort otelleri için profesyonel uluslararası dans revüleri (Latin, Samba, Etnik), akrobasi/LED/ateş şovları, canlı müzik orkestraları (lobi duo-trio & after-show), DJ + elektro keman performansları ve konsept parti prodüksiyonları. (NACE 90.20.03)",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Belek", "Kemer", "Alanya", "Kundu", "Bodrum", "Marmaris", "Kuşadası", "Didim"],
      serviceType: "Canlı Sahne Şovları ve Müzik Prodüksiyonu (NACE 90.20.03)",
    },
    {
      "@type": "Service",
      name: "Uluslararası İşgücü İdari Süreç ve Saha Koordinasyon Danışmanlığı",
      description:
        "Oteller, sanayi fabrikaları, maden işletmeleri ve inşaat şantiyeleri için Nepal, Sri Lanka, Pakistan ve Türkmenistan kaynaklı ekiplerde 6735 sayılı Uluslararası İşgücü Kanunu kapsamında çalışma izni dosya hazırlığı, 0 USD işveren uçak maliyeti ve saha uyum koordinasyonu. (NACE 70.20.01)",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Türkiye"],
      serviceType: "İdari Süreç Koordinasyon ve Danışmanlık Hizmeti (NACE 70.20.01)",
    },
    {
      "@type": "Service",
      name: "Otel Kat Hizmetleri, F&B Servis ve Entegre Tesis Destek Operasyonları",
      description:
        "Antalya ve Ege Rivierası 5 yıldızlı otellerinde ve kurumsal tesislerde 4857 sayılı İş Kanunu m.2 kapsamında götürü bedelli kat hizmetleri, restoran/ziyafet servisi, depo/lojistik ve kongre/fuar saha operasyonları.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Belek", "Kemer", "Alanya", "Kundu", "Bodrum", "Marmaris", "Türkiye"],
      serviceType: "Entegre Tesis Destek ve Departman İşletimi",
    },
    {
      "@type": "Service",
      name: "Devlet Destekleri ve Teşvik Danışmanlığı",
      description:
        "SGK prim teşvikleri, KOSGEB hibe ve kredi başvuruları, Ticaret Bakanlığı ihracat destekleri ve fuar desteği dosya yönetimi.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Türkiye"],
      serviceType: "Devlet Teşvikleri ve Hibe Danışmanlığı",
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
      <body className={`${inter.variable} ${cormorant.variable} antialiased selection:bg-[#C8A24A] selection:text-[#24080E]`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
