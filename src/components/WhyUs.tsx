"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";

export default function WhyUs() {
  const { t } = useLanguage();

  return (
    <section
      id="neden-nova"
      className="py-16 sm:py-24 lg:py-32 bg-[#3B060D] text-white border-b border-white/10 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] lg:aspect-[4/3] w-full rounded-sm overflow-hidden bg-black/30 ring-1 ring-white/15">
              <Image
                src="/images/nova-office-advisory.jpg"
                alt="NOVA Global Antalya danışmanlık ofisinde birebir görüşme"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E8C9CE]">
                {t.whyUs.badge}
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
                {t.whyUs.title}
              </h2>
              <p className="text-[15px] sm:text-base text-white/80 leading-relaxed">
                {t.whyUs.subtitle}
              </p>
            </div>

            <div className="divide-y divide-white/15 border-y border-white/15">
              {t.whyUs.advantages.map((adv, idx) => (
                <div key={adv.title} className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6">
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="text-xs font-medium text-[#E8C9CE]/80">0{idx + 1}</span>
                    <h3 className="text-sm font-semibold text-white">{adv.title}</h3>
                  </div>
                  <p className="sm:col-span-7 text-sm text-white/80 leading-relaxed pl-7 sm:pl-0">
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
