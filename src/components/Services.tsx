"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { ServiceCategory } from "@/lib/i18n";
import { scrollToSection } from "@/lib/scroll";

const departmentMedia: Record<string, { image: string; objectPos: string }> = {
  housekeeping: { image: "/images/hotel-housekeeping.png", objectPos: "object-[50%_18%]" },
  fb_service: { image: "/images/hotel-waiter.png", objectPos: "object-[50%_15%]" },
  work_permit: { image: "/images/international-workforce.jpg", objectPos: "object-[50%_20%]" },
  permit_visa_advisory: { image: "/images/nova-advisory-office.jpg", objectPos: "object-center" },
  congress_events: { image: "/images/nova-congress-hall.jpg", objectPos: "object-center" },
  government_incentives: { image: "/images/nova-grants-meeting.jpg", objectPos: "object-center" },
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
    <section id="hizmetler" className="py-24 sm:py-28 bg-[#F5F2ED] border-b border-black/[0.08] scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Clean Editorial Header + Minimal Underline Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 mb-14 border-b border-black/12">
          <div className="max-w-xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#5B0810]">
              {t.services.badge}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#181516] tracking-[-0.025em]">
              {t.services.title}
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-6">
            {t.services.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`pb-2 text-sm font-medium transition-colors border-b-2 cursor-pointer ${
                    isActive
                      ? "border-[#5B0810] text-[#181516]"
                      : "border-transparent text-neutral-500 hover:text-[#181516]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Borderless Editorial Photographic Grid (Zero Clunky Boxes, Exact 3x2 Symmetry) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-9 gap-y-14">
          {visibleDepartments.map((dept) => {
            const media = departmentMedia[dept.key];
            const imageSrc = media?.image || "/images/nova-advisory-office.jpg";
            const objectPos = media?.objectPos || "object-center";

            return (
              <article key={dept.key} className="group flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[16/10] w-full rounded-md overflow-hidden bg-black/5 mb-5">
                    <Image
                      src={imageSrc}
                      alt={dept.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className={`object-cover ${objectPos} group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
                    />
                  </div>
                  <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#5B0810] mb-2">
                    {dept.tag}
                  </p>
                  <h3 className="text-lg font-semibold text-[#181516] leading-snug mb-2.5">
                    {dept.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                    {dept.description}
                  </p>
                </div>

                <div className="pt-2">
                  <a
                    href="#iletisim"
                    onClick={(e) => handleSelectService(e, dept.key)}
                    className="inline-block text-sm font-medium text-[#181516] border-b border-black/30 hover:border-[#5B0810] hover:text-[#5B0810] pb-0.5 transition-colors cursor-pointer"
                  >
                    {t.services.ctaCard}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean Hairline Guide Links to Dedicated Advisory Pages */}
        <div className="mt-16 pt-10 border-t border-black/12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link
            href="/antalya-ikamet-izni-danismanligi"
            className="group flex items-center justify-between py-2 border-b border-black/15 hover:border-[#5B0810] transition-colors"
          >
            <span className="text-sm font-medium text-[#181516] group-hover:text-[#5B0810] transition-colors">
              Antalya İkamet İzni Dosya Danışmanlığı
            </span>
            <span className="text-xs text-neutral-500 group-hover:text-[#5B0810]">İncele</span>
          </Link>
          <Link
            href="/ogrenci-vizesi-danismanligi"
            className="group flex items-center justify-between py-2 border-b border-black/15 hover:border-[#5B0810] transition-colors"
          >
            <span className="text-sm font-medium text-[#181516] group-hover:text-[#5B0810] transition-colors">
              Öğrenci Vizesi Başvuru Danışmanlığı
            </span>
            <span className="text-xs text-neutral-500 group-hover:text-[#5B0810]">İncele</span>
          </Link>
          <Link
            href="/calisma-izni-dosya-danismanligi"
            className="group flex items-center justify-between py-2 border-b border-black/15 hover:border-[#5B0810] transition-colors"
          >
            <span className="text-sm font-medium text-[#181516] group-hover:text-[#5B0810] transition-colors">
              Çalışma İzni Dosya Danışmanlığı
            </span>
            <span className="text-xs text-neutral-500 group-hover:text-[#5B0810]">İncele</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
