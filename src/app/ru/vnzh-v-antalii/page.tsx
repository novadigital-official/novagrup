import type { Metadata } from "next";
import AdvisoryLandingPage from "@/components/AdvisoryLandingPage";

const PAGE_URL = "https://www.novaorganizasyon7.com.tr/ru/vnzh-v-antalii";

export const metadata: Metadata = {
  title: "ВНЖ в Анталии (Икамет) — Подготовка Документов | NOVA Global",
  description:
    "Консультация и подготовка документов на ВНЖ в Анталии (e-İkamet): первичный икамет, продление, проверка открытых районов и сопровождение досье.",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      tr: "https://www.novaorganizasyon7.com.tr/antalya-ikamet-izni-danismanligi",
      en: "https://www.novaorganizasyon7.com.tr/en/antalya-residence-permit",
      ru: PAGE_URL,
    },
  },
  openGraph: {
    title: "ВНЖ в Анталии (Икамет) — Подготовка Документов | NOVA Global",
    description:
      "Проверка списка документов, заполнение анкеты e-İkamet, продление ВНЖ и проверка открытых районов Анталии.",
    url: PAGE_URL,
    type: "website",
    locale: "ru_RU",
    images: [
      {
        url: "/images/nova-office-advisory.jpg",
        width: 1200,
        height: 675,
        alt: "ВНЖ в Анталии — Консультация NOVA Global",
      },
    ],
  },
};

const faqs = [
  {
    q: "Кто принимает решение об одобрении ВНЖ в Анталии?",
    a: "Согласно Закону № 6458, единственным органом, принимающим решение об одобрении или отказе в ВНЖ, является Миграционная служба Турции (Göç İdaresi Başkanlığı). NOVA Global оказывает исключительно консультационную помощь по подготовке и проверке пакета документов.",
  },
  {
    q: "Можно ли оформить первичный ВНЖ в закрытых районах Анталии?",
    a: "Нет. В закрытых для первичной регистрации районах Анталии (например, Лиман, Хурма, Сарысу в Коньяалты или Махмутлар, Кестель, Авсаллар, Каргыджак в Алании) первичные заявки не принимаются. Перед подписанием договора аренды обязательно проверяйте адрес через e-İkamet и YİMER 157.",
  },
  {
    q: "За сколько дней нужно подавать на продление икамета?",
    a: "Заявку на продление ВНЖ рекомендуется подавать за 60 дней до окончания срока действия текущей карты, заранее обновив медицинскую страховку и справку о регистрации адреса.",
  },
  {
    q: "Предоставляется ли гарантия одобрения ВНЖ?",
    a: "Нет. По закону ни одна частная компания не может гарантировать одобрение ВНЖ. Наша задача — помочь собрать аккуратное и полное досье без технических ошибок и пропущенных справок.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Консультация по подготовке документов на ВНЖ в Анталии",
      description:
        "Подготовка и проверка пакета документов для первичного получения и продления ВНЖ (e-İkamet) в Анталии.",
      provider: { "@id": "https://www.novaorganizasyon7.com.tr/#organization" },
      areaServed: ["Antalya", "Konyaaltı", "Muratpaşa", "Kepez", "Alanya", "Kemer", "Turkey"],
      serviceType: "Консультация по документам на ВНЖ",
      inLanguage: "ru",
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
        { "@type": "ListItem", position: 1, name: "Главная", item: "https://www.novaorganizasyon7.com.tr" },
        { "@type": "ListItem", position: 2, name: "ВНЖ в Анталии", item: PAGE_URL },
      ],
    },
  ],
};

export default function RussianAntalyaVnzhPage() {
  return (
    <AdvisoryLandingPage
      lang="ru"
      wizardTopic="ikamet"
      breadcrumbLabel="ВНЖ в Анталии (Икамет)"
      eyebrow="ВНЖ В АНТАЛИИ · ЗАКОН № 6458"
      h1="Подготовка документов на ВНЖ в Анталии (e-İkamet)"
      lead="Помогаем правильно собрать досье для краткосрочного, студенческого, семейного ВНЖ и продления икамета в Анталии. Проверяем адрес, анкету, страховку и все справки до визита в Миграционную службу."
      whatsappText="Здравствуйте, хочу получить консультацию по подготовке документов на ВНЖ в Анталии."
      scopeTitle="Чем мы помогаем при оформлении икамета"
      scopeSubtitle="Чёткая проверка каждого документа по актуальным требованиям Анталии без лишней путаницы."
      scopeItems={[
        {
          title: "Первичный ВНЖ (Аренда / ТАПУ)",
          desc: "Проверка открытости района, нотариального договора аренды или ТАПУ, страховки и корректное заполнение анкеты e-İkamet.",
        },
        {
          title: "Продление ВНЖ в Анталии",
          desc: "Подготовка документов за 60 дней до окончания карты, проверка регистрации адреса и обновлённых справок.",
        },
        {
          title: "Студенческий и семейный ВНЖ",
          desc: "Сбор справок из вуза или документов спонсора, проверка апостилей и нотариальных переводов.",
        },
        {
          title: "Подготовка к рандеву",
          desc: "Финальная сверка папки, инструкция по оплате госпошлины в налоговой/банке и порядок подачи.",
        },
      ]}
      processTitle="Как проходит подготовка досье"
      processSteps={[
        {
          title: "Первичная оценка",
          desc: "Проверяем срок действия паспорта, дату въезда, тип ВНЖ и статус выбранного района.",
        },
        {
          title: "Индивидуальный чек-лист",
          desc: "Составляем точный список справок именно под вашу ситуацию без лишних расходов.",
        },
        {
          title: "Проверка и сборка папки",
          desc: "Сверяем даты страховки, анкету e-İkamet и все переводы на соответствие требованиям.",
        },
        {
          title: "Готовность к подаче",
          desc: "Объясняем порядок оплаты официальных пошлин и сопровождаем до передачи папки.",
        },
      ]}
      faqs={faqs}
      legalNote="NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ не является частным агентством занятости (Закон № 4904) и не оказывает адвокатских услуг (Закон № 1136). Решение о выдаче или продлении ВНЖ принимает исключительно Миграционная служба Турции (Göç İdaresi Başkanlığı). Государственные пошлины заявитель оплачивает напрямую в официальные кассы и банки."
      relatedLinks={[
        { label: "Antalya Residence Permit (English)", href: "/en/antalya-residence-permit" },
        { label: "Antalya İkamet İzni (Türkçe)", href: "/antalya-ikamet-izni-danismanligi" },
        { label: "Antalya Kapalı Mahalleler", href: "/antalya-kapali-mahalleler-ikamet-izni" },
      ]}
      jsonLd={jsonLd}
    />
  );
}
