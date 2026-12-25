"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Faq() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="sss" className="py-20 sm:py-24 bg-[#F8F5F0] border-b border-black/[0.08] scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-sm font-semibold text-[#6B1525]">{t.faq.badge}</p>
            <h2 className="text-3xl font-bold text-[#2B0910] tracking-tight leading-tight">
              {t.faq.title}
            </h2>
          </div>

          <div className="lg:col-span-8 border-t border-black/15">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="border-b border-black/15">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-6 py-5 text-left cursor-pointer"
                  >
                    <span className="text-base font-semibold text-[#2B0910] leading-snug">
                      {item.q}
                    </span>
                    <span className="text-xl font-normal text-[#6B1525] shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-neutral-600">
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
