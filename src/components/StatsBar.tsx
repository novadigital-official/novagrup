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
    <section aria-label="Kurumsal yaklaşım" className="py-24 sm:py-28 bg-white border-b border-black/[0.08]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Left: Calm Institutional Overview + Hairline Pillars (Zero Boxes) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#5B0810]">
                {language === "tr" ? "Sahada Ne Yapıyoruz?" : "Operational Focus"}
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#181516] leading-[1.15] tracking-[-0.025em]">
                {language === "tr"
                  ? "Sezon yoğunluğunda operasyonu tek elden yöneten çözüm ortağınız."
                  : "One accountable partner for peak-season hospitality operations."}
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed">
                {language === "tr"
                  ? "Otel ve tesislerin günlük yükünü alan kat hizmetleri, genel alan temizliği ve banket operasyonlarını kendi saha ekibimiz ve sorumlumuzla yürütüyoruz. Aynı zamanda şirketler ve bireysel başvuru sahipleri için çalışma izni, ikamet ve öğrenci vizesi dosyalarını mevzuata uygun şekilde hazırlıyoruz."
                  : "We run daily housekeeping, common-area cleaning, and banquet operations for hotels and facilities with our own field teams and supervisors, alongside compliant work permit, residence, and student visa file preparation."}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-6 border-t border-black/10">
              {pillars.map((item) => (
                <div key={item.title} className="space-y-1">
                  <h3 className="text-sm font-semibold text-[#181516]">{item.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Single Large Uncluttered Executive Boardroom Photograph */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#F5F2ED]">
              <Image
                src="/images/nova-grants-meeting.jpg"
                alt="NOVA Global Antalya yönetim ve danışmanlık toplantısı"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
