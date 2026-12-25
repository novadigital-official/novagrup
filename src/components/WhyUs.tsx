"use client";

import { useRef } from "react";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { Reveal } from "./Reveal";

export default function WhyUs() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      id="neden-nova"
      className="spotlight-surface py-16 sm:py-24 lg:py-28 bg-wine-editorial text-white border-b border-white/10 scroll-mt-16 sm:scroll-mt-20 overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5 space-y-2.5">
            <div className="group relative aspect-[16/10] lg:aspect-[4/3] w-full rounded-md overflow-hidden bg-black/30 ring-1 ring-white/15 shadow-xl shadow-black/30">
              <Image
                src="/images/nova-office-advisory.jpg"
                alt="NOVA Global Antalya danışmanlık ofisinde birebir görüşme"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-700 ease-out"
              />
            </div>
            <div className="flex items-center justify-between text-[11px] tracking-[0.12em] uppercase text-[#E8C9CE]/75 pt-0.5">
              <span>NOVA Global Danışmanlık</span>
              <span>Antalya · Türkiye</span>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-2.5 max-w-xl">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E8C9CE]">
                {t.whyUs.badge}
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
                {t.whyUs.title}
              </h2>
              <p className="text-[15px] sm:text-base text-white/80 leading-relaxed">
                {t.whyUs.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.whyUs.advantages.map((adv, idx) => (
                <div
                  key={adv.title}
                  className="bg-[#2B0409]/90 border border-white/12 hover:border-[#E8C9CE]/35 hover:-translate-y-1 transition-all duration-300 rounded-md p-5 space-y-1.5"
                >
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-[#E8C9CE]/80">
                    0{idx + 1}
                  </span>
                  <h3 className="text-[15px] font-semibold text-white">{adv.title}</h3>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {adv.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
