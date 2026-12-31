"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { scrollToSection } from "@/lib/scroll";
import { Reveal } from "./Reveal";

export default function StatsBar() {
  const { language, t } = useLanguage();

  const jumpToOperations = (e: React.MouseEvent<HTMLAnchorElement>) => {
    window.dispatchEvent(new CustomEvent("nova-filter-category", { detail: "operations" }));
    scrollToSection(e, "hizmetler");
  };

  const residenceHref =
    language === "en" ? "/en/antalya-residence-permit" : "/antalya-ikamet-izni-danismanligi";
  const workPermitHref =
    language === "en" ? "/en/turkey-work-permit-6735" : "/calisma-izni-dosya-danismanligi";
  const studentVisaHref =
    language === "en"
      ? "/en/turkey-student-visa-private-universities"
      : "/ogrenci-vizesi-danismanligi";

  return (
    <section
      aria-label={language === "tr" ? "Hizmet birimleri" : "Service divisions"}
      className="py-16 sm:py-24 lg:py-28 bg-ivory-editorial text-[#1A1315] border-b border-[#5B0810]/12"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#1A1315] leading-[1.15] tracking-[-0.025em]">
                {t.overview.title}
              </h2>
              <p className="text-[15px] sm:text-base text-neutral-700 leading-relaxed">
                {t.overview.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white border border-[#5B0810]/12 hover:border-[#5B0810]/30 hover:shadow-md transition-all duration-300 rounded-md p-5 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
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
                  <h3 className="text-[15px] font-semibold text-[#1A1315]">
                    {t.overview.track2Title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {t.overview.track2Desc}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs font-semibold text-[#5B0810]">
                  <Link href={residenceHref} className="hover:underline">
                    {t.overview.track2Link1}
                  </Link>
                  <Link href={workPermitHref} className="hover:underline">
                    {language === "tr" ? "Çalışma İzni" : "Work Permit"}
                  </Link>
                  <Link href={studentVisaHref} className="hover:underline">
                    {t.overview.track2Link2}
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-6 space-y-2.5">
            <div className="relative aspect-[16/10] w-full rounded-md overflow-hidden bg-[#2B0409] ring-1 ring-[#5B0810]/15">
              <Image
                src="/images/nova-congress-hall.jpg"
                alt="NOVA Global Antalya kurumsal organizasyon ve kongre salonu"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
            <div className="flex items-center justify-between gap-3 text-[11px] tracking-[0.12em] uppercase text-[#5B0810]/85 pt-0.5">
              <span>{t.overview.photoCaptionLeft}</span>
              <span className="whitespace-nowrap shrink-0">{t.overview.photoCaptionRight}</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
