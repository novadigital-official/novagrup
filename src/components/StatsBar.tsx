"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { scrollToSection } from "@/lib/scroll";
import { Reveal } from "./Reveal";

export default function StatsBar() {
  const { t } = useLanguage();

  const jumpToOperations = (e: React.MouseEvent<HTMLAnchorElement>) => {
    window.dispatchEvent(new CustomEvent("nova-filter-category", { detail: "operations" }));
    scrollToSection(e, "hizmetler");
  };

  return (
    <section
      aria-label="Hizmet kanalları"
      className="py-16 sm:py-24 lg:py-28 bg-ivory-editorial text-[#1A1315] border-b border-[#5B0810]/12"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Clear Audience Routing (Businesses vs Individuals) */}
          <Reveal className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5B0810]">
                {t.overview.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#1A1315] leading-[1.15] tracking-[-0.025em]">
                {t.overview.title}
              </h2>
              <p className="text-[15px] sm:text-base text-neutral-700 leading-relaxed">
                {t.overview.subtitle}
              </p>
            </div>

            {/* Two Distinct Structured Audience Lanes (Zero Overlap With WhyUs) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white border border-[#5B0810]/12 hover:border-[#5B0810]/30 hover:shadow-md transition-all duration-300 rounded-md p-5 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5B0810]">
                    01 · Kurumsal
                  </span>
                  <h3 className="text-[15px] font-semibold text-[#1A1315]">
                    {t.overview.track1Title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {t.overview.track1Desc}
                  </p>
                </div>
                <a
                  href="#hizmetler"
                  onClick={jumpToOperations}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B0810] hover:text-[#2B0409] transition-colors cursor-pointer"
                >
                  <span>{t.overview.track1Cta}</span>
                  <ArrowRight size={13} />
                </a>
              </div>

              <div className="bg-white border border-[#5B0810]/12 hover:border-[#5B0810]/30 hover:shadow-md transition-all duration-300 rounded-md p-5 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5B0810]">
                    02 · Bireysel
                  </span>
                  <h3 className="text-[15px] font-semibold text-[#1A1315]">
                    {t.overview.track2Title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {t.overview.track2Desc}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-[#5B0810]">
                  <Link href="/antalya-ikamet-izni-danismanligi" className="hover:underline">
                    {t.overview.track2Link1} →
                  </Link>
                  <Link href="/ogrenci-vizesi-danismanligi" className="hover:underline">
                    {t.overview.track2Link2} →
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Documentary Factory Floor Visual Bridging Into Services */}
          <Reveal delayMs={120} className="lg:col-span-6 space-y-2.5">
            <div className="relative aspect-[16/10] w-full rounded-md overflow-hidden bg-[#2B0409] ring-1 ring-[#5B0810]/15">
              <Image
                src="/images/nova-factory-operations.jpg"
                alt="Antalya üretim ve paketleme tesisinde çalışan saha ekibi"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
            <div className="flex items-center justify-between gap-3 text-[11px] tracking-[0.12em] uppercase text-[#5B0810]/80 pt-0.5">
              <span>{t.overview.photoCaptionLeft}</span>
              <span className="whitespace-nowrap shrink-0">{t.overview.photoCaptionRight}</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
