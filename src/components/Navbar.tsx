"use client";

import { useState, useEffect } from "react";
import { Menu, X, Globe } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { scrollToSection } from "@/lib/scroll";

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.departments, href: "#hizmetler" },
    { label: t.nav.workflow, href: "#is-akisi" },
    { label: t.nav.whyUs, href: "#neden-nova" },
    { label: t.nav.advisory, href: "#kadro-basvuru" },
    { label: t.nav.contact, href: "#iletisim" },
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
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? "bg-brand-deeper/95 backdrop-blur-md border-b border-gold/20 shadow-lg shadow-black/20"
          : "bg-brand-deeper/85 backdrop-blur-sm border-b border-white/[0.08]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[74px]">
          <Link
            href="/#hero"
            onClick={(e) => handleNavClick(e, "/#hero")}
            className="flex items-center gap-3 shrink-0"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg overflow-hidden border border-gold/45 bg-white flex items-center justify-center shrink-0">
              <Image
                src="/images/nova-emblem.jpg"
                alt="NOVA Global Logo"
                width={44}
                height={44}
                className="object-contain w-full h-full scale-125"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-base sm:text-lg tracking-[0.04em] leading-none">
                NOVA{" "}
                <span className="text-gold font-semibold text-xs tracking-[0.14em]">
                  GLOBAL
                </span>
              </span>
              <span className="text-white/60 text-[10px] font-medium tracking-[0.12em] uppercase mt-1">
                {language === "tr"
                  ? "Turizm, İnşaat ve Sanayi"
                  : "Hospitality, Construction & Industry"}
              </span>
            </div>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-3.5 py-2 text-[13.5px] font-medium text-white/80 hover:text-gold-light transition-colors cursor-pointer"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+905070871789"
              className="text-[13px] font-semibold text-white/85 hover:text-gold-light transition-colors px-2"
            >
              {t.nav.phone}
            </a>

            <button
              type="button"
              onClick={() => setLanguage(language === "tr" ? "en" : "tr")}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/15 hover:border-gold/50 text-xs font-semibold text-white/85 hover:text-white transition-colors cursor-pointer"
              aria-label={language === "tr" ? "Switch to English" : "Türkçe Diline Geç"}
            >
              <Globe size={13} className="text-gold" />
              <span>{language === "tr" ? "EN" : "TR"}</span>
            </button>

            <Link
              href="#iletisim"
              onClick={(e) => handleNavClick(e, "#iletisim")}
              className="px-5 py-2.5 bg-gold hover:bg-gold-light text-brand-deeper font-bold text-[13px] rounded-lg transition-colors cursor-pointer"
            >
              {t.nav.ctaButton}
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setLanguage(language === "tr" ? "en" : "tr")}
              className="px-2.5 py-1.5 rounded-lg border border-white/15 text-xs font-semibold text-white/90 cursor-pointer"
            >
              {language === "tr" ? "EN" : "TR"}
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menüyü aç"
              className="p-2 rounded-lg border border-white/15 text-white"
            >
              {isMobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-brand-deeper border-t border-gold/20 px-5 pt-2 pb-6 space-y-1 shadow-2xl">
          {navLinks.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block py-3 text-sm font-medium text-white/90 border-b border-white/10"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 grid grid-cols-2 gap-2.5">
            <a
              href="tel:+905070871789"
              className="text-center py-2.5 rounded-lg border border-white/20 text-sm font-semibold text-white"
            >
              {t.nav.phone}
            </a>
            <Link
              href="#iletisim"
              onClick={(e) => handleNavClick(e, "#iletisim")}
              className="text-center py-2.5 rounded-lg bg-gold text-brand-deeper text-sm font-bold"
            >
              {t.nav.mobileCta}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
