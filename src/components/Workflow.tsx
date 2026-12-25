"use client";

import { ClipboardCheck, FileText, UserCheck2, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const stepIcons = [ClipboardCheck, FileText, UserCheck2, ShieldCheck];

export default function Workflow() {
  const { t } = useLanguage();

  return (
    <section
      id="is-akisi"
      className="py-20 sm:py-24 hero-mesh border-y border-gold/25 text-white scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-2">
          <p className="text-xs font-bold tracking-[0.14em] text-gold-light uppercase">
            {t.workflow.badge}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {t.workflow.titlePart1}
            <span className="text-gold-light">{t.workflow.titleGold}</span>
          </h2>
          <p className="text-sm sm:text-base text-white/75 leading-relaxed">
            {t.workflow.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.workflow.steps.map((step, index) => {
            const Icon = stepIcons[index] || ClipboardCheck;
            return (
              <div
                key={step.number}
                className="bg-brand-darkest/55 rounded-2xl p-6 border border-gold/20 hover:border-gold/55 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/30 text-gold-light flex items-center justify-center mb-5">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-white/75 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
