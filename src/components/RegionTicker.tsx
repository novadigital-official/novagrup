"use client";

import { useLanguage } from "@/lib/LanguageContext";

const itemsTR = [
  "Antalya Merkez",
  "Belek & Kundu Otelleri",
  "Otel Restoran & Banket",
  "Antalya OSB Fabrika Operasyonu",
  "Kat Hizmetleri & Hijyen",
  "Animasyon & Sahne Şovları",
  "6735 Çalışma İzni Danışmanlığı",
  "Antalya e-İkamet",
  "Öğrenci Vizesi Dosya Rehberliği",
  "Kemer · Alanya · Bodrum · Marmaris",
];

const itemsEN = [
  "Antalya Central",
  "Belek & Kundu Resorts",
  "Hotel Dining & Banquet",
  "Antalya OIZ Factory Operations",
  "Housekeeping & Hygiene",
  "Animation & Stage Shows",
  "Law 6735 Work Permit Advisory",
  "Antalya e-Ikamet",
  "Student Visa File Guidance",
  "Kemer · Alanya · Bodrum · Marmaris",
];

export default function RegionTicker() {
  const { language } = useLanguage();
  const list = language === "tr" ? itemsTR : itemsEN;

  return (
    <div
      aria-label={language === "tr" ? "Hizmet alanları ve bölgeler" : "Service areas and regions"}
      className="bg-[#1E0206] border-b border-white/10 py-3.5 overflow-hidden select-none"
    >
      <div className="animate-nova-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0" aria-hidden={dup === 1}>
            {list.map((item) => (
              <div key={`${dup}-${item}`} className="flex items-center">
                <span className="px-5 text-[11px] sm:text-xs font-medium tracking-[0.18em] uppercase text-[#E8C9CE]/90 whitespace-nowrap">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#73101B]" aria-hidden="true" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
