"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function Faq() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="sss"
      className="py-20 sm:py-28 bg-[#F3EDE3] border-b border-[#24080E]/10 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-3 mb-3.5">
                <span className="h-[1.5px] w-8 bg-[#C8A24A]" aria-hidden="true" />
                <span className="text-[11px] font-bold tracking-[0.2em] text-[#5A1220] uppercase">
                  {t.faq.badge}
                </span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#24080E] tracking-[-0.02em] leading-[1.1]">
                {t.faq.title}
              </h2>
            </div>
          </div>

          <div className="lg:col-span-8 border-t border-[#24080E]/15">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="border-b border-[#24080E]/15"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-6 py-5 sm:py-6 text-left cursor-pointer group"
                  >
                    <span className="text-[15.5px] sm:text-[17px] font-semibold text-[#24080E] group-hover:text-[#5A1220] transition-colors leading-snug">
                      {item.q}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#5A1220] text-[#DEC073]"
                          : "bg-[#FFFDF9] text-[#5A1220] border border-[#24080E]/12"
                      }`}
                    >
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 text-sm sm:text-[15px] leading-relaxed text-[#24080E]/72">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
