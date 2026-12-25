"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Workflow() {
  const { t } = useLanguage();

  return (
    <section
      id="is-akisi"
      className="py-16 sm:py-24 lg:py-28 bg-[#F7F3EE] text-[#1A1315] border-b border-[#5B0810]/12 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-xl space-y-2.5 mb-10 sm:mb-14">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {t.workflow.steps.map((step) => (
            <div
              key={step.number}
              className="bg-white border border-[#5B0810]/12 rounded-md p-5 sm:p-6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl sm:text-3xl font-light tracking-[-0.03em] text-[#5B0810]">
                  {step.number}
                </span>
                <span className="h-px flex-1 ml-4 bg-[#5B0810]/15" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#1A1315] leading-snug">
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
