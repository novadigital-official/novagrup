"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronRight, Phone, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { scrollToSection } from "@/lib/scroll";

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#FAF7F2]/95 backdrop-blur-xl border-b border-[#24080E]/12 shadow-[0_6px_28px_rgba(36,8,14,0.06)]"
          : "bg-[#FAF7F2]/85 backdrop-blur-md border-b border-[#24080E]/[0.07]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] sm:h-[80px]">
          {/* Editorial Brand Lockup */}
          <Link
            href="/#hero"
            onClick={(e) => handleNavClick(e, "/#hero")}
            className="flex items-center gap-3.5 group"
          >
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-lg overflow-hidden border border-[#C8A24A]/55 bg-white shadow-sm flex items-center justify-center shrink-0 group-hover:border-[#5A1220] transition-colors">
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
              <div className="flex items-baseline gap-1.5 leading-none">
                <span className="font-editorial text-[#24080E] font-bold text-xl sm:text-[23px] tracking-[0.04em]">
                  NOVA
                </span>
                <span className="text-[#9A792D] font-semibold text-[10px] sm:text-[11px] tracking-[0.22em] uppercase">
                  GLOBAL
                </span>
              </div>
              <span className="text-[#24080E]/55 text-[9.5px] font-medium tracking-[0.16em] uppercase mt-1">
                {language === "tr"
                  ? "Antalya • İşgücü & Prodüksiyon"
                  : "Antalya • Workforce & Stage"}
              </span>
            </div>
          </Link>

          {/* Desktop Center Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative px-3.5 py-2 text-[13px] font-medium text-[#24080E]/75 hover:text-[#5A1220] transition-colors group cursor-pointer"
              >
                <span>{link.label}</span>
                <span className="absolute left-3.5 right-3.5 bottom-1 h-[1.5px] bg-[#C8A24A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </Link>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+905070871789"
              className="hidden xl:inline-flex items-center gap-2 px-3 py-1.5 text-[12.5px] font-semibold text-[#24080E]/80 hover:text-[#5A1220] transition-colors"
            >
              <Phone size={13} className="text-[#9A792D]" />
              <span className="tabular-nums">{t.nav.phone}</span>
            </a>

            {/* Segmented TR / EN Switcher */}
            <div
              role="group"
              aria-label={language === "tr" ? "Dil seçimi" : "Language selector"}
              className="inline-flex items-center p-0.5 rounded-full bg-[#EFE7DB] border border-[#24080E]/10"
            >
              <button
                type="button"
                onClick={() => setLanguage("tr")}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider transition-all cursor-pointer ${
                  language === "tr"
                    ? "bg-[#24080E] text-[#FAF7F2] shadow-xs"
                    : "text-[#24080E]/65 hover:text-[#24080E]"
                }`}
              >
                TR
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider transition-all cursor-pointer ${
                  language === "en"
                    ? "bg-[#24080E] text-[#FAF7F2] shadow-xs"
                    : "text-[#24080E]/65 hover:text-[#24080E]"
                }`}
              >
                EN
              </button>
            </div>

            <Link
              href="#iletisim"
              onClick={(e) => handleNavClick(e, "#iletisim")}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#5A1220] hover:bg-[#24080E] text-[#FAF7F2] font-semibold text-[13px] tracking-wide shadow-[0_8px_20px_rgba(90,18,32,0.2)] transition-all cursor-pointer"
            >
              <span>{t.nav.ctaButton}</span>
              <ArrowUpRight size={14} className="text-[#DEC073]" />
            </Link>
          </div>

          {/* Mobile & Tablet Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <div
              role="group"
              aria-label={language === "tr" ? "Dil seçimi" : "Language selector"}
              className="inline-flex items-center p-0.5 rounded-full bg-[#EFE7DB] border border-[#24080E]/10"
            >
              <button
                type="button"
                onClick={() => setLanguage("tr")}
                className={`px-2 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                  language === "tr"
                    ? "bg-[#24080E] text-[#FAF7F2]"
                    : "text-[#24080E]/65"
                }`}
              >
                TR
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-2 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                  language === "en"
                    ? "bg-[#24080E] text-[#FAF7F2]"
                    : "text-[#24080E]/65"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-10 h-10 rounded-full border border-[#24080E]/12 bg-[#FFFDF9] flex items-center justify-center text-[#24080E] hover:border-[#5A1220] transition-colors"
              aria-label="Menüyü aç/kapat"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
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
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="lg:hidden bg-[#FAF7F2] border-t border-[#24080E]/10 shadow-xl overflow-hidden"
          >
            <nav aria-label="Mobile navigation" className="px-4 py-5 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex items-center justify-between px-3.5 py-3 text-sm font-semibold text-[#24080E]/85 hover:text-[#5A1220] hover:bg-[#F3EDE3] rounded-xl transition-colors cursor-pointer"
                >
                  <span>{link.label}</span>
                  <ChevronRight size={15} className="text-[#9A792D]" />
                </Link>
              ))}

              <div className="pt-4 mt-2 border-t border-[#24080E]/10 flex flex-col gap-2.5">
                <a
                  href="tel:+905070871789"
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl border border-[#24080E]/15 bg-[#FFFDF9] text-[#24080E] font-semibold text-sm"
                >
                  <Phone size={15} className="text-[#9A792D]" />
                  <span>{t.nav.phone}</span>
                </a>
                <Link
                  href="#iletisim"
                  onClick={(e) => handleNavClick(e, "#iletisim")}
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-[#5A1220] hover:bg-[#24080E] text-[#FAF7F2] font-semibold rounded-xl text-sm transition-colors cursor-pointer"
                >
                  <span>{t.nav.mobileCta}</span>
                  <ArrowUpRight size={15} className="text-[#DEC073]" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
