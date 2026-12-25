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
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 group inline-flex items-center justify-center gap-2.5 w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-2.5 rounded-full bg-[#3B060D] hover:bg-[#5B0810] text-white border border-white/25 shadow-lg shadow-black/35 transition-all duration-300 hover:-translate-y-0.5"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-[#E8C9CE]/50 animate-soft-pulse pointer-events-none"
      />
      <MessageCircle size={20} className="relative z-10 text-white shrink-0 sm:w-[18px] sm:h-[18px]" />
      <span className="relative z-10 text-xs font-semibold tracking-wide hidden sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
