"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { scrollToSection } from "@/lib/scroll";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const { t } = useLanguage();

  const showcaseCards = [
    {
      src: "/images/international-workforce.jpg",
      alt: t.hero.photo1Tag,
      tag: t.hero.photo1Tag,
      pos: "object-[50%_18%]",
      priority: true,
    },
    {
      src: "/images/construction-renovation.jpg",
      alt: t.hero.photo2Tag,
      tag: t.hero.photo2Tag,
      pos: "object-[50%_20%]",
      priority: true,
    },
    {
      src: "/images/hotel-animation-concert.jpg",
      alt: t.hero.photo3Tag,
      tag: t.hero.photo3Tag,
      pos: "object-center",
      priority: false,
    },
    {
      src: "/images/hotel-housekeeping.png",
      alt: t.hero.photo4Tag,
      tag: t.hero.photo4Tag,
      pos: "object-[50%_18%]",
      priority: false,
    },
  ];

  return (
    <section
      id="hero"
      className="relative hero-mesh pt-28 pb-16 sm:pt-32 sm:pb-20 border-b border-gold/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Crisp Editorial Copy */}
          <div className="lg:col-span-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="inline-flex items-center gap-3 mb-5"
            >
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.18em] text-gold uppercase">
                {t.hero.badge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT }}
              className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-white leading-[1.12] tracking-[-0.025em] mb-5"
            >
              {t.hero.headlinePart1}
              <span className="text-gold">{t.hero.headlineGold}</span>
              {t.hero.headlinePart2}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT }}
              className="text-sm sm:text-base text-white/80 leading-relaxed mb-7 max-w-lg font-normal"
            >
              {t.hero.subheadline}
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8"
            >
              <a
                href="#iletisim"
                onClick={(e) => scrollToSection(e, "iletisim")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gold hover:bg-gold-light text-brand-deeper font-bold text-sm shadow-lg shadow-black/20 transition-colors cursor-pointer"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight size={15} />
              </a>
              <a
                href="#hizmetler"
                onClick={(e) => scrollToSection(e, "hizmetler")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white font-semibold text-sm border border-white/20 hover:border-gold/50 transition-colors cursor-pointer"
              >
                <span>{t.hero.secondaryCta}</span>
              </a>
            </motion.div>

            {/* Architectural Trust Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-white/80 font-medium"
            >
              {[t.hero.badge1, t.hero.badge2, t.hero.badge3].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check size={14} className="text-gold shrink-0" />
                  <span>{item}</span>
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Framed 2x2 Editorial Photo Grid (Single Gold Tag Only) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT }}
            className="lg:col-span-6"
          >
            <div className="p-2.5 sm:p-3 rounded-2xl bg-black/20 border border-gold/25 shadow-2xl shadow-black/35">
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {showcaseCards.map((card) => (
                  <a
                    key={card.tag}
                    href="#hizmetler"
                    onClick={(e) => scrollToSection(e, "hizmetler")}
                    className="relative h-40 sm:h-48 rounded-xl overflow-hidden border border-white/15 group cursor-pointer block bg-brand-darkest"
                  >
                    <Image
                      src={card.src}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className={`object-cover ${card.pos} group-hover:scale-[1.04] transition-transform duration-700 ease-out`}
                      priority={card.priority}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-deeper/60 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <span className="inline-block px-2.5 py-1 rounded-md bg-gold text-brand-deeper text-[10px] sm:text-[11px] font-extrabold tracking-wide leading-tight shadow-md shadow-black/25">
                        {card.tag}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
