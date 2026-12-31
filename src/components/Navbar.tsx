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

export default function Navbar({ pageLang }: { pageLang?: PageLang }) {
  const { language, setLanguage } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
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

  const navLinks = [
    { label: copy.services, href: "/#hizmetler", isHash: true },
    { label: copy.residence, href: copy.residenceHref, isHash: false },
    { label: copy.workPermit, href: copy.workPermitHref, isHash: false },
    { label: copy.studentVisa, href: copy.studentVisaHref, isHash: false },
    { label: copy.contact, href: "/#iletisim", isHash: true },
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
            {navLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.isHash)}
                className={`text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  pathname === link.href
                    ? isScrolled
                      ? "text-[#5B0810] font-semibold"
                      : "text-white font-semibold"
                    : isScrolled
                      ? "text-neutral-700 hover:text-[#5B0810]"
                      : "text-white/85 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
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
        <div className="lg:hidden bg-[#F7F3EE] border-t border-[#5B0810]/15 px-5 pt-2 pb-6 space-y-1 shadow-xl">
          {navLinks.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href, link.isHash)}
              className="flex items-center min-h-[48px] text-[15px] font-medium text-[#1A1315] border-b border-[#5B0810]/12"
            >
              {link.label}
            </Link>
          ))}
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
        </div>
      )}

      <motion.div
        aria-hidden="true"
        className="h-[2px] w-full bg-[#5B0810] origin-left"
        style={{ scaleX: scrollYProgress, opacity: isScrolled ? 1 : 0 }}
      />
    </header>
  );
}
