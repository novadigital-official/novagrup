import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/en/turkey-work-permit-6735";

export const metadata: Metadata = {
  title: "Turkey Work Permit Advisory (Law 6735) | NOVA Global",
  description:
    "Law 6735 employer work permit file preparation in Antalya & Turkey: 5-Turkish-staff rule, 500,000 TL capital check, partner exemptions, and e-Permit setup.",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      tr: "https://www.novaorganizasyon7.com.tr/calisma-izni-dosya-danismanligi",
      en: PAGE_URL,
      ru: "https://www.novaorganizasyon7.com.tr/ru/razreshenie-na-rabotu-turtsiya",
      "x-default": "https://www.novaorganizasyon7.com.tr/calisma-izni-dosya-danismanligi",
    },
  },
  openGraph: {
    title: "Turkey Work Permit Advisory (Law 6735) | NOVA Global",
    description:
      "5-Turkish-employee ratio checks, paid-in capital/turnover verification, and e-Permit dossier advisory for employers and foreign company partners.",
    url: PAGE_URL,
    siteName: "NOVA Global",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/og-work-permit.jpg",
        width: 1200,
        height: 630,
        alt: "Turkey Work Permit Advisory Law 6735 | NOVA Global",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Turkey Work Permit Advisory (Law 6735) | NOVA Global",
    description:
      "Employer and foreign company partner work permit (Law 6735) eligibility checks and e-Permit dossier prep.",
    images: ["/images/og-work-permit.jpg"],
  },
};

const faqs = [
  {
    q: "What are the core Law 6735 requirements for employer work permits in Turkey?",
    a: "As a general rule, employers must hire at least 5 Turkish citizens per foreign employee (companies with 50M TL+ annual net sales are exempt for the first 5 foreign workers) and hold at least 500,000 TL paid-in capital (or 8M TL net sales / 150K USD exports for active companies).",
  },
  {
    q: "How does a foreign company partner apply for a work permit?",
    a: "A foreign shareholder holding at least 20% equity and 500,000 TL capital is exempt from the 5-Turkish-employee requirement during the first 6 months (it applies from month 7). Shareholders contributing 100,000 USD+ qualify for employment and financial criteria exemption.",
  },
  {
    q: "When should work permit renewals be prepared?",
    a: "Extensions must be filed within the 60-day window before card expiration. Checking SGK payroll compliance, balance sheets, and contracts ahead of that window avoids preventable disruptions.",
  },
  {
    q: "Who files the official application and grants approval?",
    a: "The employer or authorized representative files directly via e-Permit using e-Signature. Approvals rest solely with the Ministry of Labor and Social Security; NOVA Global provides dossier preparation advisory only.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Turkey Work Permit Advisory (Law 6735) | NOVA Global",
      inLanguage: "en-US",
      dateModified: "2026-12-31",
    },
    {
      "@type": "Service",
      name: "Turkey Work Permit (Law 6735) File Advisory",
      url: PAGE_URL,
      description:
        "Eligibility analysis and e-Permit file preparation for employers sponsoring existing staff and foreign company partners in Turkey under Law No. 6735.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Turkey"],
      serviceType: "Work Permit File Advisory",
      inLanguage: "en-US",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.novaorganizasyon7.com.tr" },
        { "@type": "ListItem", position: 2, name: "Turkey Work Permit (6735)", item: PAGE_URL },
      ],
    },
  ],
};

export default function EnglishTurkeyWorkPermitPage() {
  return (
    <AdvisoryLandingPage
      lang="en"
      wizardTopic="calisma"
      breadcrumbLabel="Work Permit (Law 6735)"
      h1="Turkey Work Permit File Advisory (Law No. 6735)"
      lead="Eligibility screening, 5-Turkish-employee quota verification, financial threshold checks, and complete e-Permit dossier preparation for employers and foreign company partners in Antalya and across Turkey."
      whatsappText="Hello, I would like information about Turkey work permit (Law 6735) file advisory for our company."
      scopeTitle="What our Law 6735 advisory covers"
      scopeSubtitle="Structured dossier preparation so employers submit compliant e-Permit applications on the first pass."
      scopeItems={[
        {
          title: "Quota & Financial Screening",
          desc: "Pre-filing review of the 5-Turkish-employee rule, 500,000 TL capital threshold, 8M TL net sales, or 150K USD exports.",
        },
        {
          title: "Domestic & Consular Files",
          desc: "Document checklists for applicants with a 6+ month residence permit in Turkey or a Turkish consulate reference number.",
        },
        {
          title: "Partner & Renewal Files",
          desc: "20% equity / 500,000 TL foreign shareholder filings and 60-day extension readiness with SGK compliance checks.",
        },
        {
          title: "SGK & Incentive Guidance",
          desc: "Optional referral guidance on eligible SGK payroll incentives and KOSGEB support documentation.",
        },
      ]}
      extraSectionTitle="Summary of Law 6735 Employer Thresholds (2026)"
      extraSectionSubtitle="Core employment and financial benchmarks reviewed prior to submitting via the e-Permit portal:"
      extraBlocks={[
        {
          heading: "Employment Quota",
          items: [
            "Min. 5 Turkish employees per foreign worker",
            "First 5 exempt if net sales >= 50M TL",
            "Active SGK payroll verification",
          ],
        },
        {
          heading: "Financial Criteria",
          items: [
            "Min. 500,000 TL paid-in capital (new firms)",
            "Or 8M TL net sales (active 1+ year firms)",
            "Or 150,000 USD annual export volume",
          ],
        },
        {
          heading: "Company Partners",
          items: [
            "Min. 20% equity and 500,000 TL capital share",
            "First 6 months exempt from 5-Turkish rule",
            "100,000 USD+ share exempt from criteria",
          ],
        },
        {
          heading: "e-Permit Core File",
          items: [
            "Employment contract, TTSG & tax plate",
            "CPA-certified balance sheet & SGK list",
            "Passport, translated diploma & e-Signature",
          ],
        },
      ]}
      processTitle="How our 4-step corporate process works"
      processSteps={[
        {
          title: "Eligibility Audit",
          desc: "We check company capital, net sales, exports, and current SGK Turkish employee count.",
        },
        {
          title: "Document Checklist",
          desc: "Both employer and applicant receive an exact checklist tailored to domestic or consular filing.",
        },
        {
          title: "Dossier Alignment",
          desc: "Contracts, salary multipliers, translations, and balance sheets are cross-verified.",
        },
        {
          title: "e-Permit Readiness",
          desc: "Step-by-step guidance for the employer's official e-Signature portal submission and fees.",
        },
      ]}
      faqs={faqs}
      legalNote="NOVA Global provides Law 6735 file preparation advisory for employers filing for their existing staff or foreign company partners only. NOVA Global is not a private employment agency under Law No. 4904 and does not place workers. Final decisions rest solely with the Ministry of Labor and Social Security; no approval guarantee or legal representation under Law No. 1136 is provided."
      relatedLinks={[
        { label: "Çalışma İzni Danışmanlığı (Türkçe)", href: "/calisma-izni-dosya-danismanligi" },
        { label: "Разрешение на работу (Русский)", href: "/ru/razreshenie-na-rabotu-turtsiya" },
        { label: "Antalya Residence Permit (English)", href: "/en/antalya-residence-permit" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
