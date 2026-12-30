import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/en/antalya-residence-permit";

export const metadata: Metadata = {
  title: "Antalya Residence Permit Advisory (e-Ikamet) | NOVA Global",
  description:
    "Professional Antalya residence permit (e-Ikamet) file preparation, renewal guidance, closed-neighborhood checks, and appointment readiness under Law 6458.",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      tr: "https://www.novaorganizasyon7.com.tr/antalya-ikamet-izni-danismanligi",
      en: PAGE_URL,
      ru: "https://www.novaorganizasyon7.com.tr/ru/vnzh-v-antalii",
    },
  },
  openGraph: {
    title: "Antalya Residence Permit Advisory (e-Ikamet) | NOVA Global",
    description:
      "Structured e-Ikamet document checklist review, extension guidance, and appointment preparation in Antalya, Turkey.",
    url: PAGE_URL,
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
};

const faqs = [
  {
    q: "Who approves a residence permit (e-Ikamet) in Antalya?",
    a: "Under Turkish Law No. 6458, only the Presidency of Migration Management (Göç İdaresi Başkanlığı) has the legal authority to evaluate and approve residence permits. NOVA Global strictly provides document preparation, checklist verification, and appointment guidance.",
  },
  {
    q: "Can I get a first-time residence permit in closed neighborhoods of Antalya?",
    a: "No. Closed neighborhoods in Antalya (such as Liman, Hurma, Sarisu in Konyaalti or Mahmutlar, Kestel, Avsallar, Kargicak in Alanya) do not accept new residence registrations. Always verify your lease address via e-Ikamet or YIMER 157 before signing a rental contract.",
  },
  {
    q: "When should I apply for an Antalya residence permit extension?",
    a: "Renewal applications should be submitted within the last 60 days prior to your card expiration date, ensuring your address registration (Yerleşim Yeri Belgesi) and health insurance policy are up to date.",
  },
  {
    q: "Do you guarantee residence permit approval?",
    a: "No. No private advisory firm can legally guarantee residence permit approval. Our goal is to help prevent preventable rejections caused by missing documents, form errors, or closed-address issues.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Antalya Residence Permit (e-Ikamet) File Advisory",
      description:
        "Document checklist verification, e-Ikamet form preparation, and renewal file guidance for foreign residents in Antalya.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Konyaaltı", "Muratpaşa", "Kepez", "Alanya", "Kemer", "Turkey"],
      serviceType: "Residence Permit Document Advisory",
      inLanguage: "en",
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
      eyebrow="ANTALYA RESIDENCE PERMIT · LAW 6458"
      h1="Antalya Residence Permit (e-Ikamet) File Advisory"
      lead="Clear, compliant document preparation for short-term, student, family, and renewal residence permits in Antalya. We help you organize every required form and record before your Migration Office appointment."
      whatsappText="Hello, I would like information about Antalya residence permit (e-Ikamet) file preparation."
      scopeTitle="What our e-Ikamet advisory covers"
      scopeSubtitle="Prevent avoidable delays with a complete, cleanly organized application file tailored to your permit category."
      scopeItems={[
        {
          title: "Short-Term & Tourism Files",
          desc: "Notarized rental lease verification, closed-neighborhood pre-check, insurance alignment, and e-Ikamet form setup.",
        },
        {
          title: "Permit Extensions (Renewals)",
          desc: "60-day renewal window planning, updated address registration checks, and complete document sequencing.",
        },
        {
          title: "Student & Family Permits",
          desc: "University enrollment documents, sponsor income/SGK checks, apostille & certified translation checklists.",
        },
        {
          title: "Appointment Readiness",
          desc: "Final folder audit, state fee/tax payment guidance, and step-by-step appointment day preparation.",
        },
      ]}
      processTitle="How our 4-step file preparation works"
      processSteps={[
        {
          title: "Initial Case Review",
          desc: "We review your passport validity, entry date, address status, and permit category.",
        },
        {
          title: "Custom Document Checklist",
          desc: "You receive a clear checklist tailored to your exact application type with zero guesswork.",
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
      legalNote="NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ is not a private employment agency under Turkish Law No. 4904 and does not provide legal representation under Law No. 1136. All residence permit evaluations and approvals rest solely with the Presidency of Migration Management (Göç İdaresi Başkanlığı). Official state fees are paid directly by the applicant to government channels."
      relatedLinks={[
        { label: "ВНЖ в Анталии (Русский)", href: "/ru/vnzh-v-antalii" },
        { label: "Antalya İkamet İzni (Türkçe)", href: "/antalya-ikamet-izni-danismanligi" },
        { label: "Work Permit File Advisory (6735)", href: "/calisma-izni-dosya-danismanligi" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
