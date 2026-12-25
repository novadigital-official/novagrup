"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Faq() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="sss" className="py-20 sm:py-24 bg-surface-warm border-b border-black/[0.08] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-bold tracking-[0.14em] text-brand-base uppercase">
              {t.faq.badge}
            </p>
            <h2 className="text-3xl font-bold text-brand-deeper tracking-tight leading-tight">
              {t.faq.title}
            </h2>
          </div>

          <div className="lg:col-span-8 border-t border-brand-base/15">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="border-b border-brand-base/15">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-6 py-5 text-left cursor-pointer group"
                  >
                    <span className="text-base font-semibold text-brand-deeper group-hover:text-brand-base transition-colors leading-snug">
                      {item.q}
                    </span>
                    <span className="text-xl font-normal text-brand-base shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-black/68">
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
