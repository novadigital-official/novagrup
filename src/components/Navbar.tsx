"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLanguage } from "@/lib/LanguageContext";
import { scrollToSection } from "@/lib/scroll";

type PageLang = "tr" | "en" | "ru";
type NavKey = "services" | "residence" | "workPermit" | "studentVisa" | "contact";

const NAV_COPY: Record<
  PageLang,
  {
    services: string;
    residence: string;
    workPermit: string;
    studentVisa: string;
    contact: string;
    cta: string;
    call: string;
    menuAria: string;
    phone: string;
    residenceHref: string;
    workPermitHref: string;
    studentVisaHref: string;
  }
> = {
  tr: {
    services: "Hizmetler",
    residence: "İkamet İzni",
    workPermit: "Çalışma İzni",
    studentVisa: "Öğrenci Vizesi",
    contact: "İletişim",
    cta: "Teklif Alın",
    call: "Ara",
    menuAria: "Menüyü aç",
    phone: "+90 507 087 17 89",
    residenceHref: "/antalya-ikamet-izni-danismanligi",
    workPermitHref: "/calisma-izni-dosya-danismanligi",
    studentVisaHref: "/ogrenci-vizesi-danismanligi",
  },
  en: {
    services: "Services",
    residence: "Residence Permit",
    workPermit: "Work Permit",
    studentVisa: "Student Visa",
    contact: "Contact",
    cta: "Request Quote",
    call: "Call",
    menuAria: "Open menu",
    phone: "+90 507 087 17 89",
    residenceHref: "/en/antalya-residence-permit",
    workPermitHref: "/en/turkey-work-permit-6735",
    studentVisaHref: "/en/turkey-student-visa-private-universities",
  },
  ru: {
    services: "Услуги",
    residence: "ВНЖ в Анталии",
    workPermit: "Разрешение на работу",
    studentVisa: "Студенческая виза",
    contact: "Контакты",
    cta: "Консультация",
    call: "Позвонить",
    menuAria: "Открыть меню",
    phone: "+90 507 087 17 89",
    residenceHref: "/ru/vnzh-v-antalii",
    workPermitHref: "/ru/razreshenie-na-rabotu-turtsiya",
    studentVisaHref: "/ru/studencheskaya-viza-turtsiya",
  },
};

const LANG_CYCLES: Record<string, { label: string; next: string }> = {
  "/antalya-ikamet-izni-danismanligi": { label: "EN", next: "/en/antalya-residence-permit" },
  "/en/antalya-residence-permit": { label: "RU", next: "/ru/vnzh-v-antalii" },
  "/ru/vnzh-v-antalii": { label: "TR", next: "/antalya-ikamet-izni-danismanligi" },
  "/calisma-izni-dosya-danismanligi": { label: "EN", next: "/en/turkey-work-permit-6735" },
  "/en/turkey-work-permit-6735": { label: "RU", next: "/ru/razreshenie-na-rabotu-turtsiya" },
  "/ru/razreshenie-na-rabotu-turtsiya": { label: "TR", next: "/calisma-izni-dosya-danismanligi" },
  "/ogrenci-vizesi-danismanligi": { label: "EN", next: "/en/turkey-student-visa-private-universities" },
  "/en/turkey-student-visa-private-universities": { label: "RU", next: "/ru/studencheskaya-viza-turtsiya" },
  "/ru/studencheskaya-viza-turtsiya": { label: "TR", next: "/ogrenci-vizesi-danismanligi" },
};

const SECTION_GROUPS: Record<Exclude<NavKey, "services" | "contact">, string[]> = {
  residence: [
    "/antalya-ikamet-izni-danismanligi",
    "/en/antalya-residence-permit",
    "/ru/vnzh-v-antalii",
    "/antalya-kapali-mahalleler-ikamet-izni",
    "/antalya-ikamet-izni-uzatma",
  ],
  workPermit: [
    "/calisma-izni-dosya-danismanligi",
    "/en/turkey-work-permit-6735",
    "/ru/razreshenie-na-rabotu-turtsiya",
    "/calisma-izni-5-turk-sarti-kriterleri",
  ],
  studentVisa: [
    "/ogrenci-vizesi-danismanligi",
    "/turkiye-ogrenci-vizesi-evrak-listesi",
    "/en/turkey-student-visa-private-universities",
    "/ru/studencheskaya-viza-turtsiya",
  ],
};

function getRouteActiveKey(pathname: string): NavKey | null {
  if (SECTION_GROUPS.residence.includes(pathname)) return "residence";
  if (SECTION_GROUPS.workPermit.includes(pathname)) return "workPermit";
  if (SECTION_GROUPS.studentVisa.includes(pathname)) return "studentVisa";
  return null;
}

export default function Navbar({ pageLang }: { pageLang?: PageLang }) {
  const { language, setLanguage } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [homeActiveSection, setHomeActiveSection] = useState<"services" | "contact" | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  const effectiveLang: PageLang = pageLang ?? language;
  const copy = NAV_COPY[effectiveLang];

  useEffect(() => {
    if (!pageLang) {
      document.documentElement.lang = effectiveLang;
    }
  }, [effectiveLang, pageLang]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll-spy for homepage sections (#hizmetler & #iletisim)
  useEffect(() => {
    if (pathname !== "/") return;
    const servicesEl = document.getElementById("hizmetler");
    const contactEl = document.getElementById("iletisim");
    if (!servicesEl && !contactEl) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        if (visible.has("iletisim")) setHomeActiveSection("contact");
        else if (visible.has("hizmetler")) setHomeActiveSection("services");
        else setHomeActiveSection(null);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
    );

    if (servicesEl) observer.observe(servicesEl);
    if (contactEl) observer.observe(contactEl);
    return () => observer.disconnect();
  }, [pathname]);

  const routeActiveKey = getRouteActiveKey(pathname);
  const activeKey: NavKey | null = pathname === "/" ? homeActiveSection : routeActiveKey;

  const navLinks: { key: NavKey; label: string; href: string; isHash: boolean }[] = [
    { key: "services", label: copy.services, href: "/#hizmetler", isHash: true },
    { key: "residence", label: copy.residence, href: copy.residenceHref, isHash: false },
    { key: "workPermit", label: copy.workPermit, href: copy.workPermitHref, isHash: false },
    { key: "studentVisa", label: copy.studentVisa, href: copy.studentVisaHref, isHash: false },
    { key: "contact", label: copy.contact, href: "/#iletisim", isHash: true },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    isHash: boolean
  ) => {
    setIsMobileMenuOpen(false);
    if (isHash && pathname === "/") {
      scrollToSection(e, href);
    }
  };

  const cycle = LANG_CYCLES[pathname];
  const langToggleLabel = cycle ? cycle.label : language === "tr" ? "EN" : "TR";

  const handleLangToggle = () => {
    if (cycle) {
      router.push(cycle.next);
      return;
    }
    setLanguage(language === "tr" ? "en" : "tr");
  };

  const lightChrome = isScrolled || isMobileMenuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        lightChrome
          ? "bg-[#F7F3EE]/97 backdrop-blur-md border-b border-[#5B0810]/12"
          : "bg-gradient-to-b from-[#1E0206]/85 to-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex items-center justify-between h-[64px] sm:h-[76px]">
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") handleNavClick(e, "/#hero", true);
              else setIsMobileMenuOpen(false);
            }}
            className="flex items-center gap-2.5 sm:gap-3 shrink-0"
          >
            <Image
              src="/images/nova-emblem-transparent.png"
              alt="NOVA Global"
              width={26}
              height={37}
              className={`h-8 sm:h-9 w-auto object-contain transition-all duration-300 ${
                lightChrome ? "" : "brightness-0 invert"
              }`}
              priority
            />
            <span
              className={`font-semibold text-[15px] sm:text-[16px] tracking-[0.02em] transition-colors ${
                lightChrome ? "text-[#1A1315]" : "text-white"
              }`}
            >
              NOVA Global
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = activeKey === link.key;
              return (
                <Link
                  key={link.key}
                  href={link.href}
                  aria-current={isActive ? (link.isHash ? "true" : "page") : undefined}
                  onClick={(e) => handleNavClick(e, link.href, link.isHash)}
                  className={`relative py-2 text-[13.5px] transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? isScrolled
                        ? "text-[#5B0810] font-semibold"
                        : "text-white font-semibold"
                      : isScrolled
                        ? "text-neutral-700 hover:text-[#5B0810] font-medium"
                        : "text-white/80 hover:text-white font-medium"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nova-nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full ${
                        isScrolled ? "bg-[#5B0810]" : "bg-[#E8C9CE]"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+905070871789"
              className={`text-[13px] font-medium transition-colors whitespace-nowrap ${
                isScrolled
                  ? "text-[#1A1315] hover:text-[#5B0810]"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {copy.phone}
            </a>

            <button
              type="button"
              onClick={handleLangToggle}
              className={`min-w-[32px] min-h-[32px] text-xs font-semibold tracking-wider uppercase cursor-pointer transition-colors ${
                isScrolled
                  ? "text-neutral-700 hover:text-[#1A1315]"
                  : "text-white/85 hover:text-white"
              }`}
              aria-label={`Switch language to ${langToggleLabel}`}
            >
              {langToggleLabel}
            </button>

            <Link
              href="/#iletisim"
              onClick={(e) => handleNavClick(e, "/#iletisim", true)}
              className={`px-4 py-2.5 text-[13px] font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                isScrolled
                  ? "bg-[#3B060D] hover:bg-[#5B0810] text-white"
                  : "bg-[#F7F3EE] hover:bg-white text-[#2B0409]"
              }`}
            >
              {copy.cta}
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <a
              href="tel:+905070871789"
              className={`min-h-[44px] px-3.5 inline-flex items-center justify-center rounded-sm text-xs font-semibold transition-colors ${
                lightChrome ? "bg-[#3B060D] text-white" : "bg-[#F7F3EE] text-[#2B0409]"
              }`}
            >
              {copy.call}
            </a>
            <button
              type="button"
              onClick={handleLangToggle}
              className={`min-w-[40px] min-h-[44px] text-xs font-semibold uppercase cursor-pointer ${
                lightChrome ? "text-[#1A1315]" : "text-white"
              }`}
              aria-label={`Switch language to ${langToggleLabel}`}
            >
              {langToggleLabel}
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={copy.menuAria}
              aria-expanded={isMobileMenuOpen}
              className={`w-11 h-11 flex items-center justify-center rounded-sm border ${
                lightChrome
                  ? "border-[#5B0810]/20 text-[#1A1315]"
                  : "border-white/30 text-white"
              }`}
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#F7F3EE] border-t border-[#5B0810]/15 px-5 pt-2 pb-6 space-y-1 shadow-xl"
        >
          {navLinks.map((link) => {
            const isActive = activeKey === link.key;
            return (
              <Link
                key={link.key}
                href={link.href}
                aria-current={isActive ? (link.isHash ? "true" : "page") : undefined}
                onClick={(e) => handleNavClick(e, link.href, link.isHash)}
                className={`flex items-center justify-between min-h-[48px] px-3 rounded-sm border-b border-[#5B0810]/10 text-[15px] transition-colors ${
                  isActive
                    ? "bg-[#EFE9E1] border-l-[3px] border-l-[#5B0810] text-[#5B0810] font-semibold"
                    : "text-[#1A1315] font-medium hover:bg-[#EFE9E1]/60"
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#5B0810] shrink-0"
                  />
                )}
              </Link>
            );
          })}
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="tel:+905070871789"
              className="flex items-center justify-center min-h-[46px] rounded-sm border border-[#5B0810]/25 text-sm font-semibold text-[#1A1315]"
            >
              {copy.phone}
            </a>
            <Link
              href="/#iletisim"
              onClick={(e) => handleNavClick(e, "/#iletisim", true)}
              className="flex items-center justify-center min-h-[46px] rounded-sm bg-[#3B060D] text-white text-sm font-semibold"
            >
              {copy.cta}
            </Link>
          </div>
        </nav>
      )}

      <motion.div
        aria-hidden="true"
        className="h-[2px] w-full bg-[#5B0810] origin-left"
        style={{ scaleX: scrollYProgress, opacity: isScrolled ? 1 : 0 }}
      />
    </header>
  );
}
