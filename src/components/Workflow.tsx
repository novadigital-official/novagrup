"use client";

import { motion } from "framer-motion";
import { ClipboardCheck, FileText, UserCheck2, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const stepIcons = [ClipboardCheck, FileText, UserCheck2, ShieldCheck];
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function Workflow() {
  const { t } = useLanguage();

  return (
    <section
      id="is-akisi"
      className="py-16 sm:py-24 bg-gradient-to-b from-brand-deeper via-brand-dark to-brand-deeper border-y border-gold/20 text-white scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Left-Aligned Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-7 bg-gold" aria-hidden="true" />
            <span className="text-[11px] font-bold tracking-[0.18em] text-gold uppercase">
              {t.workflow.badge}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-white tracking-[-0.025em] leading-[1.15]">
            {t.workflow.titlePart1}
            <span className="text-gold">{t.workflow.titleGold}</span>
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-white/75 leading-relaxed">
            {t.workflow.subtitle}
          </p>
        </div>

        {/* Refined Architectural Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {t.workflow.steps.map((step, index) => {
            const Icon = stepIcons[index] || ClipboardCheck;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: EASE_OUT,
                }}
                className="bg-brand-darkest/55 rounded-2xl p-6 border border-white/12 hover:border-gold/45 transition-colors duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-bold tracking-[0.16em] text-gold uppercase">
                      {t.workflow.stage} {step.number}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-gold/12 border border-gold/25 text-gold flex items-center justify-center">
                      <Icon size={17} />
                    </div>
                  </div>

                  <h3 className="text-base sm:text-[17px] font-bold text-white mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-white/70 text-[13px] sm:text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-white/10">
                  <div className="h-0.5 w-8 bg-gold/60 rounded-full" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
