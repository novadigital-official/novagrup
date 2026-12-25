"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function StatsBar() {
  const { t } = useLanguage();

  const stats = [
    { value: t.stats.stat1Value, label: t.stats.stat1Label, sub: t.stats.stat1Sub },
    { value: t.stats.stat2Value, label: t.stats.stat2Label, sub: t.stats.stat2Sub },
    { value: t.stats.stat3Value, label: t.stats.stat3Label, sub: t.stats.stat3Sub },
    { value: t.stats.stat4Value, label: t.stats.stat4Label, sub: t.stats.stat4Sub },
  ];

  return (
    <section aria-label="Temel standartlar" className="bg-brand-darkest border-b border-gold/25 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-gold/15">
          {stats.map((stat) => (
            <div key={stat.value} className="py-6 sm:py-8 lg:px-6 first:lg:pl-0 last:lg:pr-0">
              <p className="text-lg sm:text-xl font-bold text-gold-light tracking-tight">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-semibold text-white/95">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-white/60 leading-relaxed">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
