"use client";

import { useState } from "react";
import { ChevronDown, Phone, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/lib/LanguageContext";
import { LegalModal, LegalModalType } from "./LegalModals";

type PageLang = "tr" | "en" | "ru";
type FooterLink = { label: string; href: string; external?: boolean };

const FOOTER_COPY: Record<
  PageLang,
  {
    city: string;
    groups: { id: string; title: string; links: FooterLink[] }[];
    legalNote: string;
    kvkk: string;
    privacy: string;
    terms: string;
    imprint: string;
    copyright: string;
  }
> = {
  tr: {
    city: "Antalya, Türkiye",
    legalNote:
      "NOVA Global; sözleşmeli saha operasyonları ve izin/vize dosya hazırlık danışmanlığı sunar. Resmi başvurularda karar yetkisi ilgili kamu kurumlarına aittir.",
    kvkk: "KVKK",
    privacy: "Gizlilik",
    terms: "Şartlar",
    imprint: "Künye",
    copyright: "© 2026 NOVA Global",
    groups: [
      {
        id: "services",
        title: "Hizmetler",
        links: [
          { label: "Antalya İkamet İzni", href: "/antalya-ikamet-izni-danismanligi" },
          { label: "Çalışma İzni (6735)", href: "/calisma-izni-dosya-danismanligi" },
          { label: "Türkiye Öğrenci Vizesi", href: "/ogrenci-vizesi-danismanligi" },
          { label: "Otel ve Fabrika Operasyonu", href: "/#hizmetler" },
        ],
      },
      {
        id: "guides",
        title: "Rehberler",
        links: [
          { label: "Kapalı Mahalleler", href: "/antalya-kapali-mahalleler-ikamet-izni" },
          { label: "İkamet Uzatma (60 Gün)", href: "/antalya-ikamet-izni-uzatma" },
          { label: "5 Türk Şartı (6735)", href: "/calisma-izni-5-turk-sarti-kriterleri" },
          { label: "Öğrenci Evrak Listesi", href: "/turkiye-ogrenci-vizesi-evrak-listesi" },
        ],
      },
      {
        id: "contact",
        title: "İletişim",
        links: [
          { label: "+90 507 087 17 89", href: "tel:+905070871789", external: true },
          { label: "WhatsApp", href: "https://wa.me/905070871789", external: true },
          { label: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}`, external: true },
          { label: "Instagram", href: "https://instagram.com/novaofisss", external: true },
        ],
      },
    ],
  },
  en: {
    city: "Antalya, Turkey",
    legalNote:
      "NOVA Global provides contracted field operations and permit/visa file advisory. Final decisions rest solely with official authorities.",
    kvkk: "KVKK",
    privacy: "Privacy",
    terms: "Terms",
    imprint: "Company",
    copyright: "© 2026 NOVA Global",
    groups: [
      {
        id: "services",
        title: "Services",
        links: [
          { label: "Antalya Residence Permit", href: "/en/antalya-residence-permit" },
          { label: "Work Permit (Law 6735)", href: "/en/turkey-work-permit-6735" },
          { label: "Turkey Student Visa", href: "/en/turkey-student-visa-private-universities" },
          { label: "Hotel & Factory Operations", href: "/#hizmetler" },
        ],
      },
      {
        id: "guides",
        title: "Guides (TR)",
        links: [
          { label: "Closed Districts", href: "/antalya-kapali-mahalleler-ikamet-izni" },
          { label: "60-Day Extension", href: "/antalya-ikamet-izni-uzatma" },
          { label: "5-Turkish-Staff Rule", href: "/calisma-izni-5-turk-sarti-kriterleri" },
          { label: "Student Checklist", href: "/turkiye-ogrenci-vizesi-evrak-listesi" },
        ],
      },
      {
        id: "contact",
        title: "Contact",
        links: [
          { label: "+90 507 087 17 89", href: "tel:+905070871789", external: true },
          { label: "WhatsApp", href: "https://wa.me/905070871789", external: true },
          { label: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}`, external: true },
          { label: "Instagram", href: "https://instagram.com/novaofisss", external: true },
        ],
      },
    ],
  },
  ru: {
    city: "Анталия, Турция",
    legalNote:
      "NOVA Global оказывает контрактные операции и консультации по подготовке документов. Решения принимают исключительно госорганы.",
    kvkk: "KVKK",
    privacy: "Конфиденциальность",
    terms: "Условия",
    imprint: "О компании",
    copyright: "© 2026 NOVA Global",
    groups: [
      {
        id: "services",
        title: "Услуги",
        links: [
          { label: "ВНЖ в Анталии", href: "/ru/vnzh-v-antalii" },
          { label: "Разрешение на работу", href: "/ru/razreshenie-na-rabotu-turtsiya" },
          { label: "Студенческая виза", href: "/ru/studencheskaya-viza-turtsiya" },
          { label: "Отели и производство", href: "/#hizmetler" },
        ],
      },
      {
        id: "guides",
        title: "Гайды (TR)",
        links: [
          { label: "Закрытые районы", href: "/antalya-kapali-mahalleler-ikamet-izni" },
          { label: "Продление (60 дней)", href: "/antalya-ikamet-izni-uzatma" },
          { label: "Критерий 5 граждан", href: "/calisma-izni-5-turk-sarti-kriterleri" },
          { label: "Список документов", href: "/turkiye-ogrenci-vizesi-evrak-listesi" },
        ],
      },
      {
        id: "contact",
        title: "Контакты",
        links: [
          { label: "+90 507 087 17 89", href: "tel:+905070871789", external: true },
          { label: "WhatsApp", href: "https://wa.me/905070871789", external: true },
          { label: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}`, external: true },
          { label: "Instagram", href: "https://instagram.com/novaofisss", external: true },
        ],
      },
    ],
  },
};

const LANG_LINKS: { code: PageLang; label: string; href: string }[] = [
  { code: "tr", label: "TR", href: "/antalya-ikamet-izni-danismanligi" },
  { code: "en", label: "EN", href: "/en/antalya-residence-permit" },
  { code: "ru", label: "RU", href: "/ru/vnzh-v-antalii" },
];

export default function Footer({ pageLang }: { pageLang?: PageLang }) {
  const { language } = useLanguage();
  const [activeLegal, setActiveLegal] = useState<LegalModalType>(null);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const effectiveLang: PageLang = pageLang ?? language;
  const copy = FOOTER_COPY[effectiveLang];

  return (
    <footer className="bg-[#1E0206] text-white/85">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="py-7 sm:py-9 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start">
          {/* Compact Brand Column */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <Image
                  src="/images/nova-emblem-transparent.png"
                  alt="NOVA Global"
                  width={22}
                  height={31}
                  className="h-7 w-auto object-contain brightness-0 invert"
                />
                <span className="text-white font-semibold text-[15px] tracking-[0.02em]">
                  NOVA Global
                </span>
              </Link>

              <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                {LANG_LINKS.map((ll) => (
                  <Link
                    key={ll.code}
                    href={ll.href}
                    className={`px-2 py-1 rounded-sm transition-colors ${
                      effectiveLang === ll.code
                        ? "bg-white/15 text-white"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    {ll.label}
                  </Link>
                ))}
              </div>
            </div>

            <p className="text-xs text-white/70">{copy.city}</p>

            {/* Always-visible compact quick contact row on mobile */}
            <div className="flex md:hidden flex-wrap items-center gap-2 pt-1">
              <a
                href="tel:+905070871789"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm bg-white/10 text-white text-xs font-semibold"
              >
                <Phone size={13} />
                <span>+90 507 087 17 89</span>
              </a>
              <a
                href="https://wa.me/905070871789"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm bg-[#F7F3EE] text-[#2B0409] text-xs font-semibold"
              >
                <MessageCircle size={13} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* 3 Compact Link Groups: Accordion on Mobile, Open Columns on Desktop (Single DOM, Zero SEO Loss) */}
          <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-3 md:gap-8 divide-y divide-white/10 md:divide-y-0 border-t border-white/10 md:border-t-0">
            {copy.groups.map((group) => {
              const isOpen = openGroup === group.id;
              return (
                <div key={group.id} className="py-2.5 md:py-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenGroup(isOpen ? null : group.id)}
                    className="md:pointer-events-none w-full flex items-center justify-between py-1 md:py-0 md:mb-2.5 text-left text-white font-semibold text-xs tracking-wide uppercase cursor-pointer md:cursor-default"
                  >
                    <span>{group.title}</span>
                    <ChevronDown
                      size={15}
                      className={`md:hidden text-white/70 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <ul
                    className={`${
                      isOpen ? "block pt-2 pb-1" : "hidden"
                    } md:block space-y-1.5 text-[13px] text-white/75`}
                  >
                    {group.links.map((link) => (
                      <li key={link.href + link.label}>
                        {link.external ? (
                          <a
                            href={link.href}
                            target={link.href.startsWith("http") ? "_blank" : undefined}
                            rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="hover:text-white transition-colors"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link href={link.href} className="hover:text-white transition-colors">
                            {link.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Minimal Single-Row Legal & Copyright */}
        <div className="py-3.5 pb-20 sm:pb-4 sm:pr-36 border-t border-white/10 space-y-2">
          <p className="text-[11px] text-white/65 leading-relaxed">{copy.legalNote}</p>
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 text-xs text-white/80">
            <div className="flex flex-wrap gap-4">
              <button type="button" onClick={() => setActiveLegal("kvkk")} className="hover:text-white underline cursor-pointer">
                {copy.kvkk}
              </button>
              <button type="button" onClick={() => setActiveLegal("gizlilik")} className="hover:text-white underline cursor-pointer">
                {copy.privacy}
              </button>
              <button type="button" onClick={() => setActiveLegal("kullanim")} className="hover:text-white underline cursor-pointer">
                {copy.terms}
              </button>
              <button type="button" onClick={() => setActiveLegal("kunye")} className="hover:text-white underline cursor-pointer">
                {copy.imprint}
              </button>
            </div>
            <p className="whitespace-nowrap text-white/75">{copy.copyright}</p>
          </div>
        </div>
      </div>

      <LegalModal type={activeLegal} onClose={() => setActiveLegal(null)} />
    </footer>
  );
}
