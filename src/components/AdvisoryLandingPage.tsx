import Link from "next/link";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import DocumentCheckWizard, { StageKey, WizardLang, WizardTopic } from "./DocumentCheckWizard";

export interface AdvisoryPageProps {
  lang?: WizardLang;
  wizardTopic?: WizardTopic;
  defaultStage?: StageKey;
  breadcrumbLabel: string;
  parentBreadcrumb?: { label: string; href: string };
  h1: string;
  lead: string;
  whatsappText: string;
  scopeTitle: string;
  scopeSubtitle: string;
  scopeItems: { title: string; desc: string }[];
  extraSectionTitle?: string;
  extraSectionSubtitle?: string;
  extraBlocks?: { heading: string; items: string[] }[];
  summaryCardTitle?: string;
  summaryCardItems?: string[];
  processTitle: string;
  processSteps: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  legalNote: string;
  relatedLinks: { label: string; href: string }[];
  jsonLd: Record<string, unknown>;
}

const LABELS = {
  tr: {
    home: "Ana Sayfa",
    waHero: "WhatsApp'tan Bilgi Alın",
    faqTitle: "Sık sorulan sorular",
    faqSub: "Evrak listesi, süreler ve başvuru işleyişi hakkında net yanıtlar.",
    updatedLabel: "Güncelleme: 2026 Mevzuatına Uygundur",
    summaryDefaultTitle: "2026 Hızlı Özet",
    ctaTitle: "Başvuru dosyanız için ön değerlendirme alın",
    ctaSub: "Tüm danışmanlık hizmetleri yazılı sözleşme ve fatura kapsamında sunulur.",
    ctaWa: "WhatsApp'tan Yazın",
    inspect: "İncele",
  },
  en: {
    home: "Home",
    waHero: "Get Info on WhatsApp",
    faqTitle: "Frequently Asked Questions",
    faqSub: "Clear answers on document lists, timelines, and application stages.",
    updatedLabel: "Updated for 2026 Regulations",
    summaryDefaultTitle: "2026 Quick Summary",
    ctaTitle: "Request an initial assessment for your application file",
    ctaSub: "All advisory services are delivered under formal written contracts and invoicing.",
    ctaWa: "Message on WhatsApp",
    inspect: "Explore",
  },
  ru: {
    home: "Главная",
    waHero: "Написать в WhatsApp",
    faqTitle: "Частые вопросы",
    faqSub: "Понятные ответы по документам, срокам и этапам подачи.",
    updatedLabel: "Актуально на 2026 год",
    summaryDefaultTitle: "Кратко на 2026 год",
    ctaTitle: "Получите предварительную оценку вашего пакета документов",
    ctaSub: "Все консультационные услуги оказываются по письменному договору с официальным счётом.",
    ctaWa: "Написать в WhatsApp",
    inspect: "Подробнее",
  },
};

export default function AdvisoryLandingPage({
  lang = "tr",
  wizardTopic = "ikamet",
  defaultStage = "first",
  breadcrumbLabel,
  parentBreadcrumb,
  h1,
  lead,
  whatsappText,
  scopeTitle,
  scopeSubtitle,
  scopeItems,
  extraSectionTitle,
  extraSectionSubtitle,
  extraBlocks,
  summaryCardTitle,
  summaryCardItems,
  processTitle,
  processSteps,
  faqs,
  legalNote,
  relatedLinks,
  jsonLd,
}: AdvisoryPageProps) {
  const waHref = `https://wa.me/905070871789?text=${encodeURIComponent(whatsappText)}`;
  const l = LABELS[lang];

  const derivedSummary =
    summaryCardItems && summaryCardItems.length > 0
      ? summaryCardItems
      : (extraBlocks || [])
          .slice(0, 4)
          .map((b) => `${b.heading}: ${b.items[0] || ""}`)
          .filter(Boolean);

  return (
    <div className="min-h-screen bg-[#F7F3EE] text-[#1A1315]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar pageLang={lang} />

      <main>
        {/* 1. HERO: DEEP WINE BURGUNDY (BALANCED 2-COLUMN DESKTOP) */}
        <section className="hero-mesh pt-24 pb-14 sm:pt-36 sm:pb-22 text-white border-b border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-5 sm:space-y-6">
            <nav aria-label="Breadcrumb" className="text-xs text-white/75 flex flex-wrap items-center gap-2">
              <Link href="/" className="hover:text-white transition-colors">
                {l.home}
              </Link>
              {parentBreadcrumb && (
                <>
                  <span>/</span>
                  <Link href={parentBreadcrumb.href} className="hover:text-white transition-colors">
                    {parentBreadcrumb.label}
                  </Link>
                </>
              )}
              <span>/</span>
              <span className="text-white">{breadcrumbLabel}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <h1 className="text-3xl sm:text-5xl font-semibold text-white leading-[1.08] tracking-[-0.03em]">
                  {h1}
                </h1>
                <p className="text-base sm:text-lg text-white/85 leading-relaxed">{lead}</p>
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-sm bg-white hover:bg-[#F7F3EE] text-[#2B0409] font-semibold text-sm transition-colors"
                  >
                    {l.waHero}
                  </a>
                  <a
                    href="tel:+905070871789"
                    className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-sm bg-transparent hover:bg-white/10 text-white border border-white/35 font-medium text-sm transition-colors"
                  >
                    +90 507 087 17 89
                  </a>
                </div>
                <p className="text-xs text-white/75 pt-1">{l.updatedLabel}</p>
              </div>

              {derivedSummary.length > 0 && (
                <aside
                  aria-label={summaryCardTitle || l.summaryDefaultTitle}
                  className="lg:col-span-5 rounded-md bg-[#1E0206]/70 border border-white/15 p-5 sm:p-6 space-y-4 backdrop-blur-xs shadow-xl shadow-black/25"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E8C9CE]">
                    {summaryCardTitle || l.summaryDefaultTitle}
                  </p>
                  <ul className="space-y-3 text-sm text-white/90">
                    {derivedSummary.map((line) => (
                      <li key={line} className="flex items-start gap-2.5 leading-snug">
                        <CheckCircle2 size={16} className="text-[#E8C9CE] shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>
          </div>
        </section>

        {/* 2. SCOPE + STATIC SSR FACT BLOCKS (AI & SEARCH EXTRACTABLE): WARM IVORY */}
        <section className="py-16 sm:py-24 bg-ivory-editorial border-b border-[#5B0810]/12">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-14">
            <div>
              <div className="max-w-2xl space-y-3 mb-10">
                <h2 className="text-3xl sm:text-4xl font-semibold text-[#1A1315] tracking-[-0.03em]">
                  {scopeTitle}
                </h2>
                <p className="text-base text-neutral-700 leading-relaxed">{scopeSubtitle}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                {scopeItems.map((item) => (
                  <div key={item.title} className="bg-white border border-[#5B0810]/12 rounded-md p-5 sm:p-6 space-y-2.5">
                    <h3 className="text-base font-semibold text-[#1A1315]">{item.title}</h3>
                    <p className="text-sm text-neutral-700 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {extraBlocks && extraBlocks.length > 0 && (
              <div className="pt-10 border-t border-[#5B0810]/15 space-y-8">
                {extraSectionTitle && (
                  <div className="max-w-3xl space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-semibold text-[#1A1315] tracking-[-0.025em]">
                      {extraSectionTitle}
                    </h2>
                    {extraSectionSubtitle && (
                      <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                        {extraSectionSubtitle}
                      </p>
                    )}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {extraBlocks.map((blk) => (
                    <div key={blk.heading} className="bg-white border border-[#5B0810]/12 rounded-md p-5 space-y-3">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-[#5B0810]">
                        {blk.heading}
                      </h3>
                      <ul className="space-y-2 text-sm text-neutral-700">
                        {blk.items.map((it) => (
                          <li key={it} className="flex items-start gap-2 leading-relaxed">
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#5B0810]/70 shrink-0" aria-hidden="true" />
                            <span>{it}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 3. FOCUSED DOCUMENT CHECKLIST ON DEEP WINE BURGUNDY */}
        <section className="py-16 sm:py-24 bg-wine-editorial border-b border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <DocumentCheckWizard
              lang={lang}
              defaultTopic={wizardTopic}
              defaultStage={defaultStage}
              lockTopic
            />
          </div>
        </section>

        {/* 4. PROCESS: WARM IVORY */}
        <section className="py-16 sm:py-24 bg-ivory-editorial border-b border-[#5B0810]/12">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <div className="max-w-2xl space-y-2 mb-10">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#1A1315] tracking-[-0.03em]">
                {processTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {processSteps.map((step, idx) => (
                <div key={step.title} className="bg-white border border-[#5B0810]/12 rounded-md p-5 sm:p-6 space-y-2.5">
                  <span className="block text-xl font-medium text-[#5B0810]">0{idx + 1}</span>
                  <h3 className="text-base font-semibold text-[#1A1315]">{step.title}</h3>
                  <p className="text-sm text-neutral-700 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. ACCORDION FAQ & DIRECT CTA: DEEP WINE BURGUNDY */}
        <section className="py-16 sm:py-24 bg-wine-deep text-white border-b border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 space-y-2">
                <h2 className="text-3xl font-semibold text-white tracking-[-0.03em]">
                  {l.faqTitle}
                </h2>
                <p className="text-sm text-white/80">{l.faqSub}</p>
              </div>
              <div className="lg:col-span-8 bg-[#F7F3EE] text-[#1A1315] rounded-md divide-y divide-[#5B0810]/12">
                {faqs.map((f, idx) => (
                  <details key={f.q} open={idx === 0} className="group px-5 sm:px-6">
                    <summary className="list-none flex items-center justify-between gap-4 py-5 cursor-pointer select-none">
                      <span className="text-base font-semibold text-[#1A1315] group-hover:text-[#5B0810] transition-colors">
                        {f.q}
                      </span>
                      <ChevronDown
                        size={18}
                        className="text-[#5B0810] shrink-0 transition-transform duration-200 group-open:rotate-180"
                      />
                    </summary>
                    <p className="pb-5 pr-2 sm:pr-6 text-sm text-neutral-700 leading-relaxed">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            <p className="pt-6 border-t border-white/15 text-xs text-white/75 leading-relaxed max-w-4xl">
              {legalNote}
            </p>

            {/* DIRECT CTA & RELATED LINKS */}
            <div className="pt-8 border-t border-white/15 space-y-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-xl">
                  <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-[-0.03em]">
                    {l.ctaTitle}
                  </h2>
                  <p className="text-sm sm:text-base text-white/80">{l.ctaSub}</p>
                </div>
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-sm bg-white hover:bg-[#F7F3EE] text-[#2B0409] font-semibold text-sm transition-colors"
                  >
                    {l.ctaWa}
                  </a>
                  <a
                    href="tel:+905070871789"
                    className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-sm bg-transparent hover:bg-white/10 text-white border border-white/35 font-medium text-sm transition-colors"
                  >
                    +90 507 087 17 89
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center justify-between py-2.5 border-b border-white/20 hover:border-white transition-colors"
                  >
                    <span className="text-sm font-medium text-white/90 group-hover:text-white transition-colors">
                      {item.label}
                    </span>
                    <span className="text-xs text-[#E8C9CE] group-hover:text-white shrink-0 ml-3">
                      {l.inspect}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer pageLang={lang} />
      <WhatsAppButton pageLang={lang} />
    </div>
  );
}
