"use client";

import { Scale, Plane, UserCheck, FileCheck2, Sliders } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const advantageIcons = [Scale, Plane, UserCheck, FileCheck2, Sliders];

export default function WhyUs() {
  const { t } = useLanguage();

  return (
    <section id="neden-nova" className="py-20 sm:py-24 bg-white border-b border-black/[0.08] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-2">
          <p className="text-xs font-bold tracking-[0.14em] text-brand-base uppercase">
            {t.whyUs.badge}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-deeper tracking-tight">
            {t.whyUs.titlePart1}
            <span className="text-brand-base">{t.whyUs.titlePart2}</span>
          </h2>
          <p className="text-sm sm:text-base text-black/65 leading-relaxed">
            {t.whyUs.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {t.whyUs.advantages.map((adv, index) => {
            const Icon = advantageIcons[index] || Scale;
            const spanClass = index < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <div
                key={adv.title}
                className={`${spanClass} bg-surface-warm rounded-2xl p-6 border border-brand-base/10 hover:border-gold/70 transition-colors`}
              >
                <div className="w-10 h-10 rounded-xl bg-brand-base/10 text-brand-base flex items-center justify-center mb-4">
                  <Icon size={18} />
                </div>
                <h3 className="text-base font-bold text-brand-deeper mb-2 leading-snug">
                  {adv.title}
                </h3>
                <p className="text-black/65 text-sm leading-relaxed">
                  {adv.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
