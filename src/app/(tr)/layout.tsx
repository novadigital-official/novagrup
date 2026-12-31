import type { Metadata } from "next";
import RootShell from "@/components/RootShell";

export const metadata: Metadata = {
  title: "Antalya İkamet, Çalışma İzni ve Saha Operasyonu | NOVA Global",
  description:
    "Antalya'da ikamet izni (e-İkamet), 6735 çalışma izni, Türkiye özel üniversite öğrenci vizesi danışmanlığı ve sözleşmeli otel-fabrika operasyonları.",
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
  authors: [{ name: "NOVA Global", url: "https://www.novaorganizasyon7.com.tr" }],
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
      "Antalya'da ikamet izni (e-İkamet), 6735 çalışma izni, Türkiye özel üniversite öğrenci vizesi danışmanlığı ve sözleşmeli otel-fabrika operasyonları.",
    siteName: "NOVA Global",
    images: [
      {
        url: "/images/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "NOVA Global Antalya İzin, Öğrenci Vizesi ve Saha Operasyonları",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Antalya İkamet, Çalışma İzni ve Saha Operasyonu | NOVA Global",
    description:
      "Antalya'da ikamet izni (e-İkamet), 6735 çalışma izni, Türkiye özel üniversite öğrenci vizesi danışmanlığı ve sözleşmeli otel-fabrika operasyonları.",
    images: ["/images/og-home.jpg"],
  },
};

export default function TurkishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootShell lang="tr">{children}</RootShell>;
}
