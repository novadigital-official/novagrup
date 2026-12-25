import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";

export interface AdvisoryPageProps {
  breadcrumbLabel: string;
  eyebrow: string;
  h1: string;
  lead: string;
  whatsappText: string;
  scopeTitle: string;
  scopeSubtitle: string;
  scopeItems: { title: string; desc: string }[];
  processTitle: string;
  processSteps: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  legalNote: string;
  relatedLinks: { label: string; href: string }[];
  jsonLd: Record<string, unknown>;
}

export default function AdvisoryLandingPage({
  breadcrumbLabel,
  eyebrow,
  h1,
  lead,
  whatsappText,
  scopeTitle,
  scopeSubtitle,
  scopeItems,
  processTitle,
  processSteps,
  faqs,
  legalNote,
  relatedLinks,
  jsonLd,
}: AdvisoryPageProps) {
  const waHref = `https://wa.me/905070871789?text=${encodeURIComponent(whatsappText)}`;

  return (
    <div className="min-h-screen bg-[#F7F3EE] text-[#1A1315]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main>
        {/* 1. HERO: DEEP WINE BURGUNDY */}
        <section className="hero-mesh pt-24 pb-16 sm:pt-36 sm:pb-24 text-white border-b border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-5 sm:space-y-6">
            <nav aria-label="Breadcrumb" className="text-xs text-white/65 flex items-center gap-2">
              <Link href="/" className="hover:text-white transition-colors">
                Ana Sayfa
              </Link>
              <span>/</span>
              <span className="text-white">{breadcrumbLabel}</span>
            </nav>

            <div className="max-w-3xl space-y-5">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#E8C9CE]">
                {eyebrow}
              </p>
              <h1 className="text-3xl sm:text-5xl font-semibold text-white leading-[1.08] tracking-[-0.03em]">
                {h1}
              </h1>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed">{lead}</p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-sm bg-white hover:bg-[#F7F3EE] text-[#2B0409] font-semibold text-sm transition-colors"
                >
                  WhatsApp'tan Bilgi Alın
                </a>
                <a
                  href="tel:+905070871789"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-sm bg-transparent hover:bg-white/10 text-white border border-white/35 font-medium text-sm transition-colors"
                >
                  0507 087 17 89
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. SCOPE: WARM IVORY */}
        <section className="py-16 sm:py-24 bg-[#F7F3EE] border-b border-[#5B0810]/12">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <div className="max-w-2xl space-y-3 mb-14">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#1A1315] tracking-[-0.03em]">
                {scopeTitle}
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed">{scopeSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {scopeItems.map((item, idx) => (
                <div key={item.title} className="bg-white border border-[#5B0810]/12 rounded-md p-5 sm:p-6 space-y-2.5">
                  <span className="block text-2xl font-light text-[#5B0810]">0{idx + 1}</span>
                  <h3 className="text-base font-semibold text-[#1A1315]">{item.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. PROCESS: DEEP WINE BURGUNDY */}
        <section className="py-16 sm:py-24 bg-[#3B060D] text-white border-b border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <div className="max-w-2xl space-y-2 mb-14">
              <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-[-0.03em]">
                {processTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {processSteps.map((step, idx) => (
                <div key={step.title} className="bg-[#2B0409] border border-white/12 rounded-md p-5 sm:p-6 space-y-2.5">
                  <span className="block text-2xl font-light text-[#E8C9CE]">0{idx + 1}</span>
                  <h3 className="text-base font-semibold text-white">{step.title}</h3>
                  <p className="text-sm text-white/75 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. FAQ & LEGAL NOTICE: WARM IVORY */}
        <section className="py-16 sm:py-24 bg-[#F7F3EE] border-b border-[#5B0810]/12">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-12 sm:space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-4 space-y-2">
                <h2 className="text-3xl font-semibold text-[#1A1315] tracking-[-0.03em]">
                  Sık sorulan sorular
                </h2>
                <p className="text-sm text-neutral-600">
                  Evrak listesi, süreç sınırları ve yasal işleyiş hakkında net bilgiler.
                </p>
              </div>
              <div className="lg:col-span-8 bg-white border border-[#5B0810]/12 rounded-md divide-y divide-[#5B0810]/12">
                {faqs.map((f) => (
                  <div key={f.q} className="p-5 sm:p-6 space-y-2">
                    <h3 className="text-base font-medium text-[#1A1315]">{f.q}</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-[#5B0810]/15 text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-4xl">
              <strong className="text-[#5B0810] block mb-1">Yasal Bilgilendirme</strong>
              {legalNote}
            </div>
          </div>
        </section>

        {/* 5. DIRECT CTA & RELATED LINKS: DEEP WINE BURGUNDY */}
        <section className="py-16 sm:py-24 bg-[#2B0409] text-white border-b border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-10 sm:space-y-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b border-white/15">
              <div className="space-y-2 max-w-xl">
                <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-[-0.03em]">
                  Başvuru dosyanız için ön değerlendirme alın
                </h2>
                <p className="text-sm sm:text-base text-white/75">
                  Tüm danışmanlık hizmetleri yazılı sözleşme ve fatura kapsamında sunulur.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-sm bg-white hover:bg-[#F7F3EE] text-[#2B0409] font-semibold text-sm transition-colors"
                >
                  WhatsApp'tan Yazın
                </a>
                <a
                  href="tel:+905070871789"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-sm bg-transparent hover:bg-white/10 text-white border border-white/35 font-medium text-sm transition-colors"
                >
                  0507 087 17 89
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between py-2.5 border-b border-white/20 hover:border-white transition-colors"
                >
                  <span className="text-sm font-medium text-white/90 group-hover:text-white transition-colors">
                    {item.label}
                  </span>
                  <span className="text-xs text-[#E8C9CE] group-hover:text-white">İncele</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
