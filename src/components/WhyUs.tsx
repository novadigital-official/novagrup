"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function WhyUs() {
  const { t } = useLanguage();

  return (
    <section id="neden-nova" className="py-20 sm:py-24 bg-white border-b border-black/[0.08] scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-xl space-y-2 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#181315] tracking-tight">
            {t.whyUs.titlePart1}
            {t.whyUs.titlePart2}
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed">
            {t.whyUs.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.whyUs.advantages.map((adv) => (
            <div
              key={adv.title}
              className="bg-[#F9F8F6] rounded-2xl p-6 border border-black/[0.08] space-y-2"
            >
              <h3 className="text-base font-semibold text-[#181315]">{adv.title}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{adv.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
