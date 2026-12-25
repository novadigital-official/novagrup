"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function StatsBar() {
  const { t } = useLanguage();

  const stats = [
    { value: t.stats.stat1Value, sub: t.stats.stat1Sub },
    { value: t.stats.stat2Value, sub: t.stats.stat2Sub },
    { value: t.stats.stat3Value, sub: t.stats.stat3Sub },
    { value: t.stats.stat4Value, sub: t.stats.stat4Sub },
  ];

  return (
    <section aria-label="Temel standartlar" className="bg-[#F9F8F6] border-b border-black/[0.08]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.value} className="space-y-1">
              <p className="text-lg font-bold text-[#181315] tracking-tight">{stat.value}</p>
              <p className="text-sm text-neutral-600 leading-relaxed">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
