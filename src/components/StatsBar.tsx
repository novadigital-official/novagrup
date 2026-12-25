"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";

export default function StatsBar() {
  const { language, t } = useLanguage();

  const pillars = [
    { title: t.stats.stat1Value, desc: t.stats.stat1Sub },
    { title: t.stats.stat2Value, desc: t.stats.stat2Sub },
    { title: t.stats.stat3Value, desc: t.stats.stat3Sub },
    { title: t.stats.stat4Value, desc: t.stats.stat4Sub },
  ];

  return (
    <section
      aria-label="Sahada ne yapıyoruz"
      className="py-24 sm:py-32 bg-[#F7F3EE] text-[#1A1315] border-b border-[#5B0810]/12"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Left: Calm Editorial Overview on Warm Ivory */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#5B0810]">
                {language === "tr" ? "Otel ve Fabrika Sahasında" : "Hospitality & Industrial Operations"}
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#1A1315] leading-[1.12] tracking-[-0.03em]">
                {language === "tr"
                  ? "Turizmde servis kalitesi, sanayide düzenli saha operasyonu."
                  : "Hospitality precision on the coast, shift discipline on the factory floor."}
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed">
                {language === "tr"
                  ? "Otellerin restoran, banket ve kat hizmetlerini; fabrika ve üretim tesislerinin yardımcı saha operasyonlarını kendi kadromuz ve sorumlumuzla üstleniyoruz. İşletmeler ve bireyler için çalışma izni, ikamet ve öğrenci vizesi süreçlerini de mevzuata uygun şekilde yürütüyoruz."
                  : "We take ownership of hotel dining, banquet, housekeeping, and industrial facility operations with our own supervised teams, while guiding corporate and individual clients through compliant work permit, residence, and student visa filings."}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-7 border-t border-[#5B0810]/20">
              {pillars.map((item, idx) => (
                <div key={item.title} className="space-y-1.5">
                  <span className="block text-[11px] font-semibold tracking-[0.16em] text-[#5B0810]">
                    0{idx + 1}
                  </span>
                  <h3 className="text-sm font-semibold text-[#1A1315]">{item.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Fine-Art Architectural Industrial Operations Photograph */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative aspect-[16/11] w-full rounded-sm overflow-hidden bg-[#2B0409] ring-1 ring-[#5B0810]/15">
              <Image
                src="/images/nova-factory-operations.jpg"
                alt="Antalya modern üretim ve paketleme tesisi saha operasyonu"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
            <div className="flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#5B0810]/80 pt-1">
              <span>{language === "tr" ? "Fabrika ve Tesis Saha Operasyonu" : "Industrial & Facility Operations"}</span>
              <span>Antalya · Ege</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
