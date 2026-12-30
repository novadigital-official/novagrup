"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/lib/LanguageContext";
import { LegalModal, LegalModalType } from "./LegalModals";

export default function Footer() {
  const { language, t } = useLanguage();
  const [activeLegal, setActiveLegal] = useState<LegalModalType>(null);

  const footerLinks = [
    {
      title: t.footer.col1Title,
      links: [
        { label: language === "tr" ? "Antalya İkamet İzni Danışmanlığı" : "Antalya Residence Permit (EN)", href: language === "tr" ? "/antalya-ikamet-izni-danismanligi" : "/en/antalya-residence-permit" },
        { label: language === "tr" ? "Antalya Kapalı Mahalleler" : "ВНЖ в Анталии (RU)", href: language === "tr" ? "/antalya-kapali-mahalleler-ikamet-izni" : "/ru/vnzh-v-antalii" },
        { label: language === "tr" ? "İkamet İzni Uzatma (60 Gün)" : "Residence Extension Guide", href: "/antalya-ikamet-izni-uzatma" },
        { label: language === "tr" ? "Çalışma İzni & 5 Türk Şartı" : "Work Permit & Law 6735 Criteria", href: "/calisma-izni-5-turk-sarti-kriterleri" },
        { label: language === "tr" ? "Öğrenci Vizesi & Evrak Listesi" : "Student Visa Checklist", href: "/yurt-disi-ogrenci-vizesi-evrak-listesi" },
      ],
    },
    {
      title: t.footer.col2Title,
      links: [
        { label: t.footer.col2Link1, href: "/#neden-nova" },
        { label: t.footer.col2Link2, href: "/#is-akisi" },
        { label: t.footer.col2Link3, href: "/#sss" },
        { label: "English: Residence Permit", href: "/en/antalya-residence-permit" },
        { label: "Русский: ВНЖ в Анталии", href: "/ru/vnzh-v-antalii" },
      ],
    },
    {
      title: t.footer.col3Title,
      links: [
        { label: t.footer.col3Link1, href: "/#iletisim" },
        { label: t.footer.col3Link2, href: "https://wa.me/905070871789" },
        { label: t.footer.col3Link3, href: "tel:+905070871789" },
        { label: t.footer.col3Link4, href: `mailto:${siteConfig.contact.email}` },
        { label: t.footer.col3Link5, href: "https://instagram.com/novaofisss" },
      ],
    },
  ];

  return (
    <footer className="bg-[#1E0206] text-white/80">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg overflow-hidden border border-white/20 bg-white flex items-center justify-center shrink-0">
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
            <p className="text-xs text-white/65 leading-relaxed">
              Antalya / Türkiye
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-white font-semibold text-xs mb-4 tracking-wide uppercase">
                {group.title}
              </h4>
              <ul className="space-y-2.5 text-sm text-white/75">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="py-4 border-t border-white/15 text-xs text-white/70 leading-relaxed">
          {language === "tr"
            ? "Yasal Bilgilendirme: NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ, 4904 sayılı Kanun kapsamında Özel İstihdam Bürosu değildir; iş bulma aracılığı yapmaz. İkamet izni, öğrenci vizesi ve çalışma izni süreçlerinde yalnızca dosya hazırlık danışmanlığı sunulur; nihai onay yetkisi resmi kurumlara aittir."
            : "Legal Notice: NOVA GLOBAL is not a private employment agency under Turkish Law No. 4904. For residence permits, student visas, and work permits, we strictly provide application file guidance; final decisions rest solely with official authorities."}
        </div>

        <div className="py-5 pb-20 sm:pb-6 sm:pr-36 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/70">
          <div className="flex flex-wrap gap-5">
            <button type="button" onClick={() => setActiveLegal("kvkk")} className="hover:text-white underline cursor-pointer">
              KVKK
            </button>
            <button type="button" onClick={() => setActiveLegal("gizlilik")} className="hover:text-white underline cursor-pointer">
              Gizlilik ve Çerez
            </button>
            <button type="button" onClick={() => setActiveLegal("kullanim")} className="hover:text-white underline cursor-pointer">
              Kullanım Şartları
            </button>
            <button type="button" onClick={() => setActiveLegal("kunye")} className="hover:text-white underline cursor-pointer">
              Şirket Künyesi
            </button>
          </div>
          <p>© 2026 NOVA Global. Tüm hakları saklıdır.</p>
        </div>
      </div>

      <LegalModal type={activeLegal} onClose={() => setActiveLegal(null)} />
    </footer>
  );
}
