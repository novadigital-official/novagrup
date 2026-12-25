"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { Reveal } from "./Reveal";

export default function Workflow() {
  const { t } = useLanguage();

  return (
    <section
      id="is-akisi"
      className="py-16 sm:py-24 lg:py-28 bg-ivory-editorial text-[#1A1315] border-b border-[#5B0810]/12 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <Reveal className="max-w-2xl mx-auto text-center space-y-2.5 mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-4xl font-semibold text-[#1A1315] tracking-[-0.025em]">
            {t.workflow.title}
          </h2>
          <p className="text-[15px] sm:text-base text-neutral-700 leading-relaxed">
            {t.workflow.subtitle}
          </p>
        </Reveal>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {/* Desktop Horizontal Connecting Line Behind Cards */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-gradient-to-r from-[#5B0810]/10 via-[#5B0810]/30 to-[#5B0810]/10 z-0"
          />

          {t.workflow.steps.map((step, idx) => (
            <Reveal key={step.number} delayMs={idx * 90} className="relative z-10 h-full">
              <div className="group h-full bg-white border border-[#5B0810]/12 hover:border-[#5B0810]/40 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#5B0810]/10 transition-all duration-300 rounded-md p-5 sm:p-6 space-y-3.5 text-center">
                <div className="w-11 h-11 mx-auto rounded-full bg-[#F7F3EE] border border-[#5B0810]/20 group-hover:bg-[#5B0810] group-hover:border-[#5B0810] group-hover:scale-110 transition-all duration-300 flex items-center justify-center">
                  <span className="text-sm font-semibold tracking-wider text-[#5B0810] group-hover:text-white transition-colors">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#1A1315] leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
