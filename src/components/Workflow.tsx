"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Workflow() {
  const { t } = useLanguage();

  return (
    <section id="is-akisi" className="py-20 sm:py-24 bg-[#F9F8F6] border-b border-black/[0.08] scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-xl space-y-2 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#181315] tracking-tight">
            {t.workflow.titlePart1}
            {t.workflow.titleGold}
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed">
            {t.workflow.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.workflow.steps.map((step) => (
            <div key={step.number} className="pt-5 border-t border-black/20 space-y-2">
              <h3 className="text-base font-semibold text-[#181315]">{step.title}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
