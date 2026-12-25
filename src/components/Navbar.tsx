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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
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
        isScrolled
          ? "bg-[#F7F3EE]/96 backdrop-blur-md border-b border-[#5B0810]/12"
          : "bg-gradient-to-b from-[#1E0206]/70 to-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-[78px]">
          <Link
            href="/#hero"
            onClick={(e) => handleNavClick(e, "/#hero")}
            className="flex items-center gap-3 shrink-0"
          >
            <div className="w-9 h-9 rounded-md overflow-hidden bg-white flex items-center justify-center shrink-0">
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
              className={`font-semibold text-[15px] tracking-[0.04em] uppercase transition-colors ${
                isScrolled ? "text-[#181516]" : "text-white"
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
                    ? "text-neutral-600 hover:text-[#5B0810]"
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
                  ? "text-[#181516] hover:text-[#5B0810]"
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
                  ? "text-neutral-500 hover:text-[#181516]"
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

          <div className="flex lg:hidden items-center gap-3">
            <button
              type="button"
              onClick={() => setLanguage(language === "tr" ? "en" : "tr")}
              className={`text-xs font-semibold uppercase cursor-pointer ${
                isScrolled ? "text-[#181516]" : "text-white"
              }`}
            >
              {language === "tr" ? "EN" : "TR"}
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menüyü aç"
              className={`p-2 rounded-md border ${
                isScrolled
                  ? "border-black/15 text-[#181516]"
                  : "border-white/30 text-white"
              }`}
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-black/10 px-6 pt-2 pb-6 space-y-1 shadow-xl">
          {navLinks.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block py-3.5 text-sm font-medium text-[#181516] border-b border-black/[0.06]"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 grid grid-cols-2 gap-3">
            <a
              href="tel:+905070871789"
              className="text-center py-2.5 rounded-md border border-black/15 text-sm font-medium text-[#181516]"
            >
              {t.nav.phone}
            </a>
            <Link
              href="/#iletisim"
              onClick={(e) => handleNavClick(e, "/#iletisim")}
              className="text-center py-2.5 rounded-md bg-[#5B0810] text-white text-sm font-medium"
            >
              {t.nav.mobileCta}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
