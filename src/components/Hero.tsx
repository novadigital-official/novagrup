"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { scrollToSection } from "@/lib/scroll";
import { siteConfig } from "@/config/site";

export default function Hero() {
  const { t } = useLanguage();
  const encodedWa = encodeURIComponent(t.whatsapp.prefilledText);

  const showcaseCards = [
    {
      src: "/images/hotel-animation-concert.jpg",
      alt: t.hero.photo1Tag,
      tag: t.hero.photo1Tag,
      pos: "object-center",
      priority: true,
    },
    {
      src: "/images/hotel-event.png",
      alt: t.hero.photo2Tag,
      tag: t.hero.photo2Tag,
      pos: "object-center",
      priority: true,
    },
    {
      src: "/images/hotel-housekeeping.png",
      alt: t.hero.photo3Tag,
      tag: t.hero.photo3Tag,
      pos: "object-[50%_18%]",
      priority: false,
    },
    {
      src: "/images/grant-incentive-consulting.jpg",
      alt: t.hero.photo4Tag,
      tag: t.hero.photo4Tag,
      pos: "object-[50%_20%]",
      priority: false,
    },
  ];

  return (
    <section id="hero" className="hero-mesh pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-medium text-[#E4C35A]">
              {t.hero.eyebrow}
            </p>

            <h1 className="text-3xl sm:text-5xl font-bold text-white leading-[1.1] tracking-[-0.03em]">
              {t.hero.headline}
            </h1>

            <p className="text-base text-white/80 leading-relaxed max-w-xl">
              {t.hero.subheadline}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#iletisim"
                onClick={(e) => scrollToSection(e, "iletisim")}
                className="px-6 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E4C35A] text-[#2B0910] font-semibold text-sm transition-colors cursor-pointer"
              >
                {t.hero.primaryCta}
              </a>
              <a
                href={`${siteConfig.social.whatsappUrl}?text=${encodedWa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/25 font-semibold text-sm transition-colors cursor-pointer"
              >
                WhatsApp ({t.nav.phone})
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-white/15 text-xs text-white/85">
              {[t.hero.badge1, t.hero.badge2, t.hero.badge3].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Check size={14} className="text-[#E4C35A] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3.5">
              {showcaseCards.map((card) => (
                <a
                  key={card.src}
                  href="#hizmetler"
                  onClick={(e) => scrollToSection(e, "hizmetler")}
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-[#1E060B] block border border-white/10"
                >
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className={`object-cover ${card.pos} group-hover:scale-105 transition-transform duration-500`}
                    priority={card.priority}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <span className="absolute bottom-3 left-3 right-3 text-xs font-medium text-white leading-snug">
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
