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
      className="py-14 sm:py-20 bg-gradient-to-b from-brand-deeper via-brand-dark to-brand-deeper border-y border-gold/15 text-white relative overflow-hidden scroll-mt-16"
    >
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-gold/[0.06] blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-brand-light/15 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <span className="inline-block px-3.5 py-1 rounded-full border border-gold/30 bg-gold/10 text-gold text-[11px] font-bold tracking-[0.16em] uppercase mb-3">
            {t.workflow.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-[-0.025em] leading-tight">
            {t.workflow.titlePart1}
            <span className="text-gradient-gold">{t.workflow.titleGold}</span>
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-white/70 leading-relaxed">
            {t.workflow.subtitle}
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 relative">
          {t.workflow.steps.map((step, index) => {
            const Icon = stepIcons[index] || ClipboardCheck;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.07,
                  ease: EASE_OUT,
                }}
                className="relative bg-white/[0.045] backdrop-blur-xl rounded-2xl p-5 sm:p-6 border border-white/10 hover:border-gold/45 hover:bg-white/[0.075] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-black text-gold/25 group-hover:text-gold/65 transition-colors tracking-tight">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/30 text-gold flex items-center justify-center group-hover:bg-gold group-hover:text-brand-deeper transition-all duration-300">
                      <Icon size={18} />
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 leading-snug group-hover:text-gold transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-white/70 text-[13px] sm:text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-semibold text-gold/80">
                  <span>
                    {t.workflow.stage} {index + 1}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
