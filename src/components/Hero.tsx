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
      className="relative min-h-[88vh] flex flex-col justify-between bg-[#240307] text-white overflow-hidden border-b border-white/10"
    >
      {/* Full-Bleed Fine-Art Hospitality Photography */}
      <Image
        src="/images/nova-hero-service.jpg"
        alt="Antalya lüks otel banket ve servis ekibi akşam hazırlığında"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[72%_center] sm:object-right"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1F0206]/95 via-[#2B0409]/74 to-[#1F0206]/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1F0206]/90 via-transparent to-black/30"
      />

      {/* Editorial Statement */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 pt-36 pb-20 sm:pt-44 sm:pb-24">
        <div className="max-w-xl space-y-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#E8C9CE]/70" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#E8C9CE]">
              {t.hero.eyebrow}
            </p>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-semibold text-white leading-[1.06] tracking-[-0.035em]">
            {t.hero.headline}
          </h1>

          <p className="text-base sm:text-[17px] text-white/80 leading-relaxed font-normal">
            {t.hero.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-3">
            <a
              href="#iletisim"
              onClick={(e) => scrollToSection(e, "iletisim")}
              className="px-8 py-3.5 rounded-sm bg-[#F7F3EE] hover:bg-white text-[#2B0409] font-semibold text-sm transition-colors cursor-pointer"
            >
              {t.hero.primaryCta}
            </a>
            <a
              href={`${siteConfig.social.whatsappUrl}?text=${encodedWa}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-sm bg-transparent hover:bg-white/10 text-white border border-white/35 font-medium text-sm transition-colors cursor-pointer"
            >
              WhatsApp ({t.nav.phone})
            </a>
          </div>
        </div>
      </div>

      {/* Quiet Integrated Bottom Index Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#1E0206]/65 backdrop-blur-xs">
        <div className="max-w-6xl mx-auto px-6 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-[13px] text-white/85">
          <div className="flex items-center gap-3">
            <span className="text-[#E8C9CE]/70 text-[11px]">01</span>
            <span>{t.hero.badge1}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#E8C9CE]/70 text-[11px]">02</span>
            <span>{t.hero.badge2}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#E8C9CE]/70 text-[11px]">03</span>
            <span>{t.hero.badge3}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
