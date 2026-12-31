"use client";

import { useState } from "react";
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
    col1Title: string;
    col2Title: string;
    col3Title: string;
    legalNote: string;
    kvkk: string;
    privacy: string;
    terms: string;
    imprint: string;
    copyright: string;
    col1Links: FooterLink[];
    col2Links: FooterLink[];
    col3Links: FooterLink[];
  }
> = {
  tr: {
    city: "Antalya, Türkiye",
    col1Title: "İzin ve Vize Danışmanlığı",
    col2Title: "Operasyon ve Rehberler",
    col3Title: "İletişim",
    legalNote:
      "NOVA Global; sözleşmeli saha operasyonları ile ikamet, çalışma izni ve Türkiye özel üniversite öğrenci vizesi dosya hazırlık danışmanlığı sunar. Resmi başvurularda nihai değerlendirme yetkisi ilgili kamu kurumlarına aittir.",
    kvkk: "KVKK",
    privacy: "Gizlilik ve Çerez",
    terms: "Kullanım Şartları",
    imprint: "Şirket Künyesi",
    copyright: "© 2026 NOVA Global. Tüm hakları saklıdır.",
    col1Links: [
      { label: "Antalya İkamet İzni Danışmanlığı", href: "/antalya-ikamet-izni-danismanligi" },
      { label: "Antalya Kapalı Mahalleler", href: "/antalya-kapali-mahalleler-ikamet-izni" },
      { label: "İkamet İzni Uzatma (60 Gün)", href: "/antalya-ikamet-izni-uzatma" },
      { label: "Çalışma İzni Dosya Danışmanlığı", href: "/calisma-izni-dosya-danismanligi" },
      { label: "Türkiye Öğrenci Vizesi ve Üniversite", href: "/ogrenci-vizesi-danismanligi" },
    ],
    col2Links: [
      { label: "Otel ve Fabrika Operasyonları", href: "/#hizmetler" },
      { label: "Çalışma İzni 5 Türk Şartı (6735)", href: "/calisma-izni-5-turk-sarti-kriterleri" },
      { label: "Öğrenci Vizesi Evrak Listesi (TR)", href: "/turkiye-ogrenci-vizesi-evrak-listesi" },
      { label: "English: Residence / Work / Study", href: "/en/antalya-residence-permit" },
      { label: "Русский: ВНЖ / Работа / Учёба", href: "/ru/vnzh-v-antalii" },
    ],
    col3Links: [
      { label: "Teklif ve Ön Görüşme", href: "/#iletisim" },
      { label: "WhatsApp", href: "https://wa.me/905070871789", external: true },
      { label: "+90 507 087 17 89", href: "tel:+905070871789", external: true },
      { label: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}`, external: true },
      { label: "Instagram", href: "https://instagram.com/novaofisss", external: true },
    ],
  },
  en: {
    city: "Antalya, Turkey",
    col1Title: "Permit & Visa Advisory",
    col2Title: "Operations & Guides",
    col3Title: "Contact",
    legalNote:
      "NOVA Global provides contracted field operations and file preparation advisory for residence permits, work permits, and Turkish private university student visas. Final decisions rest solely with official authorities.",
    kvkk: "Data Privacy (KVKK)",
    privacy: "Privacy & Cookies",
    terms: "Terms of Use",
    imprint: "Company Details",
    copyright: "© 2026 NOVA Global. All rights reserved.",
    col1Links: [
      { label: "Antalya Residence Permit (EN)", href: "/en/antalya-residence-permit" },
      { label: "Turkey Work Permit (Law 6735)", href: "/en/turkey-work-permit-6735" },
      { label: "Turkey Student Visa & Universities", href: "/en/turkey-student-visa-private-universities" },
      { label: "ВНЖ в Анталии (RU)", href: "/ru/vnzh-v-antalii" },
      { label: "Antalya İkamet İzni (TR)", href: "/antalya-ikamet-izni-danismanligi" },
    ],
    col2Links: [
      { label: "Hotel & Factory Operations", href: "/#hizmetler" },
      { label: "Antalya Closed Districts (TR)", href: "/antalya-kapali-mahalleler-ikamet-izni" },
      { label: "Residence Extension (60-Day Rule)", href: "/antalya-ikamet-izni-uzatma" },
      { label: "5-Turkish-Employee Rule (TR)", href: "/calisma-izni-5-turk-sarti-kriterleri" },
      { label: "Student Visa Checklist (TR)", href: "/turkiye-ogrenci-vizesi-evrak-listesi" },
    ],
    col3Links: [
      { label: "Request Consultation", href: "/#iletisim" },
      { label: "WhatsApp", href: "https://wa.me/905070871789", external: true },
      { label: "+90 507 087 17 89", href: "tel:+905070871789", external: true },
      { label: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}`, external: true },
      { label: "Instagram", href: "https://instagram.com/novaofisss", external: true },
    ],
  },
  ru: {
    city: "Анталия, Турция",
    col1Title: "ВНЖ и визовые услуги",
    col2Title: "Гайды и направления",
    col3Title: "Контакты",
    legalNote:
      "NOVA Global оказывает контрактные операционные услуги и консультации по подготовке документов для ВНЖ, разрешений на работу и студенческих виз в частные вузы Турции. Окончательные решения принимают госорганы.",
    kvkk: "Персональные данные (KVKK)",
    privacy: "Конфиденциальность",
    terms: "Условия использования",
    imprint: "О компании",
    copyright: "© 2026 NOVA Global. Все права защищены.",
    col1Links: [
      { label: "ВНЖ в Анталии (Икамет)", href: "/ru/vnzh-v-antalii" },
      { label: "Разрешение на работу (6735)", href: "/ru/razreshenie-na-rabotu-turtsiya" },
      { label: "Студенческая виза в Турцию", href: "/ru/studencheskaya-viza-turtsiya" },
      { label: "Antalya Residence Permit (EN)", href: "/en/antalya-residence-permit" },
      { label: "İkamet İzni (TR)", href: "/antalya-ikamet-izni-danismanligi" },
    ],
    col2Links: [
      { label: "Отельные и производственные операции", href: "/#hizmetler" },
      { label: "Закрытые районы Анталии (TR)", href: "/antalya-kapali-mahalleler-ikamet-izni" },
      { label: "Продление ВНЖ — 60 дней (TR)", href: "/antalya-ikamet-izni-uzatma" },
      { label: "Критерий 5 граждан Турции (TR)", href: "/calisma-izni-5-turk-sarti-kriterleri" },
      { label: "Список документов для учёбы (TR)", href: "/turkiye-ogrenci-vizesi-evrak-listesi" },
    ],
    col3Links: [
      { label: "Запросить консультацию", href: "/#iletisim" },
      { label: "WhatsApp", href: "https://wa.me/905070871789", external: true },
      { label: "+90 507 087 17 89", href: "tel:+905070871789", external: true },
      { label: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}`, external: true },
      { label: "Instagram", href: "https://instagram.com/novaofisss", external: true },
    ],
  },
};

export default function Footer({ pageLang }: { pageLang?: PageLang }) {
  const { language } = useLanguage();
  const [activeLegal, setActiveLegal] = useState<LegalModalType>(null);

  const effectiveLang: PageLang = pageLang ?? language;
  const copy = FOOTER_COPY[effectiveLang];

  const footerColumns = [
    { title: copy.col1Title, links: copy.col1Links },
    { title: copy.col2Title, links: copy.col2Links },
    { title: copy.col3Title, links: copy.col3Links },
  ];

  return (
    <footer className="bg-[#1E0206] text-white/85">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/nova-emblem-transparent.png"
                alt="NOVA Global"
                width={26}
                height={37}
                className="h-9 w-auto object-contain brightness-0 invert"
              />
              <span className="text-white font-semibold text-base tracking-[0.02em]">
                NOVA Global
              </span>
            </Link>

            <p className="text-xs text-white/75 leading-relaxed">
              {siteConfig.company.legalName}
            </p>
            <p className="text-xs text-white/70 leading-relaxed">{copy.city}</p>
          </div>

          {footerColumns.map((group) => (
            <div key={group.title}>
              <h4 className="text-white font-semibold text-xs mb-4 tracking-wide uppercase">
                {group.title}
              </h4>
              <ul className="space-y-2.5 text-sm text-white/80">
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
          ))}
        </div>

        <div className="py-4 border-t border-white/15 text-xs text-white/75 leading-relaxed">
          {copy.legalNote}
        </div>

        <div className="py-5 pb-24 sm:pb-6 sm:pr-36 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/80">
          <div className="flex flex-wrap gap-5">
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
          <p className="whitespace-nowrap">{copy.copyright}</p>
        </div>
      </div>

      <LegalModal type={activeLegal} onClose={() => setActiveLegal(null)} />
    </footer>
  );
}
