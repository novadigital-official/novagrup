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
      className="py-20 sm:py-28 bg-[#FFFDF9] border-b border-[#24080E]/10 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 pb-7 border-b border-[#24080E]/10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-3.5">
              <span className="h-[1.5px] w-8 bg-[#C8A24A]" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#5A1220] uppercase">
                {t.whyUs.badge}
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#24080E] tracking-[-0.02em] leading-[1.08]">
              {t.whyUs.titlePart1}
              <span className="italic font-medium text-[#5A1220]">
                {t.whyUs.titlePart2}
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#24080E]/65 leading-relaxed max-w-md">
            {t.whyUs.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {t.whyUs.advantages.map((adv, index) => {
            const Icon = advantageIcons[index] || Scale;
            const spanClass = index < 3 ? "lg:col-span-2" : "lg:col-span-3";
            const isHighlighted = index === 0;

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
                className={`${spanClass} rounded-[24px] p-7 border transition-all duration-300 ${
                  isHighlighted
                    ? "editorial-espresso-surface text-[#FAF7F2] border-[#C8A24A]/35 shadow-[0_14px_36px_rgba(36,8,14,0.16)]"
                    : "bg-[#FAF7F2] text-[#24080E] border-[#24080E]/10 hover:border-[#C8A24A]"
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center ${
                      isHighlighted
                        ? "bg-[#C8A24A]/15 border border-[#C8A24A]/40 text-[#DEC073]"
                        : "bg-[#5A1220]/10 text-[#5A1220]"
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <span
                    className={`font-editorial text-lg font-semibold ${
                      isHighlighted ? "text-[#DEC073]" : "text-[#9A792D]"
                    }`}
                  >
                    0{index + 1}
                  </span>
                </div>

                <h3
                  className={`font-editorial text-xl sm:text-[22px] font-semibold mb-2.5 leading-snug ${
                    isHighlighted ? "text-[#FAF7F2]" : "text-[#24080E]"
                  }`}
                >
                  {adv.title}
                </h3>

                <p
                  className={`text-[13.5px] sm:text-sm leading-relaxed ${
                    isHighlighted ? "text-[#FAF7F2]/75" : "text-[#24080E]/68"
                  }`}
                >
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
