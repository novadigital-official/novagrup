"use client";

import { useState, useSyncExternalStore } from "react";

type ConsentState = "granted" | "denied" | "unset";

const CONSENT_KEY = "nova_cookie_consent";
const CONSENT_EVENT = "nova-cookie-consent-change";

const COPY = {
  tr: {
    text: "Sitemizde deneyimi iyileştirmek ve anonim trafik ölçümü yapmak için çerezler (Google Analytics 4) kullanılır.",
    accept: "Kabul Et",
    reject: "Sadece Zorunlu",
  },
  en: {
    text: "We use cookies (Google Analytics 4) to improve the site and measure anonymous traffic.",
    accept: "Accept",
    reject: "Essential Only",
  },
  ru: {
    text: "Мы используем файлы cookie (Google Analytics 4) для улучшения работы сайта и анонимной статистики.",
    accept: "Принять",
    reject: "Только необходимые",
  },
};

function subscribe(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", cb);
  window.addEventListener(CONSENT_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(CONSENT_EVENT, cb);
  };
}

function getSnapshot(): ConsentState {
  try {
    const val = window.localStorage.getItem(CONSENT_KEY);
    if (val === "granted" || val === "denied") return val;
    return "unset";
  } catch {
    return "denied";
  }
}

function getServerSnapshot(): ConsentState {
  return "granted"; // Prevent SSR flash; banner appears only on client if unset
}

function updateGtagConsent(state: "granted" | "denied") {
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  w.gtag?.("consent", "update", {
    analytics_storage: state,
  });
}

export default function CookieConsent({ lang = "tr" }: { lang?: "tr" | "en" | "ru" }) {
  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [dismissed, setDismissed] = useState(false);

  if (stored !== "unset" || dismissed) return null;

  const copy = COPY[lang];

  const handleChoice = (choice: "granted" | "denied") => {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      // Ignore restricted storage
    }
    updateGtagConsent(choice);
    setDismissed(true);
  };

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-20 sm:right-auto sm:max-w-sm z-40 rounded-md bg-[#1E0206]/95 backdrop-blur-md text-white border border-white/15 shadow-2xl p-4 space-y-3"
    >
      <p className="text-xs text-white/85 leading-relaxed">{copy.text}</p>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => handleChoice("granted")}
          className="px-3.5 py-2 rounded-sm bg-[#F7F3EE] hover:bg-white text-[#2B0409] text-xs font-semibold transition-colors cursor-pointer"
        >
          {copy.accept}
        </button>
        <button
          type="button"
          onClick={() => handleChoice("denied")}
          className="px-3.5 py-2 rounded-sm border border-white/30 hover:bg-white/10 text-white text-xs font-medium transition-colors cursor-pointer"
        >
          {copy.reject}
        </button>
      </div>
    </div>
  );
}
