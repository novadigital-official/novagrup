"use client";

import { motion } from "framer-motion";
import { Scale, Plane, UserCheck, FileCheck2, Sliders } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const advantageIcons = [Scale, Plane, UserCheck, FileCheck2, Sliders];
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function WhyUs() {
  const { t } = useLanguage();

  return (
    <section
      id="neden-nova"
      className="py-16 sm:py-24 bg-white border-b border-black/[0.07] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Left-Aligned Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-7 bg-brand-base" aria-hidden="true" />
            <span className="text-[11px] font-bold tracking-[0.18em] text-brand-base uppercase">
              {t.whyUs.badge}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-brand-deeper tracking-[-0.025em] leading-[1.15]">
            {t.whyUs.titlePart1}
            <span className="text-brand-base">{t.whyUs.titlePart2}</span>
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-black/65 leading-relaxed">
            {t.whyUs.subtitle}
          </p>
        </div>

        {/* Refined 6-col Bento Grid with Tactile Cards & Icons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {t.whyUs.advantages.map((adv, index) => {
            const Icon = advantageIcons[index] || Scale;
            const spanClass = index < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <motion.div
                key={adv.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  ease: EASE_OUT,
                }}
                className={`${spanClass} bg-surface-warm rounded-2xl p-6 border border-brand-base/[0.09] hover:border-gold/60 shadow-[0_3px_14px_rgba(46,10,17,0.03)] hover:shadow-[0_10px_26px_rgba(46,10,17,0.07)] transition-all duration-300`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-base/[0.09] text-brand-base flex items-center justify-center">
                    <Icon size={18} />
                  </div>
                  <span className="text-xs font-bold tracking-[0.14em] text-brand-base/45">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-[16px] font-bold text-brand-deeper mb-2 leading-snug">
                  {adv.title}
                </h3>

                <p className="text-black/65 text-[13px] sm:text-sm leading-relaxed">
                  {adv.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
