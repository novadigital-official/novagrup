"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ShieldCheck, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { scrollToSection } from "@/lib/scroll";
import { siteConfig } from "@/config/site";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const { language, t } = useLanguage();

  const editorialEyebrow =
    language === "tr"
      ? "6735 Uluslararası İşgücü • Otel Sahne Prodüksiyon • Tesis Operasyonu"
      : "Law 6735 Global Workforce • Hotel Stage Production • Facility Operations";

  const pillars = [
    { index: "01", text: t.hero.badge1 },
    { index: "02", text: t.hero.badge2 },
    { index: "03", text: t.hero.badge3 },
  ];

  const encodedWa = encodeURIComponent(t.whatsapp.prefilledText);

  return (
    <section
      id="hero"
      className="relative editorial-ivory-canvas pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden"
    >
      {/* Subtle Architectural Hairline Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-65 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_45%,transparent_100%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-14 items-center">
          {/* LEFT COLUMN: Luxury Editorial Typography & Executive Actions */}
          <div className="lg:col-span-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <span className="h-[1.5px] w-8 bg-[#C8A24A]" aria-hidden="true" />
              <span className="text-[10.5px] sm:text-[11px] font-bold tracking-[0.18em] text-[#5A1220] uppercase">
                {editorialEyebrow}
              </span>
            </motion.div>

            {/* Single Page H1 — Optical Editorial Display */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT }}
              className="font-editorial text-[42px] sm:text-[54px] xl:text-[64px] font-semibold text-[#24080E] leading-[1.03] tracking-[-0.02em] mb-6"
            >
              {t.hero.headlinePart1}
              <span className="relative inline-block italic font-medium text-[#5A1220]">
                {t.hero.headlineGold}
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 -bottom-1 h-[2px] bg-gradient-to-r from-[#C8A24A] via-[#DEC073] to-transparent"
                />
              </span>
              {t.hero.headlinePart2}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT }}
              className="text-[15px] sm:text-[16.5px] text-[#24080E]/75 leading-[1.7] mb-8 max-w-xl font-normal"
            >
              {t.hero.subheadline}
            </motion.p>

            {/* Dual Executive CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE_OUT }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10"
            >
              <a
                href="#iletisim"
                onClick={(e) => scrollToSection(e, "iletisim")}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#5A1220] hover:bg-[#24080E] text-[#FAF7F2] font-semibold text-sm tracking-wide shadow-[0_14px_30px_rgba(90,18,32,0.22)] transition-all duration-300 cursor-pointer"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight size={15} className="text-[#DEC073]" />
              </a>

              <a
                href={`${siteConfig.social.whatsappUrl}?text=${encodedWa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#FFFDF9] hover:bg-[#F3EDE3] text-[#24080E] font-semibold text-sm border border-[#24080E]/20 hover:border-[#C8A24A] transition-all duration-300 cursor-pointer"
              >
                <MessageCircle size={15} className="text-[#5A1220]" />
                <span className="tabular-nums">
                  WhatsApp • {t.nav.phone}
                </span>
              </a>
            </motion.div>

            {/* 3 Compact Capability Pillars */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 pt-6 border-t border-[#24080E]/12"
            >
              {pillars.map((pillar, idx) => (
                <div
                  key={pillar.index}
                  className={`${
                    idx > 0
                      ? "sm:pl-5 sm:border-l sm:border-[#24080E]/12"
                      : ""
                  } ${idx < pillars.length - 1 ? "sm:pr-4" : ""}`}
                >
                  <span className="block font-editorial text-sm font-bold text-[#9A792D] tracking-[0.12em] mb-1">
                    {pillar.index}
                  </span>
                  <p className="text-[12.5px] font-semibold text-[#24080E]/85 leading-snug">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Curated Multi-Photo Asymmetric Editorial Collage */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE_OUT }}
            className="lg:col-span-6 relative"
          >
            {/* Architectural Hairline Frame */}
            <div className="relative p-3 sm:p-4 rounded-[28px] bg-[#FFFDF9] border border-[#24080E]/12 shadow-[0_26px_70px_rgba(36,8,14,0.10)]">
              <div className="grid grid-cols-12 gap-2.5 sm:gap-3">
                {/* Lead Tall Hospitality Portrait */}
                <a
                  href="#hizmetler"
                  onClick={(e) => scrollToSection(e, "hizmetler")}
                  className="col-span-12 sm:col-span-6 relative h-[240px] sm:h-[420px] rounded-2xl overflow-hidden group block bg-[#24080E]"
                >
                  <Image
                    src="/images/hotel-lobby.png"
                    alt={t.hero.photo4Tag}
                    fill
                    sizes="(max-width: 768px) 100vw, 28vw"
                    className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#170408]/80 via-[#170408]/10 to-transparent" />
                  <div className="absolute top-3.5 left-3.5">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#FAF7F2]/92 text-[#24080E] text-[10px] font-bold tracking-[0.12em] uppercase">
                      {language === "tr" ? "5★ Resort & Tesis" : "5★ Resort & Facility"}
                    </span>
                  </div>
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#DEC073] font-semibold">
                        Antalya • Ege
                      </p>
                      <p className="font-editorial text-lg text-white font-semibold leading-tight mt-0.5">
                        {t.hero.photo4Tag}
                      </p>
                    </div>
                    <span className="w-7 h-7 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white group-hover:bg-[#C8A24A] group-hover:text-[#24080E] transition-colors shrink-0">
                      <ArrowUpRight size={13} />
                    </span>
                  </div>
                </a>

                {/* Right Stacked Editorial Trio */}
                <div className="col-span-12 sm:col-span-6 grid grid-cols-2 gap-2.5 sm:gap-3">
                  {/* Top Wide: International Workforce */}
                  <a
                    href="#hizmetler"
                    onClick={(e) => scrollToSection(e, "hizmetler")}
                    className="col-span-2 relative h-[180px] sm:h-[208px] rounded-2xl overflow-hidden group block bg-[#24080E]"
                  >
                    <Image
                      src="/images/international-workforce.jpg"
                      alt={t.hero.photo1Tag}
                      fill
                      sizes="(max-width: 768px) 100vw, 28vw"
                      className="object-cover object-[50%_18%] group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#170408]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between">
                      <span className="px-2.5 py-1 rounded-md bg-[#24080E]/85 backdrop-blur-sm border border-[#C8A24A]/45 text-[#FAF7F2] text-[10.5px] font-semibold tracking-wide">
                        {t.hero.photo1Tag}
                      </span>
                    </div>
                  </a>

                  {/* Bottom Left: Stage & Show Production */}
                  <a
                    href="#hizmetler"
                    onClick={(e) => scrollToSection(e, "hizmetler")}
                    className="col-span-1 relative h-[160px] sm:h-[200px] rounded-2xl overflow-hidden group block bg-[#24080E]"
                  >
                    <Image
                      src="/images/hotel-animation-show.jpg"
                      alt={t.hero.photo3Tag}
                      fill
                      sizes="(max-width: 768px) 50vw, 15vw"
                      className="object-cover object-center group-hover:scale-[1.05] transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#170408]/85 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-2.5 right-2.5 text-[10.5px] font-semibold text-[#FAF7F2] leading-tight">
                      {t.hero.photo3Tag}
                    </span>
                  </a>

                  {/* Bottom Right: Factory & Industrial Operations */}
                  <a
                    href="#hizmetler"
                    onClick={(e) => scrollToSection(e, "hizmetler")}
                    className="col-span-1 relative h-[160px] sm:h-[200px] rounded-2xl overflow-hidden group block bg-[#24080E]"
                  >
                    <Image
                      src="/images/factory-operations.jpg"
                      alt={
                        language === "tr"
                          ? "Sanayi & Fabrika Operasyonu"
                          : "Industrial & Factory Operations"
                      }
                      fill
                      sizes="(max-width: 768px) 50vw, 15vw"
                      className="object-cover object-[50%_55%] group-hover:scale-[1.05] transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#170408]/85 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-2.5 right-2.5 text-[10.5px] font-semibold text-[#FAF7F2] leading-tight">
                      {language === "tr"
                        ? "Sanayi & Şantiye"
                        : "Industry & Sites"}
                    </span>
                  </a>
                </div>
              </div>

              {/* Floating Champagne-Bordered Executive Metric Card */}
              <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-6 sm:right-auto z-20">
                <div className="flex items-center gap-3.5 px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-[#24080E] text-[#FAF7F2] border border-[#C8A24A]/60 shadow-[0_20px_44px_rgba(36,8,14,0.28)]">
                  <div className="w-10 h-10 rounded-xl bg-[#C8A24A]/15 border border-[#C8A24A]/40 flex items-center justify-center shrink-0">
                    <ShieldCheck size={19} className="text-[#DEC073]" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#DEC073] leading-none">
                      {language === "tr"
                        ? "Tek Muhatap • Yasal 6735 & 4857 Uyum"
                        : "Single Contact • Law 6735 & 4857 Compliant"}
                    </p>
                    <p className="text-[12px] text-[#FAF7F2]/75 mt-1 leading-snug">
                      {t.hero.housingBadge}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
