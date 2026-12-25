"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Workflow() {
  const { t } = useLanguage();

  return (
    <section
      id="is-akisi"
      className="py-16 sm:py-24 lg:py-32 bg-[#F7F3EE] text-[#1A1315] border-b border-[#5B0810]/12 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-xl space-y-3 mb-10 sm:mb-16">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5B0810]">
            {t.workflow.badge}
          </p>
          <h2 className="text-2xl sm:text-4xl font-semibold text-[#1A1315] tracking-[-0.025em]">
            {t.workflow.title}
          </h2>
          <p className="text-[15px] sm:text-base text-neutral-700 leading-relaxed">
            {t.workflow.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {t.workflow.steps.map((step) => (
            <div key={step.number} className="pt-6 border-t border-[#5B0810]/25 space-y-2.5 sm:space-y-3">
              <span className="block text-3xl sm:text-4xl font-extralight tracking-[-0.04em] text-[#5B0810]">
                {step.number}
              </span>
              <h3 className="text-base font-semibold text-[#1A1315] leading-snug pt-0.5">
                {step.title}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
