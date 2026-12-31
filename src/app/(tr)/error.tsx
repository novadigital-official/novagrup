"use client";

import Link from "next/link";

export default function TurkishError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="min-h-screen bg-[#2B0409] text-white flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-5 bg-[#1E0206]/85 border border-white/15 rounded-md p-8">
        <h1 className="text-2xl font-semibold">Beklenmeyen bir hata oluştu</h1>
        <p className="text-sm text-white/80 leading-relaxed">
          Sayfa yüklenirken teknik bir aksaklık yaşandı. Tekrar deneyebilir veya WhatsApp hattımızdan bize ulaşabilirsiniz.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="px-5 py-2.5 rounded-sm bg-[#F7F3EE] text-[#2B0409] text-sm font-semibold cursor-pointer"
          >
            Tekrar Dene
          </button>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-sm border border-white/30 text-white text-sm font-medium"
          >
            Ana Sayfa
          </Link>
        </div>
      </div>
    </main>
  );
}
