"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronRight, Globe } from "lucide-react";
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
          ? "bg-brand-deeper/95 backdrop-blur-md border-b border-white/[0.08]"
          : "bg-brand-deeper/80 backdrop-blur-sm border-b border-white/[0.05]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px]">
          {/* Brand Mark */}
          <Link
            href="/#hero"
            onClick={(e) => handleNavClick(e, "/#hero")}
            className="flex items-center gap-3 group"
          >
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-lg overflow-hidden border border-gold/40 bg-white flex items-center justify-center shrink-0">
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
              <span className="text-white font-semibold text-base sm:text-lg tracking-[0.06em] leading-none">
                NOVA{" "}
                <span className="text-gold font-medium text-xs tracking-[0.14em]">
                  GLOBAL
                </span>
              </span>
              <span className="text-white/50 text-[10px] font-medium tracking-[0.14em] uppercase mt-1">
                {language === "tr"
                  ? "Turizm • İnşaat • Sanayi"
                  : "Hospitality • Construction • Industry"}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-3.5 py-2 text-[13px] font-medium text-white/75 hover:text-white transition-colors cursor-pointer"
              >
                {link.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={() => setLanguage(language === "tr" ? "en" : "tr")}
              className="flex items-center gap-1.5 ml-2 mr-3 px-2.5 py-1.5 rounded-md border border-white/15 hover:border-white/30 text-xs font-medium text-white/80 hover:text-white transition-colors cursor-pointer"
              aria-label={
                language === "tr" ? "Switch to English" : "Türkçe Diline Geç"
              }
            >
              <Globe size={13} className="text-gold" />
              <span>{language === "tr" ? "EN" : "TR"}</span>
            </button>

            <Link
              href="#iletisim"
              onClick={(e) => handleNavClick(e, "#iletisim")}
              className="px-4 py-2 bg-gold hover:bg-gold-light text-brand-deeper font-semibold text-[13px] rounded-lg transition-colors cursor-pointer"
            >
              {t.nav.ctaButton}
            </Link>
          </nav>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setLanguage(language === "tr" ? "en" : "tr")}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-white/15 text-xs font-medium text-white/85"
              aria-label={
                language === "tr" ? "Switch to English" : "Türkçe Diline Geç"
              }
            >
              <Globe size={12} className="text-gold" />
              <span>{language === "tr" ? "EN" : "TR"}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-10 h-10 flex items-center justify-center text-white/85 hover:text-white transition-colors"
              aria-label="Menüyü aç/kapat"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="md:hidden bg-brand-deeper border-t border-white/10 overflow-hidden"
          >
            <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex items-center justify-between px-3 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:bg-white/[0.04] rounded-lg transition-colors cursor-pointer"
                >
                  <span>{link.label}</span>
                  <ChevronRight size={15} className="text-gold/70" />
                </Link>
              ))}

              <div className="pt-3">
                <Link
                  href="#iletisim"
                  onClick={(e) => handleNavClick(e, "#iletisim")}
                  className="block w-full text-center px-5 py-2.5 bg-gold hover:bg-gold-light text-brand-deeper font-semibold rounded-lg text-sm transition-colors cursor-pointer"
                >
                  {t.nav.mobileCta}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
