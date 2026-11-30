"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { ServiceCategory } from "@/lib/i18n";
import { scrollToSection } from "@/lib/scroll";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const departmentMedia: Record<string, { image: string; objectPos: string }> = {
  international_workforce: {
    image: "/images/international-workforce.jpg",
    objectPos: "object-[50%_18%]",
  },
  animation_concert: {
    image: "/images/hotel-animation-concert.jpg",
    objectPos: "object-center",
  },
  housekeeping: {
    image: "/images/hotel-housekeeping.png",
    objectPos: "object-[50%_18%]",
  },
  fb_service: {
    image: "/images/hotel-waiter.png",
    objectPos: "object-[50%_14%]",
  },
  warehouse_logistics: {
    image: "/images/factory-operations.jpg",
    objectPos: "object-[50%_62%]",
  },
  congress_events: {
    image: "/images/hotel-event.png",
    objectPos: "object-[50%_42%]",
  },
  government_incentives: {
    image: "/images/grant-incentive-consulting.jpg",
    objectPos: "object-[50%_20%]",
  },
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
    window.dispatchEvent(
      new CustomEvent("nova-select-service", { detail: serviceKey })
    );
    scrollToSection(e, "iletisim");
  };

  return (
    <section
      id="hizmetler"
      className="py-16 sm:py-24 bg-surface-warm scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Left-Aligned Header + Clean Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-12 pb-6 border-b border-brand-base/10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-px w-7 bg-brand-base" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.18em] text-brand-base uppercase">
                {t.services.badge}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-brand-deeper tracking-[-0.025em] leading-[1.15]">
              {t.services.titlePart1}
              <span className="text-brand-base">{t.services.titlePart2}</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] text-black/65 leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>

          {/* Crisp Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {t.services.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-[13px] font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-brand-base text-white shadow-sm shadow-brand-base/25"
                      : "bg-white text-brand-deeper/75 hover:text-brand-base border border-black/[0.08] hover:border-brand-base/30"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 6-Col Architectural Bento Grid */}
        <motion.div
          layout
          className={`grid grid-cols-1 gap-5 sm:gap-6 ${
            activeFilter === "all"
              ? "md:grid-cols-2 lg:grid-cols-6"
              : visibleDepartments.length === 2
                ? "md:grid-cols-2"
                : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          <AnimatePresence mode="popLayout">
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
                <motion.article
                  layout
                  key={dept.key}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.03,
                    ease: EASE_OUT,
                  }}
                  className={`${bentoSpan} group bg-white rounded-2xl overflow-hidden border border-black/[0.08] hover:border-gold/60 shadow-[0_4px_20px_rgba(46,10,17,0.04)] hover:shadow-[0_14px_34px_rgba(46,10,17,0.09)] transition-all duration-300 flex flex-col justify-between`}
                >
                  <div>
                    {/* Head-Safe Editorial Image */}
                    <div
                      className={`relative w-full overflow-hidden bg-black/5 ${
                        isSpotlight
                          ? "h-56 sm:h-64"
                          : activeFilter === "all" && index >= 5
                            ? "h-48 sm:h-56"
                            : "h-44 sm:h-52"
                      }`}
                    >
                      <Image
                        src={imageSrc}
                        alt={dept.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                        className={`object-cover ${objectPos} group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-deeper/45 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-4 px-2.5 py-1 rounded-md bg-white/95 text-brand-base text-[10px] font-bold tracking-[0.08em] uppercase shadow-sm">
                        {dept.tag}
                      </span>
                    </div>

                    {/* Content Block */}
                    <div className="p-5 sm:p-6 pb-2">
                      <h3
                        className={`font-bold text-brand-deeper group-hover:text-brand-base transition-colors leading-snug tracking-[-0.015em] ${
                          isSpotlight
                            ? "text-lg sm:text-xl"
                            : "text-base sm:text-[17px]"
                        }`}
                      >
                        {dept.title}
                      </h3>

                      <p className="text-black/65 text-[13px] sm:text-sm leading-relaxed mt-2">
                        {dept.description}
                      </p>

                      {(isSpotlight || activeFilter !== "all") &&
                        dept.features && (
                          <ul className="mt-4 pt-4 border-t border-black/[0.07] space-y-2">
                            {dept.features.slice(0, 3).map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2.5 text-xs sm:text-[13px] text-black/75 leading-snug"
                              >
                                <Check
                                  size={14}
                                  className="text-brand-base shrink-0 mt-0.5"
                                />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-4">
                    <a
                      href="#iletisim"
                      onClick={(e) => handleSelectService(e, dept.key)}
                      aria-label={`${dept.title} - ${t.services.ctaCard}`}
                      className={`w-full inline-flex items-center justify-between py-2.5 px-4 rounded-xl font-semibold text-[13px] transition-colors cursor-pointer ${
                        isSpotlight
                          ? "bg-brand-base hover:bg-brand-deeper text-white"
                          : "bg-surface-warm hover:bg-brand-base text-brand-deeper hover:text-white border border-black/[0.08] hover:border-brand-base"
                      }`}
                    >
                      <span>{t.services.ctaCard}</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
