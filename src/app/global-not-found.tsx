import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "latin-ext"], display: "swap" });

export const metadata: Metadata = {
  title: "Sayfa Bulunamadı (404) | NOVA Global",
  description: "Aradığınız sayfa bulunamadı. NOVA Global ana sayfasına veya danışmanlık rehberlerine dönebilirsiniz.",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="tr" className={inter.className}>
      <body className="min-h-screen bg-[#2B0409] text-white flex items-center justify-center p-6">
        <main className="max-w-lg w-full text-center space-y-6 bg-[#1E0206]/80 border border-white/15 rounded-md p-8 sm:p-10 shadow-2xl">
          <div className="flex items-center justify-center gap-3">
            <Image
              src="/images/nova-emblem-transparent.png"
              alt="NOVA Global"
              width={28}
              height={40}
              className="h-9 w-auto brightness-0 invert"
            />
            <span className="font-semibold tracking-[0.06em] uppercase text-base">NOVA Global</span>
          </div>
          <p className="text-5xl font-semibold text-[#E8C9CE] tracking-tight">404</p>
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-white">Sayfa bulunamadı</h1>
            <p className="text-sm text-white/80 leading-relaxed">
              Aradığınız bağlantı taşınmış veya silinmiş olabilir. Aşağıdaki bağlantılardan devam edebilirsiniz.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              href="/"
              className="px-6 py-3 rounded-sm bg-[#F7F3EE] hover:bg-white text-[#2B0409] text-sm font-semibold transition-colors"
            >
              Ana Sayfaya Dön
            </Link>
            <Link
              href="/antalya-ikamet-izni-danismanligi"
              className="px-6 py-3 rounded-sm border border-white/30 hover:bg-white/10 text-white text-sm font-medium transition-colors"
            >
              İkamet Rehberi
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
