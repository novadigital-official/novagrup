"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";
import { ServiceCategory } from "@/lib/i18n";
import { scrollToSection } from "@/lib/scroll";
import { Reveal } from "./Reveal";

const departmentMedia: Record<string, { image: string; objectPos: string }> = {
  fb_housekeeping: { image: "/images/nova-banquet-hall.jpg", objectPos: "object-center" },
  factory_ops: { image: "/images/nova-factory-operations.jpg", objectPos: "object-center" },
  animation_congress: { image: "/images/nova-stage-show.jpg", objectPos: "object-center" },
  residence_permit: { image: "/images/nova-office-advisory.jpg", objectPos: "object-center" },
  work_permit: { image: "/images/nova-grants-meeting.jpg", objectPos: "object-center" },
  student_visa: { image: "/images/nova-advisory-office.jpg", objectPos: "object-center" },
};

const advisoryQuickLinks: Record<
  string,
  { tr: { label: string; href: string }[]; en: { label: string; href: string }[] }
> = {
  residence_permit: {
    tr: [
      { label: "e-İkamet", href: "/antalya-ikamet-izni-danismanligi" },
      { label: "Kapalı Mahalleler", href: "/antalya-kapali-mahalleler-ikamet-izni" },
      { label: "Uzatma", href: "/antalya-ikamet-izni-uzatma" },
      { label: "EN", href: "/en/antalya-residence-permit" },
      { label: "RU", href: "/ru/vnzh-v-antalii" },
    ],
    en: [
      { label: "e-Ikamet (EN)", href: "/en/antalya-residence-permit" },
      { label: "RU", href: "/ru/vnzh-v-antalii" },
      { label: "Closed Districts", href: "/antalya-kapali-mahalleler-ikamet-izni" },
      { label: "Extension", href: "/antalya-ikamet-izni-uzatma" },
    ],
  },
  work_permit: {
    tr: [
      { label: "Rehber", href: "/calisma-izni-dosya-danismanligi" },
      { label: "5 Türk Şartı", href: "/calisma-izni-5-turk-sarti-kriterleri" },
      { label: "EN", href: "/en/turkey-work-permit-6735" },
      { label: "RU", href: "/ru/razreshenie-na-rabotu-turtsiya" },
    ],
    en: [
      { label: "Law 6735 (EN)", href: "/en/turkey-work-permit-6735" },
      { label: "RU", href: "/ru/razreshenie-na-rabotu-turtsiya" },
      { label: "5-Staff Rule (TR)", href: "/calisma-izni-5-turk-sarti-kriterleri" },
    ],
  },
  student_visa: {
    tr: [
      { label: "Rehber", href: "/ogrenci-vizesi-danismanligi" },
      { label: "Evrak Listesi", href: "/turkiye-ogrenci-vizesi-evrak-listesi" },
      { label: "EN", href: "/en/turkey-student-visa-private-universities" },
      { label: "RU", href: "/ru/studencheskaya-viza-turtsiya" },
    ],
    en: [
      { label: "Guide (EN)", href: "/en/turkey-student-visa-private-universities" },
      { label: "RU", href: "/ru/studencheskaya-viza-turtsiya" },
      { label: "Checklist (TR)", href: "/turkiye-ogrenci-vizesi-evrak-listesi" },
    ],
  },
};

export default function Services() {
  const { language, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>("all");
  const sectionRef = useRef<HTMLElement | null>(null);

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

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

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
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      id="hizmetler"
      className="spotlight-surface py-16 sm:py-24 lg:py-28 bg-wine-editorial text-white border-b border-white/10 scroll-mt-16 sm:scroll-mt-20 overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6">
        <Reveal className="max-w-2xl mx-auto text-center space-y-4 mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
            {t.services.title}
          </h2>
          <p className="text-[15px] sm:text-base text-white/80 leading-relaxed">
            {t.services.subtitle}
          </p>

          <div className="pt-2 flex justify-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-1 bg-[#2B0409] p-1 rounded-md border border-white/15">
              {t.services.filters.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`relative px-3.5 sm:px-4 py-2 text-xs sm:text-[13px] font-semibold rounded-sm whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                      isActive ? "text-[#2B0409]" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nova-service-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 bg-[#F7F3EE] rounded-sm shadow-sm"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {visibleDepartments.map((dept, idx) => {
              const media = departmentMedia[dept.key];
              const imageSrc = media?.image || "/images/nova-office-advisory.jpg";
              const objectPos = media?.objectPos || "object-center";
              const quickLinks = advisoryQuickLinks[dept.key]?.[language];

              return (
                <motion.article
                  key={dept.key}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: (idx % 3) * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative h-full bg-[#F7F3EE] text-[#1A1315] rounded-md overflow-hidden shadow-lg shadow-black/25 hover:shadow-2xl hover:shadow-black/45 ring-1 ring-white/10 hover:ring-[#E8C9CE]/45 flex flex-col justify-between transition-[box-shadow,translate] duration-300 hover:-translate-y-2"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[3px] bg-[#5B0810] z-20 origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />

                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#2B0409]">
                      <Image
                        src={imageSrc}
                        alt={dept.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className={`object-cover ${objectPos} group-hover:scale-[1.06] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]`}
                      />
                    </div>

                    <div className="p-5 sm:p-6 text-left space-y-2.5">
                      <h3 className="text-[17px] sm:text-lg font-semibold text-[#1A1315] group-hover:text-[#5B0810] transition-colors leading-snug">
                        {dept.title}
                      </h3>
                      <p className="text-sm text-neutral-700 leading-relaxed">
                        {dept.description}
                      </p>
                      {quickLinks && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-2">
                          {quickLinks.map((ql) => (
                            <Link
                              key={ql.href}
                              href={ql.href}
                              className="px-2 py-1 rounded-sm bg-[#EFE9E1] hover:bg-[#5B0810] text-[#5B0810] hover:text-white text-[11px] font-semibold transition-colors whitespace-nowrap"
                            >
                              {ql.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 py-3.5 border-t border-[#5B0810]/12 bg-[#EFE9E1]/75 group-hover:bg-[#5B0810] transition-colors duration-300 flex items-center justify-between">
                    <a
                      href="#iletisim"
                      onClick={(e) => handleSelectService(e, dept.key)}
                      className="inline-flex items-center justify-between gap-1.5 min-h-[36px] w-full text-sm font-semibold text-[#5B0810] group-hover:text-white transition-colors duration-300 cursor-pointer"
                    >
                      <span>{t.services.ctaCard}</span>
                      <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />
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
