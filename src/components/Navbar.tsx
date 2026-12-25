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
          ? "bg-[#2B0910]/96 backdrop-blur-md border-b border-white/10 shadow-md"
          : "bg-[#2B0910]/90 backdrop-blur-sm border-b border-white/[0.06]"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex items-center justify-between h-[72px]">
          <Link
            href="/#hero"
            onClick={(e) => handleNavClick(e, "/#hero")}
            className="flex items-center gap-3 shrink-0"
          >
            <div className="w-9 h-9 rounded-lg overflow-hidden border border-white/20 bg-white flex items-center justify-center shrink-0">
              <Image
                src="/images/nova-emblem.jpg"
                alt="NOVA Global"
                width={36}
                height={36}
                className="object-contain w-full h-full scale-125"
                priority
              />
            </div>
            <span className="text-white font-bold text-base tracking-tight">
              NOVA Global
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+905070871789"
              className="text-sm font-medium text-white/85 hover:text-white transition-colors"
            >
              {t.nav.phone}
            </a>

            <button
              type="button"
              onClick={() => setLanguage(language === "tr" ? "en" : "tr")}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/20 hover:border-white/40 text-xs font-semibold text-white cursor-pointer transition-colors"
              aria-label={language === "tr" ? "Switch to English" : "Türkçe Diline Geç"}
            >
              <Globe size={13} />
              <span>{language === "tr" ? "EN" : "TR"}</span>
            </button>

            <Link
              href="#iletisim"
              onClick={(e) => handleNavClick(e, "#iletisim")}
              className="px-4 py-2.5 bg-[#D4AF37] hover:bg-[#E4C35A] text-[#2B0910] font-semibold text-sm rounded-lg transition-colors cursor-pointer"
            >
              {t.nav.ctaButton}
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setLanguage(language === "tr" ? "en" : "tr")}
              className="px-2.5 py-1.5 rounded-lg border border-white/20 text-xs font-semibold text-white cursor-pointer"
            >
              {language === "tr" ? "EN" : "TR"}
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menüyü aç"
              className="p-2 rounded-lg border border-white/20 text-white"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#2B0910] border-t border-white/10 px-5 pt-2 pb-6 space-y-1 shadow-xl">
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
              className="text-center py-2.5 rounded-lg border border-white/25 text-sm font-semibold text-white"
            >
              {t.nav.phone}
            </a>
            <Link
              href="#iletisim"
              onClick={(e) => handleNavClick(e, "#iletisim")}
              className="text-center py-2.5 rounded-lg bg-[#D4AF37] text-[#2B0910] text-sm font-semibold"
            >
              {t.nav.mobileCta}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
