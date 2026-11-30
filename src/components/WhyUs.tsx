"use client";

import { motion } from "framer-motion";
import {
  Scale,
  Plane,
  UserCheck,
  FileCheck2,
  Sliders,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const advantageIcons = [Scale, Plane, UserCheck, FileCheck2, Sliders];
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function WhyUs() {
  const { t } = useLanguage();

  return (
    <section
      id="neden-nova"
      className="py-14 sm:py-20 bg-white border-b border-black/[0.06] overflow-hidden scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-brand-base/[0.08] text-brand-base text-[11px] font-bold tracking-[0.16em] uppercase mb-3">
            {t.whyUs.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-brand-deeper tracking-[-0.025em] leading-tight">
            {t.whyUs.titlePart1}
            <span className="text-gradient-burgundy">{t.whyUs.titlePart2}</span>
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-black/60 leading-relaxed">
            {t.whyUs.subtitle}
          </p>
        </motion.div>

        {/* Clean 6-col Bento for 5 Advantages (Row 1: 3 cards, Row 2: 2 wider cards -> zero orphans!) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5">
          {t.whyUs.advantages.map((adv, index) => {
            const Icon = advantageIcons[index] || Scale;
            const spanClass = index < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <motion.div
                key={adv.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: EASE_OUT,
                }}
                className={`${spanClass} group bg-surface-warm/75 hover:bg-white rounded-2xl p-5 sm:p-6 border border-black/[0.06] hover:border-gold/50 shadow-[0_2px_14px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_28px_rgba(46,10,17,0.07)] hover:-translate-y-0.5 transition-all duration-300`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-base/[0.09] text-brand-base group-hover:bg-brand-deeper group-hover:text-gold transition-colors duration-300 flex items-center justify-center">
                    <Icon size={18} />
                  </div>
                  <span className="text-xs font-black text-black/20 group-hover:text-gold-dark transition-colors">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-[15px] sm:text-base font-bold text-brand-deeper mb-2 leading-snug group-hover:text-brand-base transition-colors">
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
