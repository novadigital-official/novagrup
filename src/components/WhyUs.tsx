"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";

export default function WhyUs() {
  const { t } = useLanguage();

  return (
    <section id="neden-nova" className="py-24 sm:py-28 bg-white border-b border-black/[0.08] scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Left: Clean Editorial Photography */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#F5F2ED]">
              <Image
                src="/images/nova-advisory-office.jpg"
                alt="NOVA Global Antalya danışmanlık ofisi"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: Hairline Institutional Standards List (Zero Repetitive Boxes) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#5B0810]">
                {t.whyUs.badge}
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#181516] tracking-[-0.025em]">
                {t.whyUs.title}
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed">
                {t.whyUs.subtitle}
              </p>
            </div>

            <div className="divide-y divide-black/10 border-t border-black/10">
              {t.whyUs.advantages.map((adv) => (
                <div key={adv.title} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                  <h3 className="sm:col-span-4 text-sm font-semibold text-[#181516]">
                    {adv.title}
                  </h3>
                  <p className="sm:col-span-8 text-sm text-neutral-600 leading-relaxed">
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
