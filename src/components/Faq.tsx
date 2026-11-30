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
      className="py-16 sm:py-24 bg-surface-warm border-b border-black/[0.07] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Sticky Editorial Heading */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="h-px w-6 bg-brand-base" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-[0.18em] text-brand-base uppercase">
                  {t.faq.badge}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-brand-deeper tracking-[-0.025em] leading-[1.18]">
                {t.faq.title}
              </h2>
            </div>
          </div>

          {/* Right Clean Hairline Accordion */}
          <div className="lg:col-span-8 border-t border-black/10">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="border-b border-black/10"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-6 py-5 text-left cursor-pointer group"
                  >
                    <span className="text-[15px] sm:text-base font-semibold text-brand-deeper group-hover:text-brand-base transition-colors leading-snug">
                      {item.q}
                    </span>
                    <span className="text-brand-base shrink-0">
                      {isOpen ? <Minus size={17} /> : <Plus size={17} />}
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
                        <p className="pb-5 pr-8 text-sm leading-relaxed text-black/65">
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
