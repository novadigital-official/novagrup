"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";

export default function WhyUs() {
  const { t } = useLanguage();

  return (
    <section
      id="neden-nova"
      className="py-24 sm:py-32 bg-[#3B060D] text-white border-b border-white/10 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Left: Clean Editorial Operations Photography */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-sm overflow-hidden bg-black/30 ring-1 ring-white/15">
              <Image
                src="/images/nova-hero-operations.jpg"
                alt="NOVA Global Antalya otel ve tesis yönetim ekibi"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-right"
              />
            </div>
          </div>

          {/* Right: Hairline Institutional Standards on Deep Wine Burgundy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#E8C9CE]">
                {t.whyUs.badge}
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-[-0.03em]">
                {t.whyUs.title}
              </h2>
              <p className="text-base text-white/75 leading-relaxed">
                {t.whyUs.subtitle}
              </p>
            </div>

            <div className="divide-y divide-white/15 border-y border-white/15">
              {t.whyUs.advantages.map((adv, idx) => (
                <div key={adv.title} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="text-xs font-medium text-[#E8C9CE]/75">0{idx + 1}</span>
                    <h3 className="text-sm font-semibold text-white">{adv.title}</h3>
                  </div>
                  <p className="sm:col-span-7 text-sm text-white/75 leading-relaxed">
                    {adv.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
