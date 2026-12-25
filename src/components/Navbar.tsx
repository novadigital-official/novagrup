"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { scrollToSection } from "@/lib/scroll";

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-black/[0.08]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex items-center justify-between h-[70px]">
          <Link
            href="/#hero"
            onClick={(e) => handleNavClick(e, "/#hero")}
            className="flex items-center gap-2.5 shrink-0"
          >
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-black/10 bg-white shrink-0">
              <Image
                src="/images/nova-emblem.jpg"
                alt="NOVA Global"
                width={32}
                height={32}
                className="object-contain w-full h-full scale-125"
                priority
              />
            </div>
            <span className="font-bold text-[15px] text-[#181315] tracking-tight">
              NOVA Global
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-neutral-600 hover:text-[#181315] transition-colors cursor-pointer"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+905070871789"
              className="text-sm font-semibold text-neutral-700 hover:text-[#181315] transition-colors"
            >
              {t.nav.phone}
            </a>

            <div className="inline-flex items-center rounded-lg border border-black/10 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLanguage("tr")}
                className={`px-2 py-1 rounded-md cursor-pointer transition-colors ${
                  language === "tr" ? "bg-[#181315] text-white" : "text-neutral-600"
                }`}
              >
                TR
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-2 py-1 rounded-md cursor-pointer transition-colors ${
                  language === "en" ? "bg-[#181315] text-white" : "text-neutral-600"
                }`}
              >
                EN
              </button>
            </div>

            <Link
              href="#iletisim"
              onClick={(e) => handleNavClick(e, "#iletisim")}
              className="px-4 py-2.5 rounded-lg bg-[#6B1525] hover:bg-[#4A0F1A] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              {t.nav.ctaButton}
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-2.5">
            <div className="inline-flex items-center rounded-lg border border-black/10 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLanguage("tr")}
                className={`px-2 py-1 rounded-md cursor-pointer ${
                  language === "tr" ? "bg-[#181315] text-white" : "text-neutral-600"
                }`}
              >
                TR
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-2 py-1 rounded-md cursor-pointer ${
                  language === "en" ? "bg-[#181315] text-white" : "text-neutral-600"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menüyü aç"
              className="p-2 rounded-lg border border-black/15 text-[#181315]"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-black/10 px-5 pt-2 pb-6 space-y-1 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block py-3 text-sm font-medium text-[#181315] border-b border-black/[0.06]"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 grid grid-cols-2 gap-2.5">
            <a
              href="tel:+905070871789"
              className="text-center py-2.5 rounded-lg border border-black/15 text-sm font-semibold text-[#181315]"
            >
              {t.nav.phone}
            </a>
            <Link
              href="#iletisim"
              onClick={(e) => handleNavClick(e, "#iletisim")}
              className="text-center py-2.5 rounded-lg bg-[#6B1525] text-white text-sm font-semibold"
            >
              {t.nav.mobileCta}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
