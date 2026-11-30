"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/lib/LanguageContext";

export default function WhatsAppButton() {
  const { t } = useLanguage();
  const encodedText = encodeURIComponent(t.whatsapp.prefilledText);

  return (
    <a
      href={`${siteConfig.social.whatsappUrl}?text=${encodedText}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-5 right-5 z-50 group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-brand-deeper hover:bg-brand-base text-white border border-gold/40 shadow-lg shadow-black/25 transition-colors duration-200"
    >
      <MessageCircle size={18} className="text-gold shrink-0" />
      <span className="text-xs font-semibold tracking-wide hidden sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
