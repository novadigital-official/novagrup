import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/en/turkey-student-visa-private-universities";

export const metadata: Metadata = {
  title: "Turkey Student Visa & Private Universities | NOVA Global",
  description:
    "Admission file preparation, Turkey student visa dossier support, and student e-Ikamet residence permit advisory for private universities in Turkey.",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      tr: "https://www.novaorganizasyon7.com.tr/ogrenci-vizesi-danismanligi",
      en: PAGE_URL,
      ru: "https://www.novaorganizasyon7.com.tr/ru/studencheskaya-viza-turtsiya",
      "x-default": "https://www.novaorganizasyon7.com.tr/ogrenci-vizesi-danismanligi",
    },
  },
  openGraph: {
    title: "Turkey Student Visa & Private Universities | NOVA Global",
    description:
      "Structured file preparation for Turkish private university admissions, student visas, and student residence permits (e-Ikamet).",
    url: PAGE_URL,
    siteName: "NOVA Global",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/og-student-visa.jpg",
        width: 1200,
        height: 630,
        alt: "Turkey Student Visa & Private University Advisory | NOVA Global",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Turkey Student Visa & Private Universities | NOVA Global",
    description:
      "Acceptance letters, student visa files, and student e-Ikamet advisory for private universities in Turkey.",
    images: ["/images/og-student-visa.jpg"],
  },
};

const faqs = [
  {
    q: "What does your Turkey student visa advisory cover?",
    a: "We guide international students applying to Turkish private (foundation) universities across acceptance dossier setup, Turkish consulate student visa document checks, and post-arrival student residence permit (e-Ikamet) filing.",
  },
  {
    q: "What happens after receiving the university acceptance letter?",
    a: "Once the official Acceptance Letter and tuition deposit receipt are issued by the private university, the student submits a student visa dossier to the Turkish embassy or consulate in their home country. After arriving and completing final enrollment in Turkey, a student e-Ikamet application is filed.",
  },
  {
    q: "Can students apply for TÖMER Turkish language prep programs?",
    a: "Yes. University-affiliated TÖMER Turkish prep and English foundation program documents are structured according to the official enrollment calendar.",
  },
  {
    q: "How are tuition and government fees paid?",
    a: "All tuition fees are paid directly to the private university's official bank account, and all visa/residence card fees are paid directly to government channels. Admissions belong to the university and visa/permit approvals solely to Turkish authorities.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Turkey Student Visa & Private Universities | NOVA Global",
      inLanguage: "en-US",
      dateModified: "2026-12-31",
    },
    {
      "@type": "Service",
      name: "Turkey Student Visa & Private University File Advisory",
      url: PAGE_URL,
      description:
        "Document preparation for Turkish private university admissions, consulate student visas, and post-arrival student e-Ikamet residence permits.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Istanbul", "Ankara", "Izmir", "Turkey"],
      serviceType: "Student Visa & University File Advisory",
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
        { "@type": "ListItem", position: 2, name: "Turkey Student Visa", item: PAGE_URL },
      ],
    },
  ],
};

export default function EnglishTurkeyStudentVisaPage() {
  return (
    <AdvisoryLandingPage
      lang="en"
      wizardTopic="ogrenci"
      breadcrumbLabel="Turkey Student Visa"
      h1="Turkey Student Visa & Private University File Advisory"
      lead="Structured document guidance for international students enrolling in Turkish private (foundation) universities—covering acceptance letter setup, Turkish consulate student visa files, and post-arrival student e-Ikamet residence permits."
      whatsappText="Hello, I would like information about Turkey student visa and private university admission file advisory."
      scopeTitle="What our student advisory covers"
      scopeSubtitle="Prevent missing-paper delays from private university acceptance through your Turkish student residence card."
      scopeItems={[
        {
          title: "Private University Dossier",
          desc: "Diploma, transcript, translation, and application file setup for associate, bachelor, master, and prep programs in Turkey.",
        },
        {
          title: "Consulate Student Visa",
          desc: "Structured checklist for the Turkish embassy/consulate student visa appointment after receiving your Acceptance Letter.",
        },
        {
          title: "Student e-Ikamet Permit",
          desc: "Post-arrival student certificate, dormitory/notarized lease address, GSS or private health insurance, and e-Ikamet folder.",
        },
        {
          title: "Equivalency & Minors",
          desc: "Guidance on apostille, certified translations, high-school equivalency (Denklik), and parental consent for students under 18.",
        },
      ]}
      extraSectionTitle="Key Turkey Student Visa & Private University Facts (2026)"
      extraSectionSubtitle="Four essential checkpoints from university acceptance to your student residence permit in Turkey:"
      extraBlocks={[
        {
          heading: "Admission File",
          items: [
            "Official private university Acceptance Letter",
            "Passport, diploma & translated transcripts",
            "Language score or prep program selection",
          ],
        },
        {
          heading: "Student Visa",
          items: [
            "Acceptance letter + tuition deposit receipt",
            "Turkish consulate appointment dossier",
            "Financial proof & health insurance coverage",
          ],
        },
        {
          heading: "Arrival & e-Ikamet",
          items: [
            "Active student certificate after final enrollment",
            "Dormitory letter or notarized address record",
            "GSS (within 3 months) or private health policy",
          ],
        },
        {
          heading: "Transparency",
          items: [
            "Tuition paid directly to the university",
            "State fees paid directly to official channels",
            "Apostilled parental consent if under age 18",
          ],
        },
      ]}
      processTitle="How our 4-step student process works"
      processSteps={[
        {
          title: "Program & Eligibility Check",
          desc: "We align your target private university program with diploma and language prep requirements.",
        },
        {
          title: "Acceptance File Prep",
          desc: "Academic documents, translations, and application papers are checked for consistency.",
        },
        {
          title: "Consulate Visa Folder",
          desc: "After acceptance, we organize your Turkish student visa dossier prior to appointment.",
        },
        {
          title: "Student e-Ikamet Setup",
          desc: "Once enrolled in Turkey, your student residence permit and insurance folder are compiled.",
        },
      ]}
      faqs={faqs}
      legalNote="NOVA Global provides file preparation advisory for Turkish private university admissions, student visas, and student residence permits only. Admissions rest with each university, and visa/permit approvals rest solely with Turkish government authorities; no approval guarantee or legal representation under Law No. 1136 is provided."
      relatedLinks={[
        { label: "Türkiye Öğrenci Vizesi (Türkçe)", href: "/ogrenci-vizesi-danismanligi" },
        { label: "Студенческая виза в Турцию (Русский)", href: "/ru/studencheskaya-viza-turtsiya" },
        { label: "Antalya Residence Permit (English)", href: "/en/antalya-residence-permit" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
