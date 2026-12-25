"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { scrollToSection } from "@/lib/scroll";
import { siteConfig } from "@/config/site";

export default function Hero() {
  const { language, t } = useLanguage();
  const encodedWa = encodeURIComponent(t.whatsapp.prefilledText);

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
      className="relative hero-mesh pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-gold/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Authoritative Burgundy & Gold Executive Intro */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-gold-light">
              {language === "tr"
                ? "Antalya ve Ege Bölgesi Kurumsal Operasyon Ortağı"
                : "Antalya & Aegean Corporate Operations Partner"}
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[50px] font-bold text-white leading-[1.1] tracking-[-0.03em]">
              {t.hero.headlinePart1}
              <span className="text-gold-light">{t.hero.headlineGold}</span>
              {t.hero.headlinePart2}
            </h1>

            <p className="text-base sm:text-[17px] text-white/80 leading-relaxed max-w-xl">
              {t.hero.subheadline}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#iletisim"
                onClick={(e) => scrollToSection(e, "iletisim")}
                className="px-7 py-3.5 rounded-xl bg-gold hover:bg-gold-light text-brand-deeper font-bold text-sm transition-colors cursor-pointer shadow-lg shadow-black/20"
              >
                {t.hero.primaryCta}
              </a>
              <a
                href={`${siteConfig.social.whatsappUrl}?text=${encodedWa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-sm transition-colors cursor-pointer"
              >
                WhatsApp ({t.nav.phone})
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/15 text-xs sm:text-[13px] text-white/85">
              {[t.hero.badge1, t.hero.badge2, t.hero.badge3].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Check size={15} className="text-gold shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Refined 2x2 Framed Sector Gallery */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 p-3 rounded-2xl bg-brand-darkest/40 border border-gold/25">
              {showcaseCards.map((card) => (
                <a
                  key={card.src}
                  href="#hizmetler"
                  onClick={(e) => scrollToSection(e, "hizmetler")}
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-brand-darkest block"
                >
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className={`object-cover ${card.pos} group-hover:scale-105 transition-transform duration-500`}
                    priority={card.priority}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-darkest/85 via-brand-darkest/15 to-transparent" />
                  <span className="absolute bottom-3 left-3 right-3 text-xs sm:text-[13px] font-semibold text-white leading-snug">
                    {card.tag}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
