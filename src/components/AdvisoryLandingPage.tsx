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
    <div className="min-h-screen bg-white text-[#181516]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main>
        {/* HERO: DEEP BURGUNDY */}
        <section className="hero-mesh pt-32 pb-20 sm:pt-40 sm:pb-24 text-white">
          <div className="max-w-6xl mx-auto px-6 space-y-6">
            <nav aria-label="Breadcrumb" className="text-xs text-white/70 flex items-center gap-2">
              <Link href="/" className="hover:text-white transition-colors">
                Ana Sayfa
              </Link>
              <span>/</span>
              <span className="text-white">{breadcrumbLabel}</span>
            </nav>

            <div className="max-w-3xl space-y-5">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-white/70">
                {eyebrow}
              </p>
              <h1 className="text-3xl sm:text-5xl font-semibold text-white leading-[1.1] tracking-[-0.03em]">
                {h1}
              </h1>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed">{lead}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-md bg-white hover:bg-[#F5F2ED] text-[#280408] font-semibold text-sm transition-colors"
                >
                  WhatsApp'tan Bilgi Alın
                </a>
                <a
                  href="tel:05070871789"
                  className="px-7 py-3.5 rounded-md bg-transparent hover:bg-white/10 text-white border border-white/35 font-medium text-sm transition-colors"
                >
                  0507 087 17 89
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SCOPE: PURE WHITE (HAIRLINE EDITORIAL GRID, ZERO BOXES) */}
        <section className="py-24 bg-white border-b border-black/[0.08]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl space-y-3 mb-14">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#181516] tracking-[-0.025em]">
                {scopeTitle}
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed">{scopeSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {scopeItems.map((item) => (
                <div key={item.title} className="pt-5 border-t border-black/20 space-y-2">
                  <h3 className="text-base font-semibold text-[#181516]">{item.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS: WARM STONE */}
        <section className="py-24 bg-[#F5F2ED] border-b border-black/[0.08]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl space-y-2 mb-14">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#181516] tracking-[-0.025em]">
                {processTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {processSteps.map((step, idx) => (
                <div key={step.title} className="pt-5 border-t border-black/20 space-y-2">
                  <span className="block text-xs font-medium text-[#5B0810]">0{idx + 1}</span>
                  <h3 className="text-base font-semibold text-[#181516]">{step.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ & LEGAL NOTICE: PURE WHITE */}
        <section className="py-24 bg-white border-b border-black/[0.08]">
          <div className="max-w-6xl mx-auto px-6 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-4 space-y-2">
                <h2 className="text-3xl font-semibold text-[#181516] tracking-[-0.025em]">
                  Sık sorulan sorular
                </h2>
                <p className="text-sm text-neutral-600">
                  Evrak listesi, süreç sınırları ve yasal işleyiş hakkında net bilgiler.
                </p>
              </div>
              <div className="lg:col-span-8 divide-y divide-black/15 border-y border-black/15">
                {faqs.map((f) => (
                  <div key={f.q} className="py-6 space-y-2">
                    <h3 className="text-base font-medium text-[#181516]">{f.q}</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-black/10 text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-4xl">
              <strong className="text-[#181516] block mb-1">Yasal Bilgilendirme</strong>
              {legalNote}
            </div>
          </div>
        </section>

        {/* DIRECT CTA & RELATED LINKS: WARM STONE */}
        <section className="py-24 bg-[#F5F2ED]">
          <div className="max-w-6xl mx-auto px-6 space-y-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b border-black/12">
              <div className="space-y-2 max-w-xl">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#181516] tracking-[-0.025em]">
                  Başvuru dosyanız için ön değerlendirme alın
                </h2>
                <p className="text-sm sm:text-base text-neutral-600">
                  Tüm danışmanlık hizmetleri yazılı sözleşme ve fatura kapsamında sunulur.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-md bg-[#5B0810] hover:bg-[#3E060C] text-white font-semibold text-sm transition-colors"
                >
                  WhatsApp'tan Yazın
                </a>
                <a
                  href="tel:05070871789"
                  className="px-7 py-3.5 rounded-md bg-white hover:bg-neutral-50 text-[#181516] border border-black/20 font-medium text-sm transition-colors"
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
                  className="group flex items-center justify-between py-2 border-b border-black/15 hover:border-[#5B0810] transition-colors"
                >
                  <span className="text-sm font-medium text-[#181516] group-hover:text-[#5B0810] transition-colors">
                    {item.label}
                  </span>
                  <span className="text-xs text-neutral-500 group-hover:text-[#5B0810]">İncele</span>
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
