"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Faq() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="sss"
      className="py-24 sm:py-32 bg-[#F7F3EE] text-[#1A1315] border-b border-[#5B0810]/12 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#5B0810]">
              {t.faq.badge}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#1A1315] tracking-[-0.03em] leading-tight">
              {t.faq.title}
            </h2>
          </div>

          <div className="lg:col-span-8 border-t border-[#5B0810]/20">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="border-b border-[#5B0810]/20">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-6 py-6 text-left cursor-pointer"
                  >
                    <span className="text-base font-medium text-[#1A1315] leading-snug">
                      {item.q}
                    </span>
                    <span className="text-2xl font-extralight text-[#5B0810] shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="pb-6 pr-8 text-sm leading-relaxed text-neutral-600">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
