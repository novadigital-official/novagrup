"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
    <section
      id="hizmetler"
      className="py-16 sm:py-24 lg:py-32 bg-[#3B060D] text-white border-b border-white/10 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Editorial Header + Mobile-Safe Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-8 sm:pb-10 mb-10 sm:mb-16 border-b border-white/15">
          <div className="max-w-xl space-y-3">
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

          <div className="flex gap-5 sm:gap-7 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 pb-1">
            {t.services.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`pb-2.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 cursor-pointer shrink-0 ${
                    isActive
                      ? "border-white text-white"
                      : "border-transparent text-white/60 hover:text-white/90"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3x2 Gallery Grid with Scannable Scope Bullets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-9 gap-y-12 sm:gap-y-16">
          {visibleDepartments.map((dept, index) => {
            const media = departmentMedia[dept.key];
            const imageSrc = media?.image || "/images/nova-office-advisory.jpg";
            const objectPos = media?.objectPos || "object-center";

            return (
              <article key={dept.key} className="group flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[16/10] w-full rounded-sm overflow-hidden bg-black/30 ring-1 ring-white/15 mb-5">
                    <Image
                      src={imageSrc}
                      alt={dept.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className={`object-cover ${objectPos} group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.16em] uppercase text-[#E8C9CE]/90 mb-2">
                    <span>{dept.tag}</span>
                    <span>0{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white leading-snug mb-2.5">
                    {dept.title}
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed mb-4">
                    {dept.description}
                  </p>
                  <ul className="space-y-1.5 mb-5 border-t border-white/12 pt-3.5 text-[13px] text-white/75">
                    {dept.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#E8C9CE] mt-0.5 shrink-0">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-1">
                  <a
                    href="#iletisim"
                    onClick={(e) => handleSelectService(e, dept.key)}
                    className="inline-flex items-center min-h-[40px] text-sm font-medium text-white border-b border-white/40 hover:border-white transition-colors cursor-pointer"
                  >
                    {t.services.ctaCard}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated SEO & GEO Advisory Pages */}
        <div className="mt-14 sm:mt-20 pt-8 sm:pt-10 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
          <Link
            href="/antalya-ikamet-izni-danismanligi"
            className="group flex items-center justify-between min-h-[48px] py-2 border-b border-white/20 hover:border-white transition-colors"
          >
            <span className="text-sm font-medium text-white/90 group-hover:text-white transition-colors">
              Antalya İkamet İzni Dosya Danışmanlığı
            </span>
            <span className="text-xs text-[#E8C9CE] group-hover:text-white shrink-0 ml-3">Detay</span>
          </Link>
          <Link
            href="/ogrenci-vizesi-danismanligi"
            className="group flex items-center justify-between min-h-[48px] py-2 border-b border-white/20 hover:border-white transition-colors"
          >
            <span className="text-sm font-medium text-white/90 group-hover:text-white transition-colors">
              Öğrenci Vizesi Başvuru Danışmanlığı
            </span>
            <span className="text-xs text-[#E8C9CE] group-hover:text-white shrink-0 ml-3">Detay</span>
          </Link>
          <Link
            href="/calisma-izni-dosya-danismanligi"
            className="group flex items-center justify-between min-h-[48px] py-2 border-b border-white/20 hover:border-white transition-colors"
          >
            <span className="text-sm font-medium text-white/90 group-hover:text-white transition-colors">
              Çalışma İzni Dosya Danışmanlığı
            </span>
            <span className="text-xs text-[#E8C9CE] group-hover:text-white shrink-0 ml-3">Detay</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
