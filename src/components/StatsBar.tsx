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
      className="py-16 sm:py-24 lg:py-32 bg-[#F7F3EE] text-[#1A1315] border-b border-[#5B0810]/12"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Clear Explanatory Overview on Warm Ivory */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="space-y-3 sm:space-y-4">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5B0810]">
                {language === "tr" ? "Otel ve Fabrika Sahasında" : "Hospitality & Industrial Operations"}
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#1A1315] leading-[1.15] tracking-[-0.025em]">
                {language === "tr"
                  ? "Turizmde kesintisiz servis, üretimde düzenli saha operasyonu."
                  : "Hospitality precision on the coast, shift discipline on the factory floor."}
              </h2>
              <p className="text-[15px] sm:text-base text-neutral-700 leading-relaxed">
                {language === "tr"
                  ? "Otellerin restoran servisi, banket ve kat hizmetlerini; fabrika ve paketleme tesislerinin yardımcı saha operasyonlarını kendi ekibimiz ve saha sorumlumuzla yönetiyoruz. Aynı zamanda şirketler ve bireysel başvuru sahipleri için çalışma izni, Antalya ikamet izni ve öğrenci vizesi dosyalarını güncel mevzuata uygun şekilde hazırlıyoruz."
                  : "We manage hotel restaurant, banquet, housekeeping, and industrial facility support with our own supervised field teams, while preparing compliant work permit, Antalya residence permit, and student visa files."}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 sm:gap-y-6 pt-6 border-t border-[#5B0810]/20">
              {pillars.map((item, idx) => (
                <div key={item.title} className="space-y-1">
                  <span className="block text-[11px] font-semibold tracking-[0.16em] text-[#5B0810]">
                    0{idx + 1}
                  </span>
                  <h3 className="text-sm font-semibold text-[#1A1315]">{item.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Authentic Documentary Factory Floor Photograph */}
          <div className="lg:col-span-6 space-y-2.5">
            <div className="relative aspect-[16/10] w-full rounded-sm overflow-hidden bg-[#2B0409] ring-1 ring-[#5B0810]/15">
              <Image
                src="/images/nova-factory-operations.jpg"
                alt="Antalya üretim ve paketleme tesisinde çalışan saha ekibi"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
            <div className="flex items-center justify-between text-[11px] tracking-[0.12em] uppercase text-[#5B0810]/80 pt-1">
              <span>{language === "tr" ? "Fabrika ve Paketleme Saha Operasyonu" : "Factory & Packaging Floor Operations"}</span>
              <span>Antalya · OSB</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
