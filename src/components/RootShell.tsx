import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "@/app/globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import CookieConsent from "@/components/CookieConsent";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || "G-8Q9GMZWFK6";

const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const baseJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.novaorganizasyon7.com.tr/#organization",
      name: "NOVA Global",
      legalName: "NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ",
      url: "https://www.novaorganizasyon7.com.tr",
      logo: "https://www.novaorganizasyon7.com.tr/images/nova-emblem-transparent.png",
      telephone: "+905070871789",
      email: "iknovaofis@gmail.com",
      sameAs: [
        "https://instagram.com/novaofisss",
        "https://novadigital.com.tr",
        "https://novadigital.com.tr/markalarimiz",
      ],
      parentOrganization: {
        "@type": "Organization",
        "@id": "https://novadigital.com.tr/#organization",
        name: "NOVA Global",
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
      name: "NOVA Global Antalya",
      image: "https://www.novaorganizasyon7.com.tr/images/og-home.jpg",
      url: "https://www.novaorganizasyon7.com.tr",
      telephone: "+905070871789",
      email: "iknovaofis@gmail.com",
      priceRange: "₺₺",
      knowsLanguage: ["tr", "en", "ru"],
      sameAs: [
        "https://instagram.com/novaofisss",
        "https://novadigital.com.tr",
        "https://novadigital.com.tr/markalarimiz",
      ],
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
      areaServed: [
        "Antalya",
        "Konyaaltı",
        "Muratpaşa",
        "Belek",
        "Kundu",
        "Kemer",
        "Alanya",
        "Bodrum",
        "Marmaris",
        "Türkiye",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.novaorganizasyon7.com.tr/#website",
      url: "https://www.novaorganizasyon7.com.tr",
      name: "NOVA Global",
      publisher: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      inLanguage: ["tr-TR", "en-US", "ru-RU"],
      dateModified: "2027-01-02",
    },
  ],
};

export default function RootShell({
  lang,
  children,
}: {
  lang: "tr" | "en" | "ru";
  children: React.ReactNode;
}) {
  return (
    <html lang={lang}>
      <body className={`${inter.variable} ${jakarta.variable} antialiased selection:bg-[#5B0810] selection:text-white`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(baseJsonLd) }}
        />
        <LanguageProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
          <CookieConsent lang={lang} />
        </LanguageProvider>
        <Script id="nova-ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              analytics_storage: 'denied',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied'
            });
            try {
              if (window.localStorage.getItem('nova_cookie_consent') === 'granted') {
                gtag('consent', 'update', { analytics_storage: 'granted' });
              }
            } catch (e) {}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', { page_path: window.location.pathname });
          `}
        </Script>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
