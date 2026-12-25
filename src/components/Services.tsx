"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { ServiceCategory } from "@/lib/i18n";
import { scrollToSection } from "@/lib/scroll";

const departmentMedia: Record<string, { image: string; objectPos: string }> = {
  fb_service: { image: "/images/nova-banquet-hall.jpg", objectPos: "object-center" },
  factory_ops: { image: "/images/nova-factory-operations.jpg", objectPos: "object-center" },
  housekeeping: { image: "/images/nova-hotel-housekeeping.jpg", objectPos: "object-center" },
  work_permit: { image: "/images/nova-grants-meeting.jpg", objectPos: "object-center" },
  permit_visa_advisory: { image: "/images/nova-office-advisory.jpg", objectPos: "object-center" },
  congress_events: { image: "/images/nova-congress-hall.jpg", objectPos: "object-center" },
};

export default function Services() {
  const { language, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>("all");

  useEffect(() => {
    const handleCategoryJump = (evt: Event) => {
      const cat = (evt as CustomEvent<ServiceCategory>).detail;
      if (cat === "all" || cat === "operations" || cat === "advisory") {
        setActiveFilter(cat);
      }
    };
    window.addEventListener("nova-filter-category", handleCategoryJump);
    return () => window.removeEventListener("nova-filter-category", handleCategoryJump);
  }, []);

  const visibleDepartments =
    activeFilter === "all"
      ? t.services.departments
      : t.services.departments.filter((d) => d.category === activeFilter);

  const handleSelectService = (
    e: React.MouseEvent<HTMLAnchorElement>,
    serviceKey: string
  ) => {
    window.dispatchEvent(new CustomEvent("nova-select-service", { detail: serviceKey }));
    scrollToSection(e, "iletisim");
  };

  return (
    <section
      id="hizmetler"
      className="py-16 sm:py-24 lg:py-28 bg-[#3B060D] text-white border-b border-white/10 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Clean Header + Compact Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-xl space-y-2.5">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E8C9CE]">
              {t.services.badge}
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
              {t.services.title}
            </h2>
            <p className="text-[15px] sm:text-base text-white/80 leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 bg-[#2B0409] p-1 rounded-md border border-white/15 self-start lg:self-auto overflow-x-auto max-w-full no-scrollbar">
            {t.services.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3.5 sm:px-4 py-2 text-xs sm:text-[13px] font-semibold rounded-sm whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#F7F3EE] text-[#2B0409]"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 6 Crisp Warm-Ivory Cards on Deep Wine Burgundy (100% Scannable, Zero Text-Wall Clutter) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {visibleDepartments.map((dept) => {
            const media = departmentMedia[dept.key];
            const imageSrc = media?.image || "/images/nova-office-advisory.jpg";
            const objectPos = media?.objectPos || "object-center";

            return (
              <article
                key={dept.key}
                className="group bg-[#F7F3EE] text-[#1A1315] rounded-md overflow-hidden shadow-lg shadow-black/25 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#2B0409]">
                    <Image
                      src={imageSrc}
                      alt={dept.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className={`object-cover ${objectPos} group-hover:scale-[1.03] transition-transform duration-500 ease-out`}
                    />
                  </div>

                  <div className="p-5 sm:p-6 space-y-2.5">
                    <span className="inline-block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5B0810]">
                      {dept.tag}
                    </span>
                    <h3 className="text-[17px] sm:text-lg font-semibold text-[#1A1315] leading-snug">
                      {dept.title}
                    </h3>
                    <p className="text-sm text-neutral-700 leading-relaxed">
                      {dept.description}
                    </p>
                  </div>
                </div>

                {/* Crisp Card Footer Bar With Direct Quote + Dedicated Guide Links Where Applicable */}
                <div className="px-5 sm:px-6 py-3.5 border-t border-[#5B0810]/12 bg-[#EFE9E1]/65 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href="#iletisim"
                    onClick={(e) => handleSelectService(e, dept.key)}
                    className="inline-flex items-center gap-1.5 min-h-[36px] text-sm font-semibold text-[#5B0810] hover:text-[#2B0409] transition-colors cursor-pointer"
                  >
                    <span>{t.services.ctaCard}</span>
                    <ArrowRight size={14} />
                  </a>

                  {dept.key === "work_permit" && (
                    <Link
                      href="/calisma-izni-dosya-danismanligi"
                      className="text-xs font-medium text-neutral-600 hover:text-[#5B0810] underline underline-offset-4"
                    >
                      {language === "tr" ? "Evrak Rehberi" : "Guide"}
                    </Link>
                  )}

                  {dept.key === "permit_visa_advisory" && (
                    <div className="flex items-center gap-3 text-xs font-medium text-neutral-600">
                      <Link
                        href="/antalya-ikamet-izni-danismanligi"
                        className="hover:text-[#5B0810] underline underline-offset-4"
                      >
                        {language === "tr" ? "İkamet" : "Residence"}
                      </Link>
                      <span className="text-[#5B0810]/30">|</span>
                      <Link
                        href="/ogrenci-vizesi-danismanligi"
                        className="hover:text-[#5B0810] underline underline-offset-4"
                      >
                        {language === "tr" ? "Öğrenci Vizesi" : "Student Visa"}
                      </Link>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
