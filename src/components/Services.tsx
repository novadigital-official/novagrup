"use client";

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { ServiceCategory } from "@/lib/i18n";
import { scrollToSection } from "@/lib/scroll";

const departmentMedia: Record<string, { image: string; objectPos: string }> = {
  animation_concert: { image: "/images/hotel-animation-concert.jpg", objectPos: "object-center" },
  congress_events: { image: "/images/hotel-event.png", objectPos: "object-[50%_40%]" },
  fb_service: { image: "/images/hotel-waiter.png", objectPos: "object-[50%_15%]" },
  housekeeping: { image: "/images/hotel-housekeeping.png", objectPos: "object-[50%_18%]" },
  government_incentives: { image: "/images/grant-incentive-consulting.jpg", objectPos: "object-[50%_20%]" },
  corporate_advisory: { image: "/images/hotel-lobby.png", objectPos: "object-center" },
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
    <section id="hizmetler" className="py-20 sm:py-24 bg-white border-b border-black/[0.08] scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl space-y-2">
            <p className="text-sm font-semibold text-[#6B1525]">{t.services.badge}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2B0910] tracking-tight">
              {t.services.title}
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed">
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
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border cursor-pointer ${
                    isActive
                      ? "bg-[#6B1525] text-white border-[#6B1525]"
                      : "bg-white text-neutral-700 border-black/15 hover:border-[#6B1525]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleDepartments.map((dept) => {
            const media = departmentMedia[dept.key];
            const imageSrc = media?.image || "/images/hotel-lobby.png";
            const objectPos = media?.objectPos || "object-center";

            return (
              <article
                key={dept.key}
                className="group bg-[#F8F5F0] rounded-2xl overflow-hidden border border-black/[0.08] flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/5">
                    <Image
                      src={imageSrc}
                      alt={dept.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className={`object-cover ${objectPos} group-hover:scale-[1.03] transition-transform duration-500`}
                    />
                  </div>
                  <div className="p-6 pb-3">
                    <p className="text-xs font-semibold text-[#6B1525] mb-1.5">{dept.tag}</p>
                    <h3 className="text-lg font-bold text-[#2B0910] leading-snug mb-2">
                      {dept.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {dept.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3">
                  <a
                    href="#iletisim"
                    onClick={(e) => handleSelectService(e, dept.key)}
                    className="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-lg bg-white hover:bg-[#6B1525] text-[#2B0910] hover:text-white border border-black/10 font-semibold text-sm transition-colors cursor-pointer"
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
