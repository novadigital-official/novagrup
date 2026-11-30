"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BedDouble,
  UtensilsCrossed,
  Music,
  Factory,
  Users,
  Landmark,
  Globe,
  Hotel,
  Check,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { ServiceCategory } from "@/lib/i18n";
import { scrollToSection } from "@/lib/scroll";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const departmentMedia: Record<
  string,
  { image: string; icon: LucideIcon; objectPos: string }
> = {
  international_workforce: {
    image: "/images/international-workforce.jpg",
    icon: Globe,
    objectPos: "object-[50%_18%]",
  },
  animation_concert: {
    image: "/images/hotel-animation-concert.jpg",
    icon: Music,
    objectPos: "object-center",
  },
  housekeeping: {
    image: "/images/hotel-housekeeping.png",
    icon: BedDouble,
    objectPos: "object-[50%_18%]",
  },
  fb_service: {
    image: "/images/hotel-waiter.png",
    icon: UtensilsCrossed,
    objectPos: "object-[50%_14%]",
  },
  warehouse_logistics: {
    image: "/images/factory-operations.jpg",
    icon: Factory,
    objectPos: "object-[50%_62%]",
  },
  congress_events: {
    image: "/images/hotel-event.png",
    icon: Users,
    objectPos: "object-[50%_42%]",
  },
  government_incentives: {
    image: "/images/grant-incentive-consulting.jpg",
    icon: Landmark,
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
      className="py-14 sm:py-20 bg-surface-warm scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-brand-base/[0.08] text-brand-base text-[11px] font-bold tracking-[0.16em] uppercase mb-3">
            {t.services.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-brand-deeper tracking-[-0.025em] leading-tight">
            {t.services.titlePart1}
            <span className="text-gradient-burgundy">{t.services.titlePart2}</span>
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-black/60 leading-relaxed">
            {t.services.subtitle}
          </p>
        </motion.div>

        {/* Interactive Sector Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 sm:mb-10">
          {t.services.filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "text-brand-deeper/70 hover:text-brand-deeper bg-white border border-black/[0.07]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="service-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-brand-deeper shadow-md shadow-brand-deeper/20"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* Balanced 2026 Bento Grid (Zero Orphan Cards) */}
        <motion.div
          layout
          className={`grid grid-cols-1 gap-5 sm:gap-6 ${
            activeFilter === "all"
              ? "md:grid-cols-2 lg:grid-cols-6"
              : visibleDepartments.length === 2
                ? "md:grid-cols-2 max-w-5xl mx-auto"
                : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleDepartments.map((dept, index) => {
              const media = departmentMedia[dept.key];
              const Icon = media?.icon || Hotel;
              const imageSrc = media?.image || "/images/hotel-housekeeping.png";
              const objectPos = media?.objectPos || "object-center";

              // In "all" view: Row 1 (0,1) span 3, Row 2 (2,3,4) span 2, Row 3 (5,6) span 3 -> perfect 6-col Bento!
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
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.04,
                    ease: EASE_OUT,
                  }}
                  className={`${bentoSpan} group bg-white rounded-3xl p-3.5 sm:p-4 border border-black/[0.07] hover:border-gold/50 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_14px_34px_rgba(46,10,17,0.09)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between`}
                >
                  <div>
                    {/* Head-Safe Visual Header */}
                    <div
                      className={`relative w-full rounded-2xl overflow-hidden mb-4 bg-black/5 ${
                        isSpotlight
                          ? "h-52 sm:h-60"
                          : activeFilter === "all" && index >= 5
                            ? "h-48 sm:h-52"
                            : "h-44 sm:h-48"
                      }`}
                    >
                      <Image
                        src={imageSrc}
                        alt={dept.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                        className={`object-cover ${objectPos} group-hover:scale-[1.04] transition-transform duration-700 ease-out`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                      {/* Category Tag */}
                      <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-md text-brand-deeper text-[10px] font-bold tracking-wider uppercase shadow-sm">
                        {dept.tag}
                      </span>

                      {/* Floating Icon */}
                      <div className="absolute top-3 right-3 w-8 h-8 rounded-xl bg-white/95 backdrop-blur-md text-brand-base flex items-center justify-center shadow-sm">
                        <Icon size={15} />
                      </div>
                    </div>

                    {/* Text Area */}
                    <div className="px-1.5">
                      <h3
                        className={`font-bold text-brand-deeper group-hover:text-brand-base transition-colors leading-snug tracking-[-0.015em] ${
                          isSpotlight
                            ? "text-lg sm:text-[19px]"
                            : "text-base sm:text-[17px]"
                        }`}
                      >
                        {dept.title}
                      </h3>

                      <p className="text-black/65 text-[13px] sm:text-sm leading-relaxed mt-2">
                        {dept.description}
                      </p>

                      {/* Clean 3-Point Highlights on Featured & Filtered Cards */}
                      {(isSpotlight || activeFilter !== "all") &&
                        dept.features && (
                          <ul className="mt-4 pt-3.5 border-t border-black/[0.06] space-y-2">
                            {dept.features.slice(0, 3).map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2 text-xs text-black/70 leading-snug"
                              >
                                <span className="mt-0.5 w-4 h-4 rounded-full bg-brand-base/10 text-brand-base flex items-center justify-center shrink-0">
                                  <Check size={10} strokeWidth={3} />
                                </span>
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="px-1.5 pt-4 mt-2">
                    <a
                      href="#iletisim"
                      onClick={(e) => handleSelectService(e, dept.key)}
                      aria-label={`${dept.title} - ${t.services.ctaCard}`}
                      className={`w-full inline-flex items-center justify-between py-2.5 px-4 rounded-xl font-bold text-xs sm:text-[13px] transition-all duration-300 cursor-pointer ${
                        isSpotlight
                          ? "bg-brand-deeper hover:bg-brand-base text-white shadow-sm"
                          : "bg-surface-warm hover:bg-brand-deeper text-brand-deeper hover:text-white border border-black/[0.06] hover:border-transparent"
                      }`}
                    >
                      <span>{t.services.ctaCard}</span>
                      <ArrowUpRight
                        size={15}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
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
