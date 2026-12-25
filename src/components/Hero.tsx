"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { scrollToSection } from "@/lib/scroll";
import { siteConfig } from "@/config/site";

export default function Hero() {
  const { t } = useLanguage();
  const encodedWa = encodeURIComponent(t.whatsapp.prefilledText);

  return (
    <section
      id="hero"
      className="relative min-h-[82vh] flex flex-col justify-between bg-[#280408] text-white overflow-hidden"
    >
      {/* Full-Bleed Architectural Background Photography */}
      <Image
        src="/images/nova-hero-operations.jpg"
        alt="NOVA Global Antalya otel operasyon ekibi ve yönetim koordinasyonu"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[70%_25%] sm:object-right"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1F0407]/95 via-[#2A050A]/72 to-[#1F0407]/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1F0407]/85 via-transparent to-black/25"
      />

      {/* Main Editorial Statement */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 pt-36 pb-20 sm:pt-44 sm:pb-24">
        <div className="max-w-2xl space-y-6">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/75">
            {t.hero.eyebrow}
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-semibold text-white leading-[1.08] tracking-[-0.03em]">
            {t.hero.headline}
          </h1>

          <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl font-normal">
            {t.hero.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#iletisim"
              onClick={(e) => scrollToSection(e, "iletisim")}
              className="px-7 py-3.5 rounded-md bg-white hover:bg-[#F5F2ED] text-[#280408] font-semibold text-sm transition-colors cursor-pointer"
            >
              {t.hero.primaryCta}
            </a>
            <a
              href={`${siteConfig.social.whatsappUrl}?text=${encodedWa}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-md bg-transparent hover:bg-white/10 text-white border border-white/35 font-medium text-sm transition-colors cursor-pointer"
            >
              WhatsApp ({t.nav.phone})
            </a>
          </div>
        </div>
      </div>

      {/* Quiet Integrated Institutional Footer Bar */}
      <div className="relative z-10 border-t border-white/15 bg-black/20 backdrop-blur-xs">
        <div className="max-w-6xl mx-auto px-6 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-[13px] text-white/85">
          <div>{t.hero.badge1}</div>
          <div>{t.hero.badge2}</div>
          <div>{t.hero.badge3}</div>
        </div>
      </div>
    </section>
  );
}
