"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { ServiceCategory } from "@/lib/i18n";
import { scrollToSection } from "@/lib/scroll";

const departmentMedia: Record<string, { image: string; objectPos: string }> = {
  international_workforce: { image: "/images/international-workforce.jpg", objectPos: "object-[50%_18%]" },
  animation_concert: { image: "/images/hotel-animation-concert.jpg", objectPos: "object-center" },
  housekeeping: { image: "/images/hotel-housekeeping.png", objectPos: "object-[50%_18%]" },
  fb_service: { image: "/images/hotel-waiter.png", objectPos: "object-[50%_14%]" },
  warehouse_logistics: { image: "/images/factory-operations.jpg", objectPos: "object-[50%_62%]" },
  congress_events: { image: "/images/hotel-event.png", objectPos: "object-[50%_42%]" },
  government_incentives: { image: "/images/grant-incentive-consulting.jpg", objectPos: "object-[50%_20%]" },
};

export default function Services() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>("all");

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
    <section id="hizmetler" className="py-20 sm:py-24 bg-surface-warm scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-brand-base/12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold tracking-[0.14em] text-brand-base uppercase">
              {t.services.badge}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-deeper tracking-tight">
              {t.services.titlePart1}
              {t.services.titlePart2}
            </h2>
            <p className="text-sm sm:text-base text-black/65 leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {t.services.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors border cursor-pointer ${
                    isActive
                      ? "bg-brand-base text-white border-brand-base shadow-sm"
                      : "bg-white text-brand-deeper/80 border-black/10 hover:border-brand-base/40 hover:text-brand-base"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            activeFilter === "all"
              ? "md:grid-cols-2 lg:grid-cols-6"
              : visibleDepartments.length === 2
                ? "md:grid-cols-2"
                : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {visibleDepartments.map((dept, index) => {
            const media = departmentMedia[dept.key];
            const imageSrc = media?.image || "/images/hotel-housekeeping.png";
            const objectPos = media?.objectPos || "object-center";
            const bentoSpan =
              activeFilter === "all"
                ? index < 2 || index >= 5
                  ? "lg:col-span-3"
                  : "lg:col-span-2"
                : "";
            const isSpotlight = dept.featured && activeFilter === "all";

            return (
              <article
                key={dept.key}
                className={`${bentoSpan} group bg-white rounded-2xl overflow-hidden border border-black/[0.08] hover:border-gold/70 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between`}
              >
                <div>
                  <div
                    className={`relative w-full overflow-hidden bg-brand-deeper/5 ${
                      isSpotlight ? "h-56 sm:h-64" : "h-48 sm:h-52"
                    }`}
                  >
                    <Image
                      src={imageSrc}
                      alt={dept.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                      className={`object-cover ${objectPos} group-hover:scale-[1.03] transition-transform duration-500`}
                    />
                  </div>

                  <div className="p-6 pb-2">
                    <p className="text-xs font-semibold text-brand-base mb-1.5">{dept.tag}</p>
                    <h3 className="text-lg sm:text-xl font-bold text-brand-deeper group-hover:text-brand-base transition-colors leading-snug">
                      {dept.title}
                    </h3>
                    <p className="text-black/65 text-sm leading-relaxed mt-2">
                      {dept.description}
                    </p>

                    {(isSpotlight || activeFilter !== "all") && dept.features && (
                      <ul className="mt-4 pt-4 border-t border-black/[0.07] space-y-2">
                        {dept.features.slice(0, 3).map((feat) => (
                          <li key={feat} className="flex items-start gap-2 text-xs sm:text-[13px] text-black/75">
                            <Check size={14} className="text-brand-base shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4">
                  <a
                    href="#iletisim"
                    onClick={(e) => handleSelectService(e, dept.key)}
                    className={`w-full inline-flex items-center justify-center py-2.5 px-4 rounded-xl font-semibold text-sm transition-colors cursor-pointer ${
                      isSpotlight
                        ? "bg-brand-base hover:bg-brand-deeper text-white"
                        : "bg-surface-warm hover:bg-brand-base text-brand-deeper hover:text-white border border-black/[0.08]"
                    }`}
                  >
                    {t.services.ctaCard}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
