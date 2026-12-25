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
      className="py-20 sm:py-28 bg-[#FAF7F2] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Luxury Editorial Header + Pill Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 sm:mb-14 pb-7 border-b border-[#24080E]/12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-3.5">
              <span className="h-[1.5px] w-8 bg-[#C8A24A]" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#5A1220] uppercase">
                {t.services.badge}
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#24080E] tracking-[-0.02em] leading-[1.08]">
              {t.services.titlePart1}
              <span className="italic font-medium text-[#5A1220]">
                {t.services.titlePart2}
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-[15.5px] text-[#24080E]/68 leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {t.services.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#24080E] text-[#FAF7F2] shadow-sm"
                      : "bg-[#FFFDF9] text-[#24080E]/75 hover:text-[#5A1220] border border-[#24080E]/12 hover:border-[#C8A24A]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2026 Asymmetric Editorial Bento Grid */}
        <motion.div
          layout
          className={`grid grid-cols-1 gap-6 ${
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
                  className={`${bentoSpan} group bg-[#FFFDF9] rounded-[24px] overflow-hidden border border-[#24080E]/10 hover:border-[#C8A24A] shadow-[0_6px_26px_rgba(36,8,14,0.04)] hover:shadow-[0_18px_42px_rgba(36,8,14,0.10)] transition-all duration-300 flex flex-col justify-between`}
                >
                  <div>
                    <div
                      className={`relative w-full overflow-hidden bg-[#24080E]/5 ${
                        isSpotlight
                          ? "h-60 sm:h-72"
                          : activeFilter === "all" && index >= 5
                            ? "h-52 sm:h-60"
                            : "h-48 sm:h-56"
                      }`}
                    >
                      <Image
                        src={imageSrc}
                        alt={dept.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                        className={`object-cover ${objectPos} group-hover:scale-[1.04] transition-transform duration-700 ease-out`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#170408]/60 via-transparent to-transparent" />
                      <div className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-[#170408]/65 backdrop-blur-md text-[#DEC073] text-[10px] font-bold tracking-[0.16em]">
                        0{index + 1}
                      </div>
                      <span className="absolute bottom-3.5 left-4 px-3 py-1 rounded-full bg-[#FAF7F2]/95 text-[#5A1220] text-[10px] font-bold tracking-[0.1em] uppercase shadow-sm">
                        {dept.tag}
                      </span>
                    </div>

                    <div className="p-6 pb-2">
                      <h3
                        className={`font-editorial font-semibold text-[#24080E] group-hover:text-[#5A1220] transition-colors leading-[1.18] ${
                          isSpotlight
                            ? "text-2xl sm:text-[26px]"
                            : "text-xl sm:text-[22px]"
                        }`}
                      >
                        {dept.title}
                      </h3>

                      <p className="text-[#24080E]/68 text-[13.5px] sm:text-sm leading-relaxed mt-2.5">
                        {dept.description}
                      </p>

                      {(isSpotlight || activeFilter !== "all") &&
                        dept.features && (
                          <ul className="mt-4 pt-4 border-t border-[#24080E]/8 space-y-2">
                            {dept.features.slice(0, 3).map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#24080E]/80 leading-snug"
                              >
                                <Check
                                  size={14}
                                  className="text-[#9A792D] shrink-0 mt-0.5"
                                />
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
                      aria-label={`${dept.title} - ${t.services.ctaCard}`}
                      className={`w-full inline-flex items-center justify-between py-3 px-4 rounded-full font-semibold text-[13px] transition-all cursor-pointer ${
                        isSpotlight
                          ? "bg-[#5A1220] hover:bg-[#24080E] text-[#FAF7F2]"
                          : "bg-[#F3EDE3] hover:bg-[#24080E] text-[#24080E] hover:text-[#FAF7F2]"
                      }`}
                    >
                      <span>{t.services.ctaCard}</span>
                      <ArrowUpRight size={15} className={isSpotlight ? "text-[#DEC073]" : ""} />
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
