"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { ServiceCategory } from "@/lib/i18n";
import { scrollToSection } from "@/lib/scroll";

const departmentMedia: Record<string, { image: string; objectPos: string }> = {
  fb_service: { image: "/images/hotel-waiter.png", objectPos: "object-[50%_15%]" },
  factory_ops: { image: "/images/international-workforce.jpg", objectPos: "object-[50%_20%]" },
  housekeeping: { image: "/images/hotel-housekeeping.png", objectPos: "object-[50%_18%]" },
  work_permit: { image: "/images/nova-grants-meeting.jpg", objectPos: "object-center" },
  permit_visa_advisory: { image: "/images/nova-advisory-office.jpg", objectPos: "object-center" },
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
      className="py-24 sm:py-32 bg-[#3B060D] text-white border-b border-white/10 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Artistic Editorial Gallery Header on Deep Wine Burgundy */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-16 border-b border-white/15">
          <div className="max-w-xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#E8C9CE]">
              {t.services.badge}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-[-0.03em]">
              {t.services.title}
            </h2>
            <p className="text-base text-white/75 leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-7">
            {t.services.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`pb-2 text-sm font-medium transition-colors border-b-2 cursor-pointer ${
                    isActive
                      ? "border-white text-white"
                      : "border-transparent text-white/55 hover:text-white/90"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3x2 Gallery Grid on Deep Wine Burgundy */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          {visibleDepartments.map((dept, index) => {
            const media = departmentMedia[dept.key];
            const imageSrc = media?.image || "/images/nova-advisory-office.jpg";
            const objectPos = media?.objectPos || "object-center";

            return (
              <article key={dept.key} className="group flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[16/10] w-full rounded-sm overflow-hidden bg-black/30 ring-1 ring-white/15 mb-6">
                    <Image
                      src={imageSrc}
                      alt={dept.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className={`object-cover ${objectPos} group-hover:scale-[1.04] transition-transform duration-700 ease-out`}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.16em] uppercase text-[#E8C9CE]/85 mb-2.5">
                    <span>{dept.tag}</span>
                    <span>0{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white leading-snug mb-3">
                    {dept.title}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed mb-5">
                    {dept.description}
                  </p>
                </div>

                <div className="pt-2">
                  <a
                    href="#iletisim"
                    onClick={(e) => handleSelectService(e, dept.key)}
                    className="inline-block text-sm font-medium text-white border-b border-white/35 hover:border-white pb-0.5 transition-colors cursor-pointer"
                  >
                    {t.services.ctaCard}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Direct Advisory Guide Links */}
        <div className="mt-20 pt-10 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link
            href="/antalya-ikamet-izni-danismanligi"
            className="group flex items-center justify-between py-2.5 border-b border-white/20 hover:border-white transition-colors"
          >
            <span className="text-sm font-medium text-white/90 group-hover:text-white transition-colors">
              Antalya İkamet İzni Dosya Danışmanlığı
            </span>
            <span className="text-xs text-[#E8C9CE] group-hover:text-white">İncele</span>
          </Link>
          <Link
            href="/ogrenci-vizesi-danismanligi"
            className="group flex items-center justify-between py-2.5 border-b border-white/20 hover:border-white transition-colors"
          >
            <span className="text-sm font-medium text-white/90 group-hover:text-white transition-colors">
              Öğrenci Vizesi Başvuru Danışmanlığı
            </span>
            <span className="text-xs text-[#E8C9CE] group-hover:text-white">İncele</span>
          </Link>
          <Link
            href="/calisma-izni-dosya-danismanligi"
            className="group flex items-center justify-between py-2.5 border-b border-white/20 hover:border-white transition-colors"
          >
            <span className="text-sm font-medium text-white/90 group-hover:text-white transition-colors">
              Çalışma İzni Dosya Danışmanlığı
            </span>
            <span className="text-xs text-[#E8C9CE] group-hover:text-white">İncele</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
