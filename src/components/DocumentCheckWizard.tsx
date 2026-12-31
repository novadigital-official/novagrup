"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Phone, FileCheck2 } from "lucide-react";

export type WizardLang = "tr" | "en" | "ru";
export type WizardTopic = "ikamet" | "calisma" | "ogrenci";

interface DocumentCheckWizardProps {
  lang?: WizardLang;
  defaultTopic?: WizardTopic;
  defaultStage?: StageKey;
  lockTopic?: boolean;
}

export type StageKey = "first" | "renewal";

const UI_COPY = {
  tr: {
    title: "Başvuru Evrak Listesi",
    subtitle:
      "Başvuru aşamanızı seçerek güncel temel belgeleri görüntüleyebilir, WhatsApp üzerinden ön değerlendirme isteyebilirsiniz.",
    step1: "Başvuru Türü",
    step2: "Başvuru Aşaması",
    step3: "Başvuru Profili",
    noteLabel: "Önemli Not",
    waCta: "WhatsApp'tan Ön Değerlendirme Al",
    callCta: "+90 507 087 17 89",
    disclaimer:
      "Genel bilgilendirme amaçlıdır; nihai evrak talebi ve karar yetkisi ilgili resmi kurumlara aittir.",
    stages: [
      { id: "first" as StageKey, label: "İlk Başvuru" },
      { id: "renewal" as StageKey, label: "Süre Uzatma" },
    ],
    topics: {
      ikamet: {
        label: "Antalya İkamet İzni",
        profiles: [
          {
            id: "short",
            label: "Kısa Dönem (Kira / Turizm)",
            note: "Antalya'da ikamete kapalı mahallelerde (ör. Liman, Hurma, Sarısu, Mahmutlar vb.) yeni başvuru kabul edilmez; kira kontratı öncesi e-İkamet ve YİMER 157'den adres teyidi yapılmalıdır.",
            docsFirst: [
              "Talep edilen ikamet süresinden en az 60 gün fazla geçerliliği olan pasaport",
              "4 adet güncel biyometrik fotoğraf (son 6 ay, beyaz fon)",
              "Noter onaylı kira sözleşmesi ve ev sahibinin kimlik/tapu fotokopisi",
              "Başvuru süresini kapsayan geçerli yabancı sağlık sigortası poliçesi",
              "e-İkamet başvuru formu çıktısı ve harç/kart bedeli ödeme makbuzu",
              "Düzenli gelir veya finansal yeterlilik beyanı / banka dökümü",
            ],
            docsRenewal: [
              "Mevcut ikamet izni kartı fotokopisi (bitişten 60 gün önce başvuru)",
              "Geçerli pasaport ve güncel 4 adet biyometrik fotoğraf",
              "Güncel adres kayıt belgesi (Nüfus Müdürlüğü / e-Devlet yerleşim yeri)",
              "Uzatma süresini kapsayan yenilenmiş yabancı sağlık sigortası",
              "e-İkamet uzatma formu ve vergi dairesi/banka harç makbuzları",
              "Güncel gelir veya finansal yeterlilik belgeleri",
            ],
          },
          {
            id: "student_rp",
            label: "Öğrenci İkamet İzni",
            note: "Türkiye'deki özel veya devlet üniversiteleri ile akredite TÖMER/dil okullarına aktif kaydı bulunan yabancı öğrenciler için eğitim süresiyle uyumlu dosya hazırlanır.",
            docsFirst: [
              "Üniversite veya yetkili kurumdan alınmış güncel öğrenci belgesi",
              "Geçerli pasaport ve 4 adet biyometrik fotoğraf",
              "Yurt yazısı veya noter onaylı kira sözleşmesi / taahhütname",
              "Genel Sağlık Sigortası (GSS) veya özel yabancı sağlık sigortası",
              "e-İkamet başvuru formu ve kart bedeli ödeme dekontu",
              "18 yaş altı başvurular için apostilli muvafakatname ve doğum belgesi",
            ],
            docsRenewal: [
              "Aktif öğrenciliğin devam ettiğini gösteren güncel öğrenci belgesi",
              "Mevcut öğrenci ikamet kartı ve geçerli pasaport fotokopisi",
              "Güncel yerleşim yeri (adres kayıt) veya yurt belgesi",
              "Geçerli GSS veya özel sağlık sigortası poliçesi",
              "e-İkamet uzatma formu ve kart bedeli makbuzu",
              "Güncel biyometrik fotoğraf (4 adet)",
            ],
          },
          {
            id: "family_title",
            label: "Aile veya Taşınmaz (Tapu)",
            note: "Tapu üzerinden kısa dönem başvurularında taşınmazın değerleme ve ikamete açık mahalle uygunluğu başvuru öncesi kontrol edilmelidir.",
            docsFirst: [
              "Tapu senedi, güncel tapu kayıt örneği ve DASK poliçesi (veya aile cüzdanı)",
              "Pasaport, 4 adet biyometrik fotoğraf ve yabancı sağlık sigortası",
              "Aile ikametinde destekleyiciye ait gelir, SGK ve adli sicil belgeleri",
              "Taşınmaz başvurularında belediye numarataj ve değerleme raporu",
              "e-İkamet başvuru formu ve resmi harç/kart ödeme makbuzu",
              "Yurt dışından alınan medeni hal belgeleri için apostil ve yeminli tercüme",
            ],
            docsRenewal: [
              "Mevcut ikamet kartı, geçerli pasaport ve 4 biyometrik fotoğraf",
              "Güncel tapu devamlılık belgesi / nüfus kayıt örneği",
              "Güncel yerleşim yeri belgesi ve yenilenmiş sağlık sigortası",
              "Destekleyici gelir/SGK belgeleri (aile ikameti uzatmalarında)",
              "e-İkamet uzatma formu ve resmi ödeme makbuzları",
              "Gerekli ek beyan ve adres teyit evrakları",
            ],
          },
        ],
      },
      calisma: {
        label: "Çalışma İzni (6735)",
        profiles: [
          {
            id: "employer",
            label: "İşletme / Mevcut Çalışan",
            note: "6735 kriterlerine göre her yabancı için en az 5 Türk çalışan ve en az 500.000 TL ödenmiş sermaye (veya 8M TL net satış / 150 bin USD ihracat) şartı ön kontrolden geçirilmelidir.",
            docsFirst: [
              "İşveren ve çalışanın imzaladığı belirli/belirsiz süreli iş sözleşmesi",
              "Şirket Ticaret Sicil Gazetesi, vergi levhası ve güncel faaliyet belgesi",
              "SMMM onaylı güncel bilanço/gelir tablosu ve SGK hizmet listesi (5 Türk kontrolü)",
              "Yabancı çalışanın pasaportu, biyometrik fotoğrafı ve Türkçe tercüme diploması",
              "Yurt içi başvurular için en az 6 ay süreli geçerli ikamet izni (veya konsolosluk referans no)",
              "e-İzin sistemi işveren e-imza ve yetkili kullanıcı tanımlaması",
            ],
            docsRenewal: [
              "Mevcut çalışma izni bitişinden 60 gün önce uzatma dosya hazırlığı",
              "SGK prim borcu ve çalışan bildirim durumunun güncel kontrolü",
              "Güncel faaliyet belgesi, vergi levhası ve SMMM mali tabloları",
              "Yabancı çalışanın güncel pasaportu ve biyometrik fotoğrafı",
              "Güncel iş sözleşmesi ve görev/ücret beyanı",
              "e-İzin uzatma başvurusu ve bakanlık harç ödeme takibi",
            ],
          },
          {
            id: "partner",
            label: "Yabancı Şirket Ortağı",
            note: "Yabancı şirket ortağının en az %20 hisse ve en az 500.000 TL sermaye payına sahip olması gerekir; yeni kurulan şirketlerde 5 Türk şartı ilk 6 ay aranmaz, 7. aydan itibaren başlar.",
            docsFirst: [
              "Ortaklık ve sermaye payını gösteren Ticaret Sicil Gazetesi",
              "Ödenmiş sermayeyi doğrulayan SMMM tespit raporu veya bilanço",
              "Şirket vergi levhası, imza sirküleri ve oda faaliyet belgesi",
              "Yabancı ortağın pasaportu, biyometrik fotoğrafı ve ikamet/referans numarası",
              "e-İzin sistemi kurumsal e-imza yetkilendirmesi",
              "Sektörel ön izin gerekiyorsa ilgili bakanlık/kurum yazısı",
            ],
            docsRenewal: [
              "7. aydan itibaren 5 Türk çalışan ve SGK prim düzeni kontrolü",
              "Güncel yılsonu bilanço, gelir tablosu ve faaliyet belgesi",
              "Şirket vergi ve SGK borcu durum kontrolü",
              "Pasaport ve biyometrik fotoğraf güncellemesi",
              "e-İzin uzatma dosya hazırlığı ve harç ödeme takibi",
              "Ortaklık yapısında değişiklik varsa güncel TTSG belgesi",
            ],
          },
        ],
      },
      ogrenci: {
        label: "Türkiye Öğrenci Vizesi",
        profiles: [
          {
            id: "university",
            label: "Özel Üniversite (Lisans / YL)",
            note: "Türkiye'deki özel (vakıf) üniversitelerden alınan şartlı veya kesin kabul mektubu sonrasında ilgili ülkedeki T.C. dış temsilciliğinden eğitim vizesi başvurusu yapılır; giriş sonrası öğrenci ikamet iznine (e-İkamet) geçilir.",
            docsFirst: [
              "Türkiye'deki özel üniversiteden alınmış resmi kabul mektubu (Acceptance Letter)",
              "Geçerli pasaport ve biyometrik fotoğraf",
              "Lise/lisans diploması, transkript ve yeminli tercümeleri (apostil/denklik)",
              "Öğrenim ücreti ön ödeme/depozito dekontu veya burs belgesi",
              "Eğitim ve yaşam giderlerini gösteren finansal yeterlilik / sponsor belgeleri",
              "Türkiye'de geçerli sağlık sigortası ve yurt/konaklama ön belgesi",
            ],
            docsRenewal: [
              "Özel üniversiteden alınmış aktif öğrenci belgesi ve güncel transkript",
              "Mevcut öğrenci ikamet kartı (bitişten 60 gün önce başvuru) ve pasaport",
              "Güncel yurt yazısı veya noter onaylı adres/yerleşim yeri belgesi",
              "Genel Sağlık Sigortası (GSS) veya yenilenmiş özel sağlık sigortası",
              "e-İkamet uzatma başvuru formu ve kart bedeli dekontu",
              "4 adet güncel biyometrik fotoğraf",
            ],
          },
          {
            id: "language",
            label: "TÖMER / Türkçe Hazırlık",
            note: "Üniversiteye bağlı Türkçe hazırlık (TÖMER) veya akredite dil programlarında kayıt ve vize/ikamet süresi program takvimine göre planlanır.",
            docsFirst: [
              "Akredite TÖMER veya üniversite hazırlık programı resmi kayıt/kabul yazısı",
              "Geçerli pasaport ve güncel biyometrik fotoğraflar",
              "Program ücret ödeme makbuzu ve eğitim takvimi belgesi",
              "Eğitim süresi boyunca geçerli finansal destek / banka dökümleri",
              "Sağlık sigortası ve konaklama / yurt belgesi",
              "18 yaş altı öğrenciler için apostilli aile muvafakatnamesi ve doğum belgesi",
            ],
            docsRenewal: [
              "TÖMER devamlılık ve yeni kur/seviye kayıt belgesi",
              "Üniversite lisans/YL geçişi varsa yeni kabul ve öğrenci belgesi",
              "Güncel yerleşim yeri kaydı veya yurt yazısı",
              "Geçerli sağlık sigortası poliçesi ve pasaport",
              "e-İkamet uzatma formu ve kart bedeli ödeme dekontu",
              "4 adet güncel biyometrik fotoğraf",
            ],
          },
        ],
      },
    },
  },
  en: {
    title: "Application Document Checklist",
    subtitle:
      "Select your application stage to view the core required documents and request an initial file review on WhatsApp.",
    step1: "Application Type",
    step2: "Stage",
    step3: "Applicant Profile",
    noteLabel: "Important Note",
    waCta: "Request Initial File Check on WhatsApp",
    callCta: "+90 507 087 17 89",
    disclaimer:
      "For general information only; final document requests and approval decisions rest solely with official authorities.",
    stages: [
      { id: "first" as StageKey, label: "First Application" },
      { id: "renewal" as StageKey, label: "Renewal / Extension" },
    ],
    topics: {
      ikamet: {
        label: "Antalya Residence Permit",
        profiles: [
          {
            id: "short",
            label: "Short-Term (Rental / Tourism)",
            note: "New applications are not accepted in closed neighborhoods of Antalya (e.g., Liman, Hurma, Sarisu, Mahmutlar). Always verify address eligibility on e-Ikamet / YIMER 157 before signing a lease.",
            docsFirst: [
              "Passport valid at least 60 days beyond the requested permit period",
              "4 recent biometric photos (white background, last 6 months)",
              "Notarized rental lease contract + landlord ID/title deed copy",
              "Valid Turkish foreign health insurance covering the full permit period",
              "Signed e-Ikamet application form and state fee payment receipts",
              "Proof of regular income or sufficient bank funds",
            ],
            docsRenewal: [
              "Current residence card copy (apply within the last 60 days before expiry)",
              "Valid passport and 4 recent biometric photos",
              "Updated official address registration certificate (Yerleşim Yeri Belgesi)",
              "Renewed foreign health insurance policy covering the extension period",
              "e-Ikamet extension form and state tax/card fee receipts",
              "Updated income or bank statement supporting stay",
            ],
          },
          {
            id: "family_title",
            label: "Family or Property (TAPU)",
            note: "For TAPU-based short-term permits, confirm neighborhood eligibility and current property valuation rules before filing.",
            docsFirst: [
              "Title deed (TAPU), current registry extract, and DASK policy (or marriage book)",
              "Passport, 4 biometric photos, and Turkish foreign health insurance",
              "For family permits: sponsor income, SGK record, and criminal record certificate",
              "Municipal numbering certificate (Numarataj) and valuation report for property files",
              "Signed e-Ikamet application form and official state fee receipts",
              "Apostille and certified translation for foreign civil status documents",
            ],
            docsRenewal: [
              "Current residence card, valid passport, and 4 biometric photos",
              "Updated title deed continuation / civil registry record",
              "Updated address registration certificate and renewed health insurance",
              "Sponsor income and SGK records (for family permit renewals)",
              "e-Ikamet extension form and official payment receipts",
              "Supporting address and status confirmation papers",
            ],
          },
          {
            id: "student_rp",
            label: "Student Residence Permit",
            note: "Applies to foreign students actively enrolled in a Turkish private/state university or accredited language program (TÖMER).",
            docsFirst: [
              "Current active student certificate from the Turkish university/institution",
              "Valid passport and 4 biometric photos",
              "Dormitory letter or notarized rental contract / host undertaking",
              "General Health Insurance (GSS) or private foreign health insurance",
              "Signed e-Ikamet application form and card fee receipt",
              "Apostilled parental consent & birth certificate if under 18",
            ],
            docsRenewal: [
              "Updated active student enrollment certificate",
              "Current student residence card and valid passport",
              "Updated address registration or dormitory confirmation",
              "Valid GSS or private health insurance policy",
              "e-Ikamet extension form and card fee receipt",
              "4 recent biometric photos",
            ],
          },
        ],
      },
      calisma: {
        label: "Work Permit (Law 6735)",
        profiles: [
          {
            id: "employer",
            label: "Employer / Existing Staff",
            note: "Under Law 6735, employers generally must employ at least 5 Turkish citizens per foreign worker and meet financial criteria (500,000 TL paid-in capital, 8M TL net sales, or 150k USD exports).",
            docsFirst: [
              "Signed employment contract between employer and foreign employee",
              "Trade Registry Gazette, tax plate, and current Chamber activity certificate",
              "CPA-certified balance sheet & SGK payroll list (5 Turkish staff check)",
              "Employee passport, biometric photo, and translated diploma",
              "Valid residence permit (min. 6 months) for domestic filing, or consulate reference",
              "Employer e-Signature setup on the official e-Permit portal",
            ],
            docsRenewal: [
              "Renewal preparation starting 60 days before permit expiration",
              "SGK social security payment & employee quota verification",
              "Updated activity certificate, tax plate, and CPA financial statements",
              "Valid passport and biometric photo",
              "Updated employment contract & salary compliance check",
              "e-Permit renewal submission and official fee payment tracking",
            ],
          },
          {
            id: "partner",
            label: "Foreign Company Partner",
            note: "Partners holding at least 20% equity and 500,000 TL capital are exempt from the 5-Turkish-staff rule during the first 6 months (applies from month 7).",
            docsFirst: [
              "Trade Registry Gazette showing ownership share and capital",
              "CPA paid-in capital confirmation report or balance sheet",
              "Company tax plate, signature circular, and Chamber activity certificate",
              "Foreign partner passport, biometric photo, and residence permit/reference no.",
              "Corporate e-Signature authorization on the e-Permit system",
              "Sectoral pre-authorization letter if required by the ministry",
            ],
            docsRenewal: [
              "5-Turkish-employee quota & SGK status check from month 7 onwards",
              "Updated year-end balance sheet, income statement, and activity certificate",
              "Tax and SGK compliance verification",
              "Updated passport and biometric photo",
              "e-Permit renewal file prep and fee tracking",
              "Updated Trade Registry Gazette if shareholding changed",
            ],
          },
        ],
      },
      ogrenci: {
        label: "Turkey Student Visa",
        profiles: [
          {
            id: "university",
            label: "Private University (BA / MA)",
            note: "After receiving an official acceptance letter from a Turkish private (foundation) university, apply for a student visa at the Turkish consulate abroad, then transition to a student e-Ikamet card after arrival.",
            docsFirst: [
              "Official Acceptance Letter from the Turkish private university",
              "Valid passport and biometric photos",
              "Diploma, transcripts, and certified translations (apostille / equivalency check)",
              "Tuition deposit receipt or official scholarship confirmation",
              "Financial proof / sponsor bank statements covering study and living costs",
              "Health insurance valid in Turkey and dormitory/accommodation confirmation",
            ],
            docsRenewal: [
              "Updated active student certificate and transcript from the university",
              "Current student residence card (apply 60 days prior) and valid passport",
              "Updated dormitory letter or notarized address registration",
              "Valid GSS or renewed private health insurance policy",
              "e-Ikamet extension form and card fee receipt",
              "4 recent biometric photos",
            ],
          },
          {
            id: "language",
            label: "TÖMER / Turkish Prep",
            note: "For university-affiliated Turkish prep (TÖMER) or accredited language courses, visa and residence dates align strictly with enrollment schedules.",
            docsFirst: [
              "Official TÖMER or university prep enrollment / acceptance letter",
              "Valid passport and recent biometric photos",
              "Program tuition payment receipt and academic calendar",
              "Financial support / bank statements covering program duration",
              "Health insurance and dormitory / housing confirmation",
              "Apostilled parental consent and birth certificate if under 18",
            ],
            docsRenewal: [
              "TÖMER attendance confirmation and next-level enrollment letter",
              "New university acceptance certificate if transitioning to BA/MA",
              "Updated official address registration or dormitory letter",
              "Valid health insurance policy and passport",
              "e-Ikamet extension form and card fee payment receipt",
              "4 recent biometric photos",
            ],
          },
        ],
      },
    },
  },
  ru: {
    title: "Список документов для подачи",
    subtitle:
      "Выберите этап подачи, чтобы увидеть базовый пакет документов и запросить предварительную проверку в WhatsApp.",
    step1: "Тип подачи",
    step2: "Этап",
    step3: "Профиль заявителя",
    noteLabel: "Важно",
    waCta: "Запросить проверку в WhatsApp",
    callCta: "+90 507 087 17 89",
    disclaimer:
      "Информация носит справочный характер; окончательное решение принимают исключительно официальные государственные органы.",
    stages: [
      { id: "first" as StageKey, label: "Первичная подача" },
      { id: "renewal" as StageKey, label: "Продление" },
    ],
    topics: {
      ikamet: {
        label: "ВНЖ в Анталии (Икамет)",
        profiles: [
          {
            id: "short",
            label: "Краткосрочный (Аренда / Туризм)",
            note: "В закрытых районах Анталии (например, Лиман, Хурма, Сарысу, Махмутлар) первичные заявки на ВНЖ не принимаются. Обязательно проверяйте адрес через e-İkamet и YİMER 157 до подписания договора аренды.",
            docsFirst: [
              "Загранпаспорт (срок действия минимум на 60 дней дольше запрашиваемого ВНЖ)",
              "4 актуальные биометрические фотографии (белый фон, не старше 6 месяцев)",
              "Нотариальный договор аренды + копия ТАПУ и удостоверения собственника",
              "Действующая турецкая медицинская страховка на весь срок ВНЖ",
              "Анкета e-İkamet и квитанции об оплате госпошлины и карты",
              "Подтверждение финансовой состоятельности / выписка из банка",
            ],
            docsRenewal: [
              "Копия действующей карты ВНЖ (подача за 60 дней до окончания срока)",
              "Действующий паспорт и 4 новые биометрические фотографии",
              "Актуальная справка о регистрации адреса (Yerleşim Yeri Belgesi)",
              "Продлённая медицинская страховка на новый период",
              "Анкета e-İkamet на продление и квитанции об оплате пошлин",
              "Подтверждение дохода или банковская выписка",
            ],
          },
          {
            id: "family_title",
            label: "По ТАПУ (Недвижимость) / Семейный",
            note: "Для ВНЖ по недвижимости необходимо заранее проверить открытость района и актуальные требования к оценочной стоимости.",
            docsFirst: [
              "ТАПУ (свидетельство о собственности), выписка и полис DASK",
              "Загранпаспорт, 4 биометрические фото и медстраховка",
              "Для семейного ВНЖ: справка о доходах, SGK и несудимости спонсора",
              "Справка о нумерации адреса (Numarataj) и отчёт об оценке (при необходимости)",
              "Анкета e-İkamet и квитанции об оплате госпошлин",
              "Апостиль и нотариальный перевод свидетельств о браке/рождении",
            ],
            docsRenewal: [
              "Действующая карта ВНЖ, загранпаспорт и 4 фото",
              "Актуальная выписка из реестра недвижимости / регистрации адреса",
              "Обновлённый полис медицинской страховки",
              "Документы о доходах/SGK (для семейного ВНЖ)",
              "Анкета на продление e-İkamet и квитанции об оплате",
              "Проверка актуальности всех справок перед рандеву",
            ],
          },
          {
            id: "student_rp",
            label: "Студенческий ВНЖ",
            note: "Оформляется при наличии официального зачисления в частный или государственный вуз Турции либо лицензированные курсы TÖMER.",
            docsFirst: [
              "Актуальная справка студента (Öğrenci Belgesi) из вуза/школы",
              "Загранпаспорт и 4 биометрические фотографии",
              "Справка из общежития или нотариальный договор аренды",
              "Государственная (GSS) или частная медицинская страховка",
              "Анкета e-İkamet и квитанция за карту ВНЖ",
              "Апостилированное согласие родителей (если заявителю нет 18 лет)",
            ],
            docsRenewal: [
              "Обновлённая справка о продолжении обучения",
              "Действующая карта ВНЖ и загранпаспорт",
              "Подтверждение адреса проживания или общежития",
              "Действующая медицинская страховка (GSS или частная)",
              "Анкета e-İkamet на продление и квитанция за карту",
              "4 свежие биометрические фотографии",
            ],
          },
        ],
      },
      calisma: {
        label: "Разрешение на работу (6735)",
        profiles: [
          {
            id: "employer",
            label: "Работодатель / Сотрудник",
            note: "По Закону № 6735 стандартный критерий: минимум 5 граждан Турции на 1 иностранного сотрудника и оплаченный уставный капитал от 500 000 TL (или оборот 8 млн TL / экспорт 150 тыс. $).",
            docsFirst: [
              "Подписанный трудовой договор с компанией-работодателем",
              "Торговый реестр (TTSG), налоговая табличка и справка о деятельности",
              "Баланс, заверенный бухгалтером (SMMM), и список сотрудников SGK",
              "Паспорт, биометрическое фото и переведённый диплом сотрудника",
              "Действующий ВНЖ от 6 месяцев (подача внутри Турции) или референс-номер",
              "Электронная подпись (e-İmza) работодателя в системе e-İzin",
            ],
            docsRenewal: [
              "Подготовка пакета на продление за 60 дней до окончания срока",
              "Проверка отсутствия задолженностей по SGK и соблюдения квоты",
              "Актуальные финансовые отчёты и справка о деятельности компании",
              "Действующий паспорт и фото сотрудника",
              "Обновлённый трудовой договор",
              "Подача продления через e-İzin и контроль оплаты пошлины",
            ],
          },
          {
            id: "partner",
            label: "Партнёр компании",
            note: "При доле от 20% и капитале 500 000 TL правило 5 граждан Турции не применяется первые 6 месяцев (действует с 7-го месяца).",
            docsFirst: [
              "Торговый реестр (TTSG) с указанием доли и капитала",
              "Отчёт бухгалтера (SMMM) об оплате уставного капитала",
              "Налоговая табличка, циркуляр подписей и справка из палаты",
              "Паспорт, фото и ВНЖ/референс-номер партнёра",
              "Корпоративная e-İmza для портала e-İzin",
              "Отраслевое предварительное разрешение (при необходимости)",
            ],
            docsRenewal: [
              "Проверка квоты 5 граждан Турции и SGK с 7-го месяца",
              "Актуальный баланс, отчёт о прибылях и справка о деятельности",
              "Проверка отсутствия долгов по налогам и SGK",
              "Обновлённые паспорт и биометрические фото",
              "Подача продления через e-İzin и оплата пошлины",
              "Обновлённый TTSG при изменении состава учредителей",
            ],
          },
        ],
      },
      ogrenci: {
        label: "Студенческая виза в Турцию",
        profiles: [
          {
            id: "university",
            label: "Частный вуз Турции (Бакалавр / Магистратура)",
            note: "После получения письма о зачислении в частный университет Турции оформляется учебная виза в консульстве Турции, а после приезда — студенческий ВНЖ (e-İkamet).",
            docsFirst: [
              "Официальное письмо о зачислении (Acceptance Letter) из частного вуза Турции",
              "Загранпаспорт и биометрические фотографии",
              "Аттестат/диплом, выписка оценок и заверенные переводы (апостиль/эквивалентность)",
              "Квитанция об оплате депозита обучения или письмо о стипендии",
              "Подтверждение финансовой состоятельности / выписки спонсора",
              "Медицинская страховка и подтверждение общежития/жилья в Турции",
            ],
            docsRenewal: [
              "Актуальная справка студента и транскрипт из вуза",
              "Действующая карта студенческого ВНЖ (подача за 60 дней) и паспорт",
              "Актуальная справка о регистрации адреса или общежитии",
              "Действующая страховка GSS или частный полис",
              "Анкета e-İkamet на продление и квитанция за карту",
              "4 актуальные биометрические фотографии",
            ],
          },
          {
            id: "language",
            label: "TÖMER / Подготовительный курс",
            note: "Для языковых программ TÖMER при университетах сроки визы и ВНЖ привязываются к датам учебного плана.",
            docsFirst: [
              "Официальное письмо о зачислении в аккредитованный центр TÖMER",
              "Загранпаспорт и актуальные биометрические фотографии",
              "Квитанция об оплате курса и учебный график",
              "Выписки о финансовой поддержке на весь период обучения",
              "Медицинская страховка и подтверждение жилья",
              "Апостилированное согласие родителей (если нет 18 лет)",
            ],
            docsRenewal: [
              "Справка о посещаемости TÖMER и записи на следующий уровень",
              "Новое письмо о зачислении при переходе в вуз",
              "Актуальная регистрация адреса или общежитие",
              "Действующий полис медстраховки и паспорт",
              "Анкета e-İkamet на продление и оплата карты",
              "4 свежие биометрические фотографии",
            ],
          },
        ],
      },
    },
  },
};

export default function DocumentCheckWizard({
  lang = "tr",
  defaultTopic = "ikamet",
  defaultStage = "first",
  lockTopic = true,
}: DocumentCheckWizardProps) {
  const copy = UI_COPY[lang];
  const [topic, setTopic] = useState<WizardTopic>(defaultTopic);
  const [stage, setStage] = useState<StageKey>(defaultStage);
  const topicData = copy.topics[topic];
  const [profileId, setProfileId] = useState<string>(topicData.profiles[0].id);

  const activeProfile =
    topicData.profiles.find((p) => p.id === profileId) || topicData.profiles[0];

  const handleTopicChange = (nextTopic: WizardTopic) => {
    setTopic(nextTopic);
    setProfileId(copy.topics[nextTopic].profiles[0].id);
  };

  const docs = stage === "first" ? activeProfile.docsFirst : activeProfile.docsRenewal;
  const stageLabel = copy.stages.find((s) => s.id === stage)?.label || "";

  const waMessage =
    lang === "ru"
      ? `Здравствуйте! Я ознакомился(лась) со списком документов на сайте NOVA Global:\n• Направление: ${topicData.label}\n• Этап: ${stageLabel}\n• Профиль: ${activeProfile.label}\nХочу получить предварительную оценку.`
      : lang === "en"
        ? `Hello, I reviewed the document list on NOVA Global:\n• Topic: ${topicData.label}\n• Stage: ${stageLabel}\n• Profile: ${activeProfile.label}\nI would like an initial assessment.`
        : `Merhaba, NOVA Global sitesindeki evrak listesini inceledim:\n• Konu: ${topicData.label}\n• Aşama: ${stageLabel}\n• Profil: ${activeProfile.label}\nÖn değerlendirme ve bilgi almak istiyorum.`;

  const waHref = `https://wa.me/905070871789?text=${encodeURIComponent(waMessage)}`;

  return (
    <div className="bg-[#F7F3EE] text-[#1A1315] rounded-md border border-[#5B0810]/15 shadow-xl shadow-black/15 overflow-hidden">
      <div className="px-5 sm:px-8 py-5 sm:py-6 bg-[#2B0409] text-white flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em]">
            {topicData.label} — {copy.title}
          </h2>
          <p className="text-xs sm:text-sm text-white/80">{copy.subtitle}</p>
        </div>
        <FileCheck2 size={22} className="text-[#E8C9CE] hidden sm:block shrink-0" />
      </div>

      {/* Horizontal Control Strip */}
      <div className="px-5 sm:px-8 py-4 sm:py-5 bg-[#EFE9E1]/80 border-b border-[#5B0810]/12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        {!lockTopic && (
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5B0810]">
              {copy.step1}
            </p>
            <div className="flex flex-wrap gap-2">
              {(["ikamet", "calisma", "ogrenci"] as WizardTopic[]).map((k) => {
                const active = topic === k;
                return (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleTopicChange(k)}
                    className={`min-h-[40px] px-3.5 py-2 rounded-sm text-xs sm:text-sm font-semibold border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B0810]/50 ${
                      active
                        ? "bg-[#3B060D] text-white border-[#3B060D]"
                        : "bg-white text-[#1A1315] border-[#5B0810]/15 hover:border-[#5B0810]/40"
                    }`}
                  >
                    {copy.topics[k].label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5B0810]">
            {copy.step2}
          </p>
          <div className="inline-flex flex-wrap gap-2">
            {copy.stages.map((st) => {
              const active = stage === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setStage(st.id)}
                  className={`min-h-[40px] px-4 py-2 rounded-sm text-xs sm:text-sm font-semibold border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B0810]/50 ${
                    active
                      ? "bg-[#5B0810] text-white border-[#5B0810]"
                      : "bg-white text-[#1A1315] border-[#5B0810]/15 hover:border-[#5B0810]/40"
                  }`}
                >
                  {st.label}
                </button>
              );
            })}
          </div>
        </div>

        {topicData.profiles.length > 1 && (
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5B0810]">
              {copy.step3}
            </p>
            <div className="flex flex-wrap gap-2">
              {topicData.profiles.map((prof) => {
                const active = activeProfile.id === prof.id;
                return (
                  <button
                    key={prof.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setProfileId(prof.id)}
                    className={`min-h-[40px] px-3.5 py-2 rounded-sm text-xs sm:text-sm font-semibold border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B0810]/50 ${
                      active
                        ? "bg-[#2B0409] text-white border-[#2B0409]"
                        : "bg-white text-neutral-700 border-[#5B0810]/15 hover:border-[#5B0810]/40"
                    }`}
                  >
                    {prof.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Full-Width Balanced Checklist + Direct Contact */}
      <div className="p-5 sm:p-8 bg-white space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#5B0810]/12">
          <h3 className="text-base font-semibold text-[#1A1315]">
            {activeProfile.label} — {stageLabel}
          </h3>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
          {docs.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-700 leading-relaxed">
              <CheckCircle2 size={16} className="text-[#5B0810] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="bg-[#F7F3EE] border-l-2 border-[#5B0810] px-4 py-3 text-xs sm:text-[13px] text-neutral-700 leading-relaxed">
          <strong className="text-[#5B0810]">{copy.noteLabel}: </strong>
          {activeProfile.note}
        </div>

        <div className="space-y-3 pt-2 border-t border-[#5B0810]/12">
          <div className="flex flex-col md:flex-row gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen md:flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-[#3B060D] hover:bg-[#5B0810] text-white font-semibold text-sm transition-colors text-center"
            >
              <MessageCircle size={16} className="shrink-0" />
              <span>{copy.waCta}</span>
            </a>
            <a
              href="tel:+905070871789"
              className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-[#F7F3EE] hover:bg-[#EFE9E1] text-[#1A1315] border border-[#5B0810]/20 font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <Phone size={15} className="text-[#5B0810]" />
              <span>{copy.callCta}</span>
            </a>
          </div>
          <p className="text-xs text-neutral-600 leading-relaxed">{copy.disclaimer}</p>
        </div>
      </div>
    </div>
  );
}
