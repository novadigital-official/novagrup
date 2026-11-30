"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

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
        <div className="max-w-2xl mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-6 bg-brand-base" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-[0.18em] text-brand-base uppercase">
              {t.whyUs.badge}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-brand-deeper tracking-[-0.025em] leading-[1.15]">
            {t.whyUs.titlePart1}
            {t.whyUs.titlePart2}
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-black/60 leading-relaxed">
            {t.whyUs.subtitle}
          </p>
        </div>

        {/* Clean 6-col Hairline Grid (Row 1: 3 cards, Row 2: 2 cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {t.whyUs.advantages.map((adv, index) => {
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
                className={`${spanClass} bg-surface-warm rounded-xl p-6 border border-black/[0.07] hover:border-black/20 transition-colors duration-300`}
              >
                <span className="inline-block text-xs font-semibold tracking-[0.14em] text-brand-base mb-4">
                  0{index + 1}
                </span>

                <h3 className="text-[16px] font-semibold text-brand-deeper mb-2 leading-snug">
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
