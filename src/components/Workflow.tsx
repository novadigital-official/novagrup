"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Workflow() {
  const { t } = useLanguage();

  return (
    <section id="is-akisi" className="py-24 sm:py-28 bg-[#3E060C] text-white scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-xl space-y-3 mb-16">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-white/65">
            {t.workflow.badge}
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
            {t.workflow.title}
          </h2>
          <p className="text-base text-white/75 leading-relaxed">
            {t.workflow.subtitle}
          </p>
        </div>

        {/* Clean Architectural Horizontal Timeline (Zero Nested Boxes) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {t.workflow.steps.map((step) => (
            <div key={step.number} className="pt-6 border-t border-white/25 space-y-3">
              <span className="block text-xs font-medium tracking-[0.16em] text-white/55">
                {step.number}
              </span>
              <h3 className="text-base font-semibold text-white leading-snug">
                {step.title}
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
