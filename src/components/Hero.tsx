"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { scrollToSection } from "@/lib/scroll";
import { siteConfig } from "@/config/site";

export default function Hero() {
  const { language, t } = useLanguage();
  const encodedWa = encodeURIComponent(t.whatsapp.prefilledText);

  return (
    <section id="hero" className="bg-white pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-black/[0.08]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-semibold text-[#6B1525]">
              {language === "tr" ? "Antalya ve Ege Bölgesi" : "Antalya & Aegean Region"}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-[#181315] leading-[1.08] tracking-[-0.035em]">
              {t.hero.headlinePart1}
              {t.hero.headlineGold}
              {t.hero.headlinePart2}
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl">
              {t.hero.subheadline}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#iletisim"
                onClick={(e) => scrollToSection(e, "iletisim")}
                className="px-6 py-3.5 rounded-xl bg-[#6B1525] hover:bg-[#4A0F1A] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                {t.hero.primaryCta}
              </a>

              <a
                href={`${siteConfig.social.whatsappUrl}?text=${encodedWa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#F9F8F6] text-[#181315] border border-black/20 font-semibold text-sm transition-colors cursor-pointer"
              >
                WhatsApp ({t.nav.phone})
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#F9F8F6]">
              <Image
                src="/images/hotel-lobby.png"
                alt="NOVA Global otel ve kurumsal tesis operasyonları"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
