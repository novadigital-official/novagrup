"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/lib/LanguageContext";
import { LegalModal, LegalModalType } from "./LegalModals";

type PageLang = "tr" | "en" | "ru";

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
    col1Links: { label: string; href: string }[];
    col2Links: { label: string; href: string }[];
    col3Links: { label: string; href: string }[];
  }
> = {
  tr: {
    city: "Antalya, Türkiye",
    col1Title: "İzin ve Vize Danışmanlığı",
    col2Title: "Operasyon ve Rehberler",
    col3Title: "İletişim",
    legalNote:
      "NOVA Global; sözleşmeli saha operasyonları ile ikamet, çalışma izni ve öğrenci vizesi dosya hazırlık danışmanlığı sunar. Resmi başvurularda nihai değerlendirme yetkisi ilgili kamu kurumlarına aittir.",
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
      { label: "Öğrenci Vizesi Danışmanlığı", href: "/ogrenci-vizesi-danismanligi" },
    ],
    col2Links: [
      { label: "Otel ve Fabrika Operasyonları", href: "/#hizmetler" },
      { label: "Çalışma İzni 5 Türk Şartı (6735)", href: "/calisma-izni-5-turk-sarti-kriterleri" },
      { label: "Öğrenci Vizesi Evrak Listesi", href: "/yurt-disi-ogrenci-vizesi-evrak-listesi" },
      { label: "English: Antalya Residence Permit", href: "/en/antalya-residence-permit" },
      { label: "Русский: ВНЖ в Анталии", href: "/ru/vnzh-v-antalii" },
    ],
    col3Links: [
      { label: "Teklif ve Ön Görüşme", href: "/#iletisim" },
      { label: "WhatsApp", href: "https://wa.me/905070871789" },
      { label: "+90 507 087 17 89", href: "tel:+905070871789" },
      { label: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
      { label: "Instagram", href: "https://instagram.com/novaofisss" },
    ],
  },
  en: {
    city: "Antalya, Turkey",
    col1Title: "Permit & Visa Advisory",
    col2Title: "Operations & Guides",
    col3Title: "Contact",
    legalNote:
      "NOVA Global provides contracted field operations and application file advisory for residence permits, work permits, and student visas. Final decisions rest solely with official government authorities.",
    kvkk: "Data Privacy (KVKK)",
    privacy: "Privacy & Cookies",
    terms: "Terms of Use",
    imprint: "Company Details",
    copyright: "© 2026 NOVA Global. All rights reserved.",
    col1Links: [
      { label: "Antalya Residence Permit (EN)", href: "/en/antalya-residence-permit" },
      { label: "ВНЖ в Анталии (RU)", href: "/ru/vnzh-v-antalii" },
      { label: "Work Permit Advisory (Law 6735)", href: "/calisma-izni-dosya-danismanligi" },
      { label: "Abroad Student Visa Advisory", href: "/ogrenci-vizesi-danismanligi" },
      { label: "Antalya İkamet İzni (TR)", href: "/antalya-ikamet-izni-danismanligi" },
    ],
    col2Links: [
      { label: "Hotel & Factory Operations", href: "/#hizmetler" },
      { label: "Antalya Closed Districts", href: "/antalya-kapali-mahalleler-ikamet-izni" },
      { label: "Residence Extension (60-Day Rule)", href: "/antalya-ikamet-izni-uzatma" },
      { label: "5-Turkish-Employee Rule (6735)", href: "/calisma-izni-5-turk-sarti-kriterleri" },
      { label: "Student Visa Document List", href: "/yurt-disi-ogrenci-vizesi-evrak-listesi" },
    ],
    col3Links: [
      { label: "Request Consultation", href: "/#iletisim" },
      { label: "WhatsApp", href: "https://wa.me/905070871789" },
      { label: "+90 507 087 17 89", href: "tel:+905070871789" },
      { label: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
      { label: "Instagram", href: "https://instagram.com/novaofisss" },
    ],
  },
  ru: {
    city: "Анталия, Турция",
    col1Title: "ВНЖ и визовые услуги",
    col2Title: "Гайды и направления",
    col3Title: "Контакты",
    legalNote:
      "NOVA Global оказывает контрактные операционные услуги и консультации по подготовке документов для ВНЖ, разрешений на работу и студенческих виз. Окончательные решения принимают исключительно государственные органы.",
    kvkk: "Персональные данные (KVKK)",
    privacy: "Конфиденциальность",
    terms: "Условия использования",
    imprint: "О компании",
    copyright: "© 2026 NOVA Global. Все права защищены.",
    col1Links: [
      { label: "ВНЖ в Анталии (Икамет)", href: "/ru/vnzh-v-antalii" },
      { label: "Antalya Residence Permit (EN)", href: "/en/antalya-residence-permit" },
      { label: "Закрытые районы Анталии", href: "/antalya-kapali-mahalleler-ikamet-izni" },
      { label: "Продление ВНЖ (правило 60 дней)", href: "/antalya-ikamet-izni-uzatma" },
      { label: "Разрешение на работу (6735)", href: "/calisma-izni-dosya-danismanligi" },
    ],
    col2Links: [
      { label: "Отельные и производственные операции", href: "/#hizmetler" },
      { label: "Критерий 5 граждан Турции (6735)", href: "/calisma-izni-5-turk-sarti-kriterleri" },
      { label: "Студенческая виза за рубеж", href: "/ogrenci-vizesi-danismanligi" },
      { label: "Список документов на студенческую визу", href: "/yurt-disi-ogrenci-vizesi-evrak-listesi" },
      { label: "İkamet İzni (TR)", href: "/antalya-ikamet-izni-danismanligi" },
    ],
    col3Links: [
      { label: "Запросить консультацию", href: "/#iletisim" },
      { label: "WhatsApp", href: "https://wa.me/905070871789" },
      { label: "+90 507 087 17 89", href: "tel:+905070871789" },
      { label: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
      { label: "Instagram", href: "https://instagram.com/novaofisss" },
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
    <footer className="bg-[#1E0206] text-white/80">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm overflow-hidden bg-white flex items-center justify-center shrink-0">
                <Image
                  src="/images/nova-emblem.jpg"
                  alt="NOVA Global"
                  width={36}
                  height={36}
                  className="object-contain w-full h-full scale-125"
                />
              </div>
              <span className="text-white font-bold text-base">NOVA Global</span>
            </Link>

            <p className="text-xs text-white/70 leading-relaxed">
              {siteConfig.company.legalName}
            </p>
            <p className="text-xs text-white/60 leading-relaxed">
              {copy.city}
            </p>
          </div>

          {footerColumns.map((group) => (
            <div key={group.title}>
              <h4 className="text-white font-semibold text-xs mb-4 tracking-wide uppercase">
                {group.title}
              </h4>
              <ul className="space-y-2.5 text-sm text-white/75">
                {group.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="py-4 border-t border-white/10 text-[11px] text-white/45 leading-relaxed">
          {copy.legalNote}
        </div>

        <div className="py-5 pb-20 sm:pb-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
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
          <p>{copy.copyright}</p>
        </div>
      </div>

      <LegalModal type={activeLegal} onClose={() => setActiveLegal(null)} />
    </footer>
  );
}
