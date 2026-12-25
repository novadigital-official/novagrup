"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { scrollToSection } from "@/lib/scroll";

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 36);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.departments, href: "/#hizmetler" },
    { label: t.nav.workflow, href: "/#is-akisi" },
    { label: t.nav.whyUs, href: "/#neden-nova" },
    { label: t.nav.contact, href: "/#iletisim" },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setIsMobileMenuOpen(false);
    scrollToSection(e, href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? "bg-[#F7F3EE]/97 backdrop-blur-md border-b border-[#5B0810]/12"
          : "bg-gradient-to-b from-[#1E0206]/80 to-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex items-center justify-between h-[64px] sm:h-[76px]">
          <Link
            href="/#hero"
            onClick={(e) => handleNavClick(e, "/#hero")}
            className="flex items-center gap-2.5 sm:gap-3 shrink-0"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-sm overflow-hidden bg-white flex items-center justify-center shrink-0">
              <Image
                src="/images/nova-emblem.jpg"
                alt="NOVA Global"
                width={36}
                height={36}
                className="object-contain w-full h-full scale-125"
                priority
              />
            </div>
            <span
              className={`font-semibold text-[14px] sm:text-[15px] tracking-[0.04em] uppercase transition-colors ${
                isScrolled || isMobileMenuOpen ? "text-[#1A1315]" : "text-white"
              }`}
            >
              NOVA Global
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-[13.5px] font-medium transition-colors cursor-pointer ${
                  isScrolled
                    ? "text-neutral-700 hover:text-[#5B0810]"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-5">
            <a
              href="tel:+905070871789"
              className={`text-[13.5px] font-medium transition-colors ${
                isScrolled
                  ? "text-[#1A1315] hover:text-[#5B0810]"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {t.nav.phone}
            </a>

            <button
              type="button"
              onClick={() => setLanguage(language === "tr" ? "en" : "tr")}
              className={`text-xs font-semibold tracking-wider uppercase cursor-pointer transition-colors ${
                isScrolled
                  ? "text-neutral-600 hover:text-[#1A1315]"
                  : "text-white/75 hover:text-white"
              }`}
              aria-label={language === "tr" ? "Switch to English" : "Türkçe Diline Geç"}
            >
              {language === "tr" ? "EN" : "TR"}
            </button>

            <Link
              href="/#iletisim"
              onClick={(e) => handleNavClick(e, "/#iletisim")}
              className={`px-5 py-2.5 text-[13px] font-semibold rounded-sm transition-colors cursor-pointer ${
                isScrolled
                  ? "bg-[#3B060D] hover:bg-[#5B0810] text-white"
                  : "bg-[#F7F3EE] hover:bg-white text-[#2B0409]"
              }`}
            >
              {t.nav.ctaButton}
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-2.5">
            <a
              href="tel:+905070871789"
              className={`px-3 py-1.5 rounded-sm text-xs font-semibold transition-colors ${
                isScrolled || isMobileMenuOpen
                  ? "bg-[#3B060D] text-white"
                  : "bg-[#F7F3EE] text-[#2B0409]"
              }`}
            >
              {language === "tr" ? "Ara" : "Call"}
            </a>
            <button
              type="button"
              onClick={() => setLanguage(language === "tr" ? "en" : "tr")}
              className={`min-w-[36px] min-h-[36px] text-xs font-semibold uppercase cursor-pointer ${
                isScrolled || isMobileMenuOpen ? "text-[#1A1315]" : "text-white"
              }`}
              aria-label={language === "tr" ? "Switch to English" : "Türkçe Diline Geç"}
            >
              {language === "tr" ? "EN" : "TR"}
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menüyü aç"
              className={`w-10 h-10 flex items-center justify-center rounded-sm border ${
                isScrolled || isMobileMenuOpen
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
              onClick={(e) => handleNavClick(e, link.href)}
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
              {t.nav.phone}
            </a>
            <Link
              href="/#iletisim"
              onClick={(e) => handleNavClick(e, "/#iletisim")}
              className="flex items-center justify-center min-h-[46px] rounded-sm bg-[#3B060D] text-white text-sm font-semibold"
            >
              {t.nav.mobileCta}
            </Link>
          </div>
        </div>
      )}
      {/* Razor-thin Architectural Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="h-[2px] bg-[#5B0810] transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%`, opacity: isScrolled ? 1 : 0 }}
      />
    </header>
  );
}
