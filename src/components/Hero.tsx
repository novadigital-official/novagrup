"use client";

import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { scrollToSection } from "@/lib/scroll";
import { siteConfig } from "@/config/site";

export default function Hero() {
  const { t } = useLanguage();
  const encodedWa = encodeURIComponent(t.whatsapp.prefilledText);

  const jumpToCategory = (
    e: React.MouseEvent<HTMLAnchorElement>,
    category: "operations" | "advisory"
  ) => {
    window.dispatchEvent(new CustomEvent("nova-filter-category", { detail: category }));
    scrollToSection(e, "hizmetler");
  };

  return (
    <section
      id="hero"
      className="relative md:min-h-[86vh] flex flex-col justify-between bg-[#240307] text-white overflow-hidden border-b border-white/10"
    >
      {/* Desktop Full-Bleed Documentary Photography with Gentle 22s Ambient Drift */}
      <div className="hidden md:block">
        <Image
          src="/images/nova-hero-service.jpg"
          alt="Antalya 5 yıldızlı otel restoranında servis hazırlığı yapan kadın personel ekibi"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center] lg:object-right animate-hero-drift"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1F0206]/95 via-[#2B0409]/78 to-[#1F0206]/12"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1F0206]/85 via-transparent to-black/30"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-6 pt-22 pb-10 md:pt-40 md:pb-20">
        {/* Mobile Unobstructed Clear Photo Frame */}
        <div className="md:hidden relative aspect-[16/10] w-full rounded-md overflow-hidden mb-7 ring-1 ring-white/15 bg-black/30">
          <Image
            src="/images/nova-hero-service.jpg"
            alt="Antalya 5 yıldızlı otel restoranında servis hazırlığı yapan kadın personel ekibi"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="max-w-xl space-y-5 sm:space-y-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-[#E8C9CE]/70 shrink-0" aria-hidden="true" />
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#E8C9CE]">
              {t.hero.eyebrow}
            </p>
          </div>

          <h1 className="text-[30px] sm:text-5xl lg:text-[52px] font-semibold text-white leading-[1.1] tracking-[-0.03em]">
            {t.hero.headline}
          </h1>

          <p className="text-[15px] sm:text-[17px] text-white/85 leading-relaxed font-normal">
            {t.hero.subheadline}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-2">
            <a
              href="#iletisim"
              onClick={(e) => scrollToSection(e, "iletisim")}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-sm bg-[#F7F3EE] hover:bg-white text-[#2B0409] font-semibold text-sm transition-colors cursor-pointer text-center"
            >
              {t.hero.primaryCta}
            </a>
            <a
              href={`${siteConfig.social.whatsappUrl}?text=${encodedWa}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-sm bg-transparent hover:bg-white/10 text-white border border-white/35 font-medium text-sm transition-colors cursor-pointer text-center"
            >
              WhatsApp · {t.nav.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Quick-Jump Strip Connecting Hero Directly Into Services */}
      <div className="relative z-10 border-t border-white/15 bg-[#1E0206]/80 backdrop-blur-xs">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 text-xs sm:text-[13px] text-white/85">
          <a
            href="#hizmetler"
            onClick={(e) => jumpToCategory(e, "operations")}
            className="group flex items-center justify-between sm:justify-start gap-3 hover:text-white transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <span className="text-[#E8C9CE]/75 text-[11px] font-semibold">01</span>
              <span>{t.hero.badge1}</span>
            </span>
            <ArrowDownRight size={14} className="text-[#E8C9CE]/70 group-hover:text-white shrink-0" />
          </a>
          <a
            href="#hizmetler"
            onClick={(e) => jumpToCategory(e, "operations")}
            className="group flex items-center justify-between sm:justify-start gap-3 hover:text-white transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <span className="text-[#E8C9CE]/75 text-[11px] font-semibold">02</span>
              <span>{t.hero.badge2}</span>
            </span>
            <ArrowDownRight size={14} className="text-[#E8C9CE]/70 group-hover:text-white shrink-0" />
          </a>
          <a
            href="#hizmetler"
            onClick={(e) => jumpToCategory(e, "advisory")}
            className="group flex items-center justify-between sm:justify-start gap-3 hover:text-white transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <span className="text-[#E8C9CE]/75 text-[11px] font-semibold">03</span>
              <span>{t.hero.badge3}</span>
            </span>
            <ArrowDownRight size={14} className="text-[#E8C9CE]/70 group-hover:text-white shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
