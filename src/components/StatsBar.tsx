"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function StatsBar() {
  const { t } = useLanguage();

  const stats = [
    {
      index: "01",
      value: t.stats.stat1Value,
      label: t.stats.stat1Label,
      subtext: t.stats.stat1Sub,
    },
    {
      index: "02",
      value: t.stats.stat2Value,
      label: t.stats.stat2Label,
      subtext: t.stats.stat2Sub,
    },
    {
      index: "03",
      value: t.stats.stat3Value,
      label: t.stats.stat3Label,
      subtext: t.stats.stat3Sub,
    },
    {
      index: "04",
      value: t.stats.stat4Value,
      label: t.stats.stat4Label,
      subtext: t.stats.stat4Sub,
    },
  ];

  return (
    <section
      aria-label="Operational highlights"
      className="relative z-20 editorial-espresso-surface border-y border-[#C8A24A]/30 text-[#FAF7F2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#C8A24A]/20">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.index}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
              className={`py-7 sm:py-9 lg:px-7 first:lg:pl-0 last:lg:pr-0 ${
                idx === 1 ? "sm:border-l sm:border-[#C8A24A]/20" : ""
              } ${
                idx === 2
                  ? "sm:border-t lg:border-t-0 sm:border-[#C8A24A]/20"
                  : ""
              } ${
                idx === 3
                  ? "sm:border-t sm:border-l lg:border-t-0 sm:border-[#C8A24A]/20"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold tracking-[0.22em] text-[#C8A24A]/80 uppercase">
                  {stat.index}
                </span>
                <span className="h-px w-8 bg-[#C8A24A]/35" aria-hidden="true" />
              </div>

              <p className="font-editorial text-[26px] sm:text-[30px] font-semibold text-[#DEC073] leading-none tracking-[-0.01em] tabular-nums">
                {stat.value}
              </p>

              <p className="mt-2.5 text-[12px] font-bold tracking-[0.08em] uppercase text-[#FAF7F2]">
                {stat.label}
              </p>

              <p className="mt-1 text-[12.5px] text-[#FAF7F2]/60 leading-relaxed">
                {stat.subtext}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
