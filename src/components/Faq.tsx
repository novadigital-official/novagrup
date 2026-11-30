"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function Faq() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="sss"
      className="py-14 sm:py-20 bg-surface-warm/60 border-b border-black/[0.06] scroll-mt-16"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="text-center mb-8 sm:mb-10"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-brand-base/[0.08] text-brand-base text-[11px] font-bold tracking-[0.16em] uppercase mb-3">
            {t.faq.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-brand-deeper tracking-[-0.025em] leading-tight">
            {t.faq.title}
          </h2>
        </motion.div>

        <div className="space-y-2.5">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`bg-white rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "border-gold/55 shadow-[0_6px_22px_rgba(46,10,17,0.06)]"
                    : "border-black/[0.07] hover:border-black/15"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-[15px] font-bold text-brand-deeper leading-snug">
                    {item.q}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? "bg-brand-deeper text-gold rotate-180"
                        : "bg-surface-warm text-brand-base"
                    }`}
                  >
                    <ChevronDown size={15} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-4 text-[13px] sm:text-sm leading-relaxed text-black/70">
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
    </section>
  );
}
