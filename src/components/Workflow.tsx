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
      className="py-20 sm:py-28 editorial-espresso-surface border-y border-[#C8A24A]/25 text-[#FAF7F2] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 pb-7 border-b border-[#C8A24A]/20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-3.5">
              <span className="h-[1.5px] w-8 bg-[#C8A24A]" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#DEC073] uppercase">
                {t.workflow.badge}
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#FAF7F2] tracking-[-0.02em] leading-[1.08]">
              {t.workflow.titlePart1}
              <span className="italic font-medium text-[#DEC073]">
                {t.workflow.titleGold}
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#FAF7F2]/70 leading-relaxed max-w-md">
            {t.workflow.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
                className="bg-[#170408]/65 rounded-[22px] p-6 sm:p-7 border border-[#C8A24A]/20 hover:border-[#DEC073]/60 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-editorial text-2xl font-semibold text-[#DEC073] leading-none">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-[#C8A24A]/12 border border-[#C8A24A]/30 text-[#DEC073] flex items-center justify-center">
                      <Icon size={17} />
                    </div>
                  </div>

                  <p className="text-[10px] font-bold tracking-[0.18em] text-[#C8A24A]/80 uppercase mb-2">
                    {t.workflow.stage} {step.number}
                  </p>
                  <h3 className="font-editorial text-xl font-semibold text-[#FAF7F2] mb-2.5 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-[#FAF7F2]/68 text-[13.5px] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-7 pt-3.5 border-t border-white/10">
                  <div className="h-[1.5px] w-10 bg-gradient-to-r from-[#C8A24A] to-transparent" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
