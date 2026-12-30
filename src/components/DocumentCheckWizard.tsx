"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Phone, FileCheck2 } from "lucide-react";

export type WizardLang = "tr" | "en" | "ru";
export type WizardTopic = "ikamet" | "calisma" | "ogrenci";

interface DocumentCheckWizardProps {
  lang?: WizardLang;
  defaultTopic?: WizardTopic;
  compact?: boolean;
}

type StageKey = "first" | "renewal";

const UI_COPY = {
  tr: {
    eyebrow: "30 Saniyede Ön Kontrol",
    title: "Başvurunuz için güncel evrak listesini hemen çıkarın",
    subtitle:
      "Başvuru türünüzü ve aşamanızı seçin; dosyanızda gereken temel belgeleri anında görüp tek tıkla WhatsApp üzerinden ücretsiz ön kontrol isteyin.",
    step1: "1. Başvuru Türü",
    step2: "2. Başvuru Aşaması",
    step3: "3. Başvuru Profili",
    resultTitle: "Dosyanız İçin Temel Evrak Kontrol Listesi",
    noteLabel: "Kritik Not",
    waCta: "Listeyi WhatsApp'tan Gönder ve Ön Kontrol Al",
    callCta: "0507 087 17 89",
    disclaimer:
      "Bu liste genel bilgilendirme amaçlıdır. Nihai evrak talebi ve onay yetkisi yalnızca Göç İdaresi Başkanlığı, ÇSGB veya ilgili konsolosluklara aittir; onay garantisi sunulmaz.",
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
              "En az 60 gün ek geçerliliği olan pasaport aslı ve fotokopisi",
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
            note: "Türkiye'de aktif üniversite veya TÖMER/dil okulu kaydı bulunan öğrenciler için eğitim süresiyle uyumlu dosya hazırlanır.",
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
        label: "Öğrenci Vizesi",
        profiles: [
          {
            id: "university",
            label: "Yurt Dışı Üniversite",
            note: "Konsolosluk vize randevuları yoğun dönemlerde haftalar sonrasına verildiği için okul kabul mektubu geldiği gün dosya hazırlığına başlanmalıdır.",
            docsFirst: [
              "Yurt dışı üniversiteden alınmış resmi kabul mektubu (Letter of Acceptance)",
              "Geçerli pasaport, biyometrik fotoğraf ve konsolosluk başvuru formu",
              "Transkript, diploma ve yeminli tercümeleri (gerekiyorsa apostilli)",
              "Bloke hesap, burs belgesi veya sponsor gelir/banka dökümleri",
              "Eğitim hedefini açıklayan tutarlı niyet mektubu (Statement of Purpose) ve CV",
              "Seyahat/öğrenci sağlık sigortası ve konaklama rezervasyon/yurt yazısı",
            ],
            docsRenewal: [
              "Üniversiteden alınmış güncel kayıt yenileme ve transkript belgesi",
              "Mevcut oturum/vize kartı ve geçerli pasaport",
              "Yeni dönem finansal yeterlilik veya sponsor banka belgeleri",
              "Güncel öğrenci sağlık sigortası ve konaklama belgesi",
              "İlgili ülke konsolosluk veya göç ofisi uzatma formu",
              "Randevu öncesi eksik/tarihi geçmiş belge kontrolü",
            ],
          },
          {
            id: "language",
            label: "Yurt Dışı Dil Okulu",
            note: "Dil okulu vizelerinde eğitim planının kariyer veya akademik hedeflerle tutarlılığı ve finansal sponsorluk belgeleri belirleyicidir.",
            docsFirst: [
              "Dil okulu resmi kayıt ve ödeme/kabul belgesi",
              "Geçerli pasaport, biyometrik fotoğraf ve eksiksiz vize formu",
              "Sponsor veya başvuru sahibine ait son 3–6 aylık kaşeli banka hesap dökümü",
              "Çalışma, SGK veya öğrencilik durumunu gösteren destekleyici evraklar",
              "Eğitim amacı ve dönüş planını net anlatan niyet mektubu",
              "Konaklama belgesi ve kapsayıcı seyahat sağlık sigortası",
            ],
            docsRenewal: [
              "Dil okulundan devamlılık (attendance) ve yeni kur kayıt belgesi",
              "Güncel banka finansal yeterlilik dökümü",
              "Mevcut vize/pasaport ve yeni dönem sağlık sigortası",
              "Güncel konaklama ve adres belgeleri",
              "Uzatma başvuru formu ve harç dekontu",
              "Dosya tutarlılık ve randevu kontrolü",
            ],
          },
        ],
      },
    },
  },
  en: {
    eyebrow: "30-Second Pre-Check",
    title: "Get your tailored document checklist instantly",
    subtitle:
      "Select your application type and stage to view the core required documents, then send your summary on WhatsApp for a free initial file check.",
    step1: "1. Application Type",
    step2: "2. Stage",
    step3: "3. Applicant Profile",
    resultTitle: "Core Document Checklist for Your File",
    noteLabel: "Important Note",
    waCta: "Send Checklist on WhatsApp for Free Pre-Check",
    callCta: "+90 507 087 17 89",
    disclaimer:
      "For general guidance only. Final document requests and approval decisions rest solely with the Presidency of Migration Management, Ministry of Labor, or relevant consulates; no approval guarantee is provided.",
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
            id: "student_rp",
            label: "Student Residence Permit",
            note: "Applies to foreign students actively enrolled in a Turkish university or accredited language program.",
            docsFirst: [
              "Current active student certificate from the university/institution",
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
        ],
      },
      ogrenci: {
        label: "Student Visa",
        profiles: [
          {
            id: "university",
            label: "University / Language School",
            note: "Consulate appointment queues can take weeks; start organizing your file as soon as you receive your official school acceptance letter.",
            docsFirst: [
              "Official Letter of Acceptance from the university or language school",
              "Valid passport, biometric photos, and completed consulate visa form",
              "Diplomas, transcripts, and certified translations (apostilled if required)",
              "Blocked account, scholarship letter, or sponsor bank statements",
              "Clear Statement of Purpose (SOP) and academic CV",
              "Student travel health insurance and accommodation confirmation",
            ],
            docsRenewal: [
              "Updated school enrollment & attendance/transcript confirmation",
              "Current visa/residence card and valid passport",
              "Updated financial sufficiency or sponsor bank statements",
              "Renewed health insurance and accommodation proof",
              "Extension application form and official fee receipt",
              "Pre-appointment document consistency review",
            ],
          },
        ],
      },
    },
  },
  ru: {
    eyebrow: "Проверка за 30 секунд",
    title: "Получите актуальный список документов для вашей подачи",
    subtitle:
      "Выберите тип разрешения и этап — сразу увидите базовый пакет документов и сможете отправить запрос в WhatsApp на бесплатную предварительную проверку.",
    step1: "1. Тип подачи",
    step2: "2. Этап",
    step3: "3. Профиль заявителя",
    resultTitle: "Базовый список документов для вашего досье",
    noteLabel: "Важно знать",
    waCta: "Отправить список в WhatsApp на проверку",
    callCta: "+90 507 087 17 89",
    disclaimer:
      "Список носит информационный характер. Окончательный запрос документов и решение об одобрении принимают исключительно Миграционная служба (Göç İdaresi), Министерство труда или консульства; гарантия одобрения не предоставляется.",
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
            note: "В закрытых районах Анталии (например, Лиман, Хурма, Сарысу, Махмутлар) первичные заявки на ВНЖ не принимаются. Обязательно проверяйте адрес до подписания договора аренды.",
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
            note: "Оформляется при наличии официального зачисления в университет или лицензированные курсы турецкого языка (TÖMER).",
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
            label: "Работодатель / Партнёр компании",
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
        ],
      },
      ogrenci: {
        label: "Студенческая виза",
        profiles: [
          {
            id: "university",
            label: "Университет / Языковая школа",
            note: "Из-за очередей в консульствах подготовку досье лучше начинать сразу после получения письма о зачислении.",
            docsFirst: [
              "Официальное письмо о зачислении (Letter of Acceptance)",
              "Загранпаспорт, биометрические фото и анкета консульства",
              "Дипломы, выписки оценок и заверенные переводы",
              "Выписки с банковского счёта, блокированный счёт или документы спонсора",
              "Мотивационное письмо (SOP) и резюме",
              "Медицинская страховка и подтверждение проживания",
            ],
            docsRenewal: [
              "Подтверждение продолжения учёбы и успеваемости",
              "Действующий паспорт и текущая виза/карта",
              "Актуальные финансовые документы",
              "Продлённая медицинская страховка и жильё",
              "Форма продления и квитанция об оплате",
              "Проверка комплектности документов перед визитом",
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
  compact = false,
}: DocumentCheckWizardProps) {
  const copy = UI_COPY[lang];
  const [topic, setTopic] = useState<WizardTopic>(defaultTopic);
  const [stage, setStage] = useState<StageKey>("first");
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
      ? `Здравствуйте! Я проверил(а) список документов на сайте NOVA Global:\n• Направление: ${topicData.label}\n• Этап: ${stageLabel}\n• Профиль: ${activeProfile.label}\nХочу получить бесплатную предварительную консультацию.`
      : lang === "en"
        ? `Hello, I reviewed the document checklist on NOVA Global:\n• Topic: ${topicData.label}\n• Stage: ${stageLabel}\n• Profile: ${activeProfile.label}\nI would like a free initial file check.`
        : `Merhaba, NOVA Global evrak kontrol aracından listeyi inceledim:\n• Konu: ${topicData.label}\n• Aşama: ${stageLabel}\n• Profil: ${activeProfile.label}\nÜcretsiz ön değerlendirme ve bilgi almak istiyorum.`;

  const waHref = `https://wa.me/905070871789?text=${encodeURIComponent(waMessage)}`;

  return (
    <div
      className={`bg-[#F7F3EE] text-[#1A1315] rounded-md border border-[#5B0810]/15 shadow-xl shadow-black/15 overflow-hidden ${
        compact ? "" : ""
      }`}
    >
      <div className="bg-[#2B0409] text-white px-5 sm:px-8 py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E8C9CE]">
            {copy.eyebrow}
          </p>
          <h3 className="text-lg sm:text-xl font-semibold text-white">
            {copy.title}
          </h3>
        </div>
        <FileCheck2 size={24} className="text-[#E8C9CE] hidden sm:block shrink-0" />
      </div>

      <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8">
        {/* Left: 3 Quick Interactive Selectors */}
        <div className="lg:col-span-5 space-y-5">
          <p className="text-sm text-neutral-700 leading-relaxed">{copy.subtitle}</p>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5B0810]">
              {copy.step1}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2">
              {(["ikamet", "calisma", "ogrenci"] as WizardTopic[]).map((k) => {
                const active = topic === k;
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => handleTopicChange(k)}
                    className={`min-h-[42px] px-4 py-2.5 rounded-sm text-left text-sm font-semibold border transition-all cursor-pointer ${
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

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5B0810]">
              {copy.step2}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {copy.stages.map((st) => {
                const active = stage === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStage(st.id)}
                    className={`min-h-[42px] px-3 py-2 rounded-sm text-center text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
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
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5B0810]">
                {copy.step3}
              </p>
              <div className="flex flex-wrap gap-2">
                {topicData.profiles.map((prof) => {
                  const active = activeProfile.id === prof.id;
                  return (
                    <button
                      key={prof.id}
                      type="button"
                      onClick={() => setProfileId(prof.id)}
                      className={`px-3.5 py-2 rounded-sm text-xs font-semibold border transition-all cursor-pointer ${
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

        {/* Right: Tailored Checklist + Direct WhatsApp Lead Conversion */}
        <div className="lg:col-span-7 bg-white border border-[#5B0810]/12 rounded-md p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#5B0810]/12">
              <h4 className="text-base font-semibold text-[#1A1315]">{copy.resultTitle}</h4>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5B0810] bg-[#F7F3EE] px-2.5 py-1 rounded-sm">
                {stageLabel} · {activeProfile.label}
              </span>
            </div>

            <ul className="space-y-2.5">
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
          </div>

          <div className="space-y-3 pt-3 border-t border-[#5B0810]/12">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-[#3B060D] hover:bg-[#5B0810] text-white font-semibold text-sm transition-colors text-center"
              >
                <MessageCircle size={16} className="shrink-0" />
                <span>{copy.waCta}</span>
              </a>
              <a
                href="tel:+905070871789"
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-[#F7F3EE] hover:bg-[#EFE9E1] text-[#1A1315] border border-[#5B0810]/20 font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <Phone size={15} className="text-[#5B0810]" />
                <span>{copy.callCta}</span>
              </a>
            </div>
            <p className="text-[11px] text-neutral-500 leading-relaxed">{copy.disclaimer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
