"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { scrollToSection } from "@/lib/scroll";
import { siteConfig } from "@/config/site";

export default function Hero() {
  const { language, t } = useLanguage();
  const encodedWa = encodeURIComponent(t.whatsapp.prefilledText);

  const jumpToOperations = (e: React.MouseEvent<HTMLAnchorElement>) => {
    window.dispatchEvent(new CustomEvent("nova-filter-category", { detail: "operations" }));
    scrollToSection(e, "hizmetler");
  };

  const residenceHref =
    language === "en" ? "/en/antalya-residence-permit" : "/antalya-ikamet-izni-danismanligi";
  const workPermitHref =
    language === "en" ? "/en/turkey-work-permit-6735" : "/calisma-izni-dosya-danismanligi";
  const studentVisaHref =
    language === "en"
      ? "/en/turkey-student-visa-private-universities"
      : "/ogrenci-vizesi-danismanligi";

  return (
    <section
      id="hero"
      className="relative md:min-h-[82vh] flex flex-col justify-between bg-[#240307] text-white overflow-hidden border-b border-white/10"
    >
      {/* Single Priority Image (avoids double preload across mobile & desktop) */}
      <div className="relative mx-5 mt-20 h-[185px] rounded-md overflow-hidden ring-1 ring-white/15 bg-black/30 md:mx-0 md:mt-0 md:h-auto md:rounded-none md:ring-0 md:absolute md:inset-0">
        <Image
          src="/images/nova-hero-service.jpg"
          alt="Antalya 5 yıldızlı otel restoranında servis hazırlığı yapan saha ekibi"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center md:object-[68%_center] lg:object-right md:animate-hero-drift"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#1F0206]/95 via-[#2B0409]/80 to-[#1F0206]/15"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#1F0206]/85 via-transparent to-black/30"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-6 pt-5 pb-8 md:pt-38 md:pb-20">
        <div className="max-w-xl space-y-4 sm:space-y-6">
          <h1 className="text-[28px] sm:text-5xl lg:text-[52px] font-semibold text-white leading-[1.1] tracking-[-0.03em] animate-hero-in">
            {t.hero.headline}
          </h1>

          <p
            style={{ animationDelay: "120ms" }}
            className="text-[14.5px] sm:text-[17px] text-white/85 leading-relaxed font-normal animate-hero-in"
          >
            {t.hero.subheadline}
          </p>

          <div
            style={{ animationDelay: "220ms" }}
            className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-1 animate-hero-in"
          >
            <a
              href="#iletisim"
              onClick={(e) => scrollToSection(e, "iletisim")}
              className="btn-sheen w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-sm bg-[#F7F3EE] hover:bg-white text-[#2B0409] font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30 cursor-pointer text-center"
            >
              {t.hero.primaryCta}
            </a>
            <a
              href={`${siteConfig.social.whatsappUrl}?text=${encodedWa}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-sm bg-white/[0.04] hover:bg-white/15 text-white border border-white/35 font-medium text-sm transition-all duration-300 hover:-translate-y-0.5 cursor-pointer text-center"
            >
              WhatsApp: {t.nav.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Direct Routing Bar: Operations + All 3 Permit/Visa Hubs */}
      <div className="relative z-10 border-t border-white/15 bg-[#1E0206]/85 backdrop-blur-xs">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-4 pr-20 sm:pr-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 text-xs sm:text-[13px] text-white/90">
          <a
            href="#hizmetler"
            onClick={jumpToOperations}
            className="group flex items-center justify-between lg:justify-start gap-2.5 hover:text-white transition-colors"
          >
            <span>{t.hero.badge1}</span>
            <ArrowRight size={14} className="text-[#E8C9CE]/80 group-hover:text-white group-hover:translate-x-0.5 transition-transform shrink-0" />
          </a>
          <Link
            href={residenceHref}
            className="group flex items-center justify-between lg:justify-start gap-2.5 hover:text-white transition-colors"
          >
            <span>{t.hero.badge2}</span>
            <ArrowRight size={14} className="text-[#E8C9CE]/80 group-hover:text-white group-hover:translate-x-0.5 transition-transform shrink-0" />
          </Link>
          <Link
            href={workPermitHref}
            className="group flex items-center justify-between lg:justify-start gap-2.5 hover:text-white transition-colors"
          >
            <span>{t.hero.badge3}</span>
            <ArrowRight size={14} className="text-[#E8C9CE]/80 group-hover:text-white group-hover:translate-x-0.5 transition-transform shrink-0" />
          </Link>
          <Link
            href={studentVisaHref}
            className="group flex items-center justify-between lg:justify-start gap-2.5 hover:text-white transition-colors"
          >
            <span>{t.hero.badge4}</span>
            <ArrowRight size={14} className="text-[#E8C9CE]/80 group-hover:text-white group-hover:translate-x-0.5 transition-transform shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
