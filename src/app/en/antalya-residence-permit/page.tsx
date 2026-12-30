import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/en/antalya-residence-permit";

export const metadata: Metadata = {
  title: "Antalya Residence Permit Advisory (e-Ikamet) | NOVA Global",
  description:
    "Antalya residence permit (e-Ikamet) file preparation, 60-day renewal guidance, closed-district checks, and appointment readiness under Law 6458.",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      tr: "https://www.novaorganizasyon7.com.tr/antalya-ikamet-izni-danismanligi",
      en: PAGE_URL,
      ru: "https://www.novaorganizasyon7.com.tr/ru/vnzh-v-antalii",
      "x-default": "https://www.novaorganizasyon7.com.tr/antalya-ikamet-izni-danismanligi",
    },
  },
  openGraph: {
    title: "Antalya Residence Permit Advisory (e-Ikamet) | NOVA Global",
    description:
      "Structured e-Ikamet document checklist review, extension guidance, and closed-district checks in Antalya, Turkey.",
    url: PAGE_URL,
    siteName: "NOVA GLOBAL",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/nova-office-advisory.jpg",
        width: 1200,
        height: 675,
        alt: "Antalya Residence Permit Advisory | NOVA Global",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Antalya Residence Permit Advisory (e-Ikamet) | NOVA Global",
    description:
      "Structured e-Ikamet document checklist review, 60-day renewal guidance, and closed-district checks in Antalya.",
    images: ["/images/nova-office-advisory.jpg"],
  },
};

const faqs = [
  {
    q: "Which neighborhoods in Antalya are closed to new residence permits?",
    a: "Under Migration Management restrictions, neighborhoods including Liman, Hurma, and Sarisu (Konyaalti), Mahmutlar, Kestel, Avsallar, and Kargicak (Alanya), Topcular (Muratpasa), and AOSB 2-3 (Dosemealti) are closed to new foreign residence registrations. Always verify your lease address via e-Ikamet and YIMER 157 before signing a rental contract.",
  },
  {
    q: "When should I apply for an Antalya residence permit extension?",
    a: "Renewal applications must be submitted within the last 60 days prior to your card expiration date, ensuring your official address registration (Yerleşim Yeri Belgesi), passport (+60 days beyond requested period), and health insurance policy are up to date.",
  },
  {
    q: "What documents are required for a first-time short-term residence permit in Antalya?",
    a: "Core documents include a valid passport (+60 days validity), 4 biometric photos, a notarized lease contract in an open neighborhood (or title deed/TAPU and DASK), Turkish foreign health insurance covering the full period, signed e-Ikamet form, income proof, and official state fee receipts.",
  },
  {
    q: "Who approves the application and how are state fees paid?",
    a: "Under Turkish Law No. 6458, only the Presidency of Migration Management (Göç İdaresi Başkanlığı) evaluates and approves residence permits. All official state fees are paid directly by the applicant to government banks or tax offices; NOVA Global provides structured file preparation and appointment guidance.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Antalya Residence Permit Advisory (e-Ikamet) | NOVA Global",
      inLanguage: "en-US",
      dateModified: "2026-12-31",
    },
    {
      "@type": "Service",
      name: "Antalya Residence Permit (e-Ikamet) File Advisory",
      url: PAGE_URL,
      description:
        "Document checklist verification, closed-neighborhood checks, e-Ikamet form preparation, and 60-day renewal guidance for foreign residents in Antalya.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Konyaaltı", "Muratpaşa", "Kepez", "Alanya", "Kemer", "Turkey"],
      serviceType: "Residence Permit Document Advisory",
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
        { "@type": "ListItem", position: 2, name: "Antalya Residence Permit", item: PAGE_URL },
      ],
    },
  ],
};

export default function EnglishAntalyaResidencePermitPage() {
  return (
    <AdvisoryLandingPage
      lang="en"
      wizardTopic="ikamet"
      breadcrumbLabel="Antalya Residence Permit (e-Ikamet)"
      h1="Antalya Residence Permit (e-Ikamet) File Advisory"
      lead="Clear, compliant document preparation for short-term, property (TAPU), student, family, and renewal residence permits in Antalya. We help you verify open districts and organize every required record before your Migration Office appointment."
      whatsappText="Hello, I would like information about Antalya residence permit (e-Ikamet) file preparation."
      scopeTitle="What our e-Ikamet advisory covers"
      scopeSubtitle="Prevent avoidable delays with a complete, cleanly organized application file tailored to your permit category."
      scopeItems={[
        {
          title: "Short-Term & TAPU Files",
          desc: "Notarized rental lease or title deed verification, closed-neighborhood pre-check, insurance alignment, and e-Ikamet form setup.",
        },
        {
          title: "60-Day Permit Renewals",
          desc: "Renewal window planning within the last 60 days, updated address registration checks, and complete document sequencing.",
        },
        {
          title: "Student & Family Permits",
          desc: "University enrollment documents, sponsor income/SGK checks, apostille and certified translation checklists.",
        },
        {
          title: "Appointment Readiness",
          desc: "Final folder audit, official state fee payment guidance, and step-by-step appointment day preparation.",
        },
      ]}
      extraSectionTitle="Key Antalya e-Ikamet Facts & Closed Districts (2026)"
      extraSectionSubtitle="Essential address and timing rules every applicant should verify before signing a lease or submitting e-Ikamet in Antalya:"
      extraBlocks={[
        {
          heading: "Closed Districts",
          items: [
            "Konyaalti: Liman, Hurma, Sarisu",
            "Alanya: Mahmutlar, Kestel, Avsallar, Kargicak",
            "Muratpasa: Topcular / Dosemealti: AOSB 2-3",
            "Verify via e-Ikamet & YIMER 157 before leasing",
          ],
        },
        {
          heading: "Timing & Passport",
          items: [
            "Passport valid +60 days beyond permit end",
            "Apply before visa / visa-free stay expires",
            "Renewals open 60 days before card expiry",
          ],
        },
        {
          heading: "Core First-Time File",
          items: [
            "Notarized lease + landlord ID/TAPU copy",
            "Turkish foreign health insurance policy",
            "4 biometric photos, income proof, fee receipts",
          ],
        },
        {
          heading: "Renewal Essentials",
          items: [
            "Official address record (Yerleşim Yeri Belgesi)",
            "Gap-free renewed health insurance policy",
            "Current card copy & signed e-Ikamet extension",
          ],
        },
      ]}
      processTitle="How our 4-step file preparation works"
      processSteps={[
        {
          title: "Initial Case Review",
          desc: "We review your passport validity, entry date, address eligibility, and permit category.",
        },
        {
          title: "Structured Document List",
          desc: "You receive a clear, structured checklist tailored to your exact application type.",
        },
        {
          title: "File Assembly & Audit",
          desc: "Every form, insurance date, and supporting paper is cross-checked for consistency.",
        },
        {
          title: "Appointment Guidance",
          desc: "We guide you on official state fee payments and appointment submission readiness.",
        },
      ]}
      faqs={faqs}
      legalNote="NOVA Global provides residence permit file preparation and process guidance only. All evaluations and approvals rest solely with the Presidency of Migration Management (Göç İdaresi Başkanlığı); no approval guarantee or legal representation under Law No. 1136 is provided."
      relatedLinks={[
        { label: "ВНЖ в Анталии (Русский)", href: "/ru/vnzh-v-antalii" },
        { label: "Antalya İkamet İzni (Türkçe)", href: "/antalya-ikamet-izni-danismanligi" },
        { label: "Antalya Closed Districts Guide (TR)", href: "/antalya-kapali-mahalleler-ikamet-izni" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
