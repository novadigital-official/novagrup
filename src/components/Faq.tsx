"use client";

import { useState } from "react";
import { Phone, Plus } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { Reveal } from "./Reveal";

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
          <Reveal className="lg:col-span-4 space-y-4">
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
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-sm bg-white border border-[#5B0810]/15 text-sm font-semibold text-[#5B0810] hover:bg-[#5B0810] hover:text-white hover:border-[#5B0810] transition-all duration-300"
            >
              <Phone size={15} />
              <span>0507 087 17 89</span>
            </a>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-8 bg-white border border-[#5B0810]/12 rounded-md divide-y divide-[#5B0810]/12 shadow-sm">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="px-5 sm:px-6">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[58px] flex items-center justify-between gap-4 sm:gap-6 py-4 sm:py-5 text-left cursor-pointer group"
                  >
                    <span className="text-[15px] sm:text-base font-medium text-[#1A1315] group-hover:text-[#5B0810] transition-colors leading-snug">
                      {item.q}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-[#5B0810] text-white rotate-45"
                          : "bg-[#F7F3EE] text-[#5B0810] group-hover:bg-[#5B0810]/10"
                      }`}
                    >
                      <Plus size={15} />
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pr-2 sm:pr-8 text-sm leading-relaxed text-neutral-700">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
