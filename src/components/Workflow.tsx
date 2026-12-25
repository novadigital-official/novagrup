"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Workflow() {
  const { t } = useLanguage();

  return (
    <section id="is-akisi" className="py-20 sm:py-24 bg-[#F8F5F0] border-b border-black/[0.08] scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-xl space-y-2 mb-12">
          <p className="text-sm font-semibold text-[#6B1525]">{t.workflow.badge}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2B0910] tracking-tight">
            {t.workflow.title}
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed">
            {t.workflow.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.workflow.steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-2xl p-6 border border-black/[0.08] space-y-2"
            >
              <h3 className="text-base font-bold text-[#2B0910]">{step.title}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
