"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Faq() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="sss"
      className="py-16 sm:py-24 lg:py-32 bg-[#F7F3EE] text-[#1A1315] border-b border-[#5B0810]/12 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-2.5 sm:space-y-3">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5B0810]">
              {t.faq.badge}
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold text-[#1A1315] tracking-[-0.025em] leading-tight">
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
                    className="w-full min-h-[56px] flex items-center justify-between gap-4 sm:gap-6 py-4 sm:py-6 text-left cursor-pointer"
                  >
                    <span className="text-[15px] sm:text-base font-medium text-[#1A1315] leading-snug">
                      {item.q}
                    </span>
                    <span className="text-2xl font-extralight text-[#5B0810] shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="pb-5 sm:pb-6 pr-2 sm:pr-8 text-sm leading-relaxed text-neutral-700">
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
