"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap, Clock, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { scrollToSection } from "@/lib/scroll";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const { t } = useLanguage();

  const showcaseCards = [
    {
      src: "/images/international-workforce.jpg",
      alt: "NOVA Uluslararası İşgücü (Otel ve Fabrika)",
      tag: t.hero.photo1Tag,
      title: t.hero.photo1Title,
      pos: "object-[50%_18%]",
      priority: true,
    },
    {
      src: "/images/construction-renovation.jpg",
      alt: "NOVA Şantiye ve Taahhüt Kadroları",
      tag: t.hero.photo2Tag,
      title: t.hero.photo2Title,
      pos: "object-[50%_20%]",
      priority: true,
    },
    {
      src: "/images/hotel-animation-concert.jpg",
      alt: "NOVA Otel Sahne Şovları ve Canlı Müzik",
      tag: t.hero.photo3Tag,
      title: t.hero.photo3Title,
      pos: "object-center",
      priority: false,
    },
    {
      src: "/images/hotel-housekeeping.png",
      alt: "NOVA Entegre Tesis Destek",
      tag: t.hero.photo4Tag,
      title: t.hero.photo4Title,
      pos: "object-[50%_18%]",
      priority: false,
    },
  ];

  return (
    <section
      id="hero"
      className="relative flex items-center justify-center hero-mesh pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden"
    >
      {/* Subtle Architectural Backdrop */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `linear-gradient(rgba(212,175,55,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.45) 1px, transparent 1px)`,
            backgroundSize: "56px 56px",
          }}
        />
        <div className="absolute -top-24 left-1/4 w-[440px] h-[440px] rounded-full bg-gold/[0.09] blur-[100px]" />
        <div className="absolute -bottom-24 right-1/5 w-[380px] h-[380px] rounded-full bg-brand-light/25 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Crisp Executive Value Proposition */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-md mb-5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-white/85 uppercase">
                {t.hero.badge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
              className="text-3xl sm:text-4xl lg:text-[44px] font-black text-white leading-[1.12] tracking-[-0.025em] mb-4"
            >
              {t.hero.headlinePart1}
              <span className="text-gradient-gold">{t.hero.headlineGold}</span>
              <span className="text-white/95 block sm:inline">{t.hero.headlinePart2}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT }}
              className="text-sm sm:text-[15px] text-white/75 leading-relaxed mb-6 max-w-xl mx-auto lg:mx-0 font-normal"
            >
              {t.hero.subheadline}
            </motion.p>

            {/* 3 Clean Trust Pills */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-7"
            >
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.06] border border-white/10">
                <Zap size={14} className="text-gold shrink-0" />
                <span className="text-xs text-white/90 font-medium">{t.hero.badge1}</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.06] border border-white/10">
                <ShieldCheck size={14} className="text-gold shrink-0" />
                <span className="text-xs text-white/90 font-medium">{t.hero.badge2}</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.06] border border-white/10">
                <Clock size={14} className="text-gold shrink-0" />
                <span className="text-xs text-white/90 font-medium">{t.hero.badge3}</span>
              </div>
            </motion.div>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE_OUT }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
            >
              <a
                href="#iletisim"
                onClick={(e) => scrollToSection(e, "iletisim")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-gold via-gold-bright to-gold text-brand-deeper font-extrabold text-sm hover:shadow-xl hover:shadow-gold/25 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight size={15} />
              </a>
              <a
                href="#hizmetler"
                onClick={(e) => scrollToSection(e, "hizmetler")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white font-semibold text-sm border border-white/15 hover:border-gold/40 transition-all duration-300 cursor-pointer"
              >
                <span>{t.hero.secondaryCta}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Clean 2x2 Visual Showcase with Head-Safe Framing */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE_OUT }}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-2 gap-3 p-3 rounded-3xl bg-white/[0.06] backdrop-blur-xl border border-white/15 shadow-2xl shadow-black/35">
              {showcaseCards.map((card) => (
                <a
                  key={card.title}
                  href="#hizmetler"
                  onClick={(e) => scrollToSection(e, "hizmetler")}
                  className="relative h-36 sm:h-44 rounded-2xl overflow-hidden group cursor-pointer block"
                >
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className={`object-cover ${card.pos} group-hover:scale-105 transition-transform duration-700 ease-out`}
                    priority={card.priority}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deeper/90 via-brand-deeper/20 to-transparent" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <span className="inline-block px-2 py-0.5 rounded-md bg-gold/95 text-brand-deeper text-[9px] font-extrabold uppercase tracking-wider mb-1">
                      {card.tag}
                    </span>
                    <p className="text-white text-xs sm:text-[13px] font-bold leading-snug">
                      {card.title}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Smooth bottom transition */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-surface-warm to-transparent pointer-events-none" />
    </section>
  );
}
