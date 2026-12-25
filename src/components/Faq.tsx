"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Faq() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="sss"
      className="py-16 sm:py-24 lg:py-28 bg-ivory-editorial text-[#1A1315] border-b border-[#5B0810]/12 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5B0810]">
                {t.faq.badge}
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#1A1315] tracking-[-0.025em] leading-tight">
                {t.faq.title}
              </h2>
            </div>
            <p className="text-sm text-neutral-600 leading-relaxed">
              {t.faq.sideNote}
            </p>
            <a
              href="tel:+905070871789"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-sm bg-white border border-[#5B0810]/15 text-sm font-semibold text-[#5B0810] hover:border-[#5B0810] transition-colors"
            >
              <Phone size={15} />
              <span>0507 087 17 89</span>
            </a>
          </div>

          <div className="lg:col-span-8 bg-white border border-[#5B0810]/12 rounded-md divide-y divide-[#5B0810]/12">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="px-5 sm:px-6">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[58px] flex items-center justify-between gap-4 sm:gap-6 py-4 sm:py-5 text-left cursor-pointer"
                  >
                    <span className="text-[15px] sm:text-base font-medium text-[#1A1315] leading-snug">
                      {item.q}
                    </span>
                    <span className="text-2xl font-extralight text-[#5B0810] shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="pb-5 pr-2 sm:pr-8 text-sm leading-relaxed text-neutral-700">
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
