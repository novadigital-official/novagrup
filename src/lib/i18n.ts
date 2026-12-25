export type Language = "tr" | "en";

export type ServiceCategory = "all" | "production" | "operations" | "advisory";

export const content = {
  tr: {
    nav: {
      home: "Ana Sayfa",
      departments: "Hizmetler",
      workflow: "Süreç",
      whyUs: "Neden NOVA",
      contact: "İletişim",
      phone: "0507 087 17 89",
      ctaButton: "Teklif Alın",
      mobileCta: "Teklif Alın",
    },
    hero: {
      eyebrow: "Antalya ve Ege Bölgesi",
      headline: "Oteller ve Kurumsal Tesisler İçin Sahne Prodüksiyon ve Operasyon Yönetimi",
      subheadline:
        "Sahne şovları, kongre ve etkinlik prodüksiyonu, anahtar teslim tesis hizmetleri ve kurumsal teşvik danışmanlığını tek sözleşme ve faturalı kurumsal yapıyla yürütüyoruz.",
      badge1: "Yazılı Sözleşme ve Faturalı Hizmet",
      badge2: "Antalya ve Ege Saha Ağı",
      badge3: "24 Saatte Teklif Planlaması",
      primaryCta: "Kurumsal Teklif Alın",
      secondaryCta: "Hizmetleri İnceleyin",
      photo1Tag: "Sahne Şovları ve Canlı Müzik",
      photo2Tag: "Kongre ve Kurumsal Etkinlik",
      photo3Tag: "Otel ve Tesis Hijyen Hizmeti",
      photo4Tag: "Teşvik ve Süreç Danışmanlığı",
    },
    stats: {
      stat1Value: "Tek Muhatap",
      stat1Sub: "Tüm prodüksiyon ve tesis süreçlerinde doğrudan proje sorumlusu.",
      stat2Value: "Şeffaf Bütçe",
      stat2Sub: "İşe başlamadan önce kapsamı yazılı sözleşmeyle netleşen fiyatlandırma.",
      stat3Value: "Faturalı Hizmet",
      stat3Sub: "NOVA Global tüzel kişiliği ve resmi sözleşme güvencesiyle hizmet.",
      stat4Value: "Antalya ve Ege",
      stat4Sub: "Belek, Kundu, Kemer, Lara, Alanya ve Bodrum hattında aktif koordinasyon.",
    },
    services: {
      badge: "Hizmet Alanları",
      title: "Kurumsal hizmetlerimiz",
      subtitle:
        "Otel, resort ve kurumsal işletmeler için sahne prodüksiyonu, etkinlik organizasyonu, tesis hizmetleri ve danışmanlık çözümleri.",
      ctaCard: "Teklif İste",
      filters: [
        { id: "all" as ServiceCategory, label: "Tümü" },
        { id: "production" as ServiceCategory, label: "Sahne ve Etkinlik" },
        { id: "operations" as ServiceCategory, label: "Tesis Hizmetleri" },
        { id: "advisory" as ServiceCategory, label: "Danışmanlık" },
      ],
      departments: [
        {
          key: "animation_concert",
          category: "production" as ServiceCategory,
          tag: "Sahne Prodüksiyon",
          title: "Otel Sahne Şovları ve Canlı Müzik",
          description:
            "5 yıldızlı oteller için profesyonel dans revüleri, akrobasi, lobi canlı müzik orkestraları, DJ ve enstrüman performansları ile sezonluk akşam programları.",
        },
        {
          key: "congress_events",
          category: "production" as ServiceCategory,
          tag: "Etkinlik Yönetimi",
          title: "Kongre, Fuar ve Kurumsal Etkinlik",
          description:
            "ANFAŞ, Antalya Expo ve kongre otellerinde sahne düzeni, karşılama masası, akreditasyon, yönlendirme ve baştan sona etkinlik koordinasyonu.",
        },
        {
          key: "fb_service",
          category: "production" as ServiceCategory,
          tag: "Ziyafet Organizasyonu",
          title: "Gala, Banket ve Ziyafet Organizasyonu",
          description:
            "Kurumsal gala geceleri, lansmanlar ve özel davetlerde masa düzeni, sunum akışı ve organizasyon yönetiminin anahtar teslim yürütülmesi.",
        },
        {
          key: "housekeeping",
          category: "operations" as ServiceCategory,
          tag: "Tesis Hizmetleri",
          title: "Otel ve Tesis Temizlik Hizmetleri",
          description:
            "Kendi ekipmanımız, sarf malzememiz ve saha sorumlumuzla oda ve metrekare bazlı, kalite standartlı genel alan ve kat temizliği hizmeti.",
        },
        {
          key: "government_incentives",
          category: "advisory" as ServiceCategory,
          tag: "Teşvik Danışmanlığı",
          title: "Devlet Destekleri ve Teşvik Danışmanlığı",
          description:
            "SGK prim teşvikleri, KOSGEB destekleri ve Ticaret Bakanlığı ihracat ile fuar teşvikleri için ön analiz, dosya hazırlığı ve süreç takibi.",
        },
        {
          key: "permit_visa_advisory",
          category: "advisory" as ServiceCategory,
          tag: "Dosya Danışmanlığı",
          title: "İkamet İzni, Öğrenci Vizesi ve Çalışma İzni Danışmanlığı",
          description:
            "Kısa dönem ve öğrenci ikamet izni, yurt dışı öğrenci vizesi ile işverenlerin mevcut çalışanları için çalışma izni başvuru dosyası hazırlık ve randevu rehberliği.",
        },
      ],
    },
    workflow: {
      badge: "Çalışma Süreci",
      title: "Nasıl çalışıyoruz?",
      subtitle:
        "İlk görüşmeden teslimata kadar tüm adımlar yazılı kapsam ve net takvimle ilerler.",
      steps: [
        {
          number: "01",
          title: "Kapsam ve İhtiyaç Analizi",
          description:
            "Etkinlik takviminizi, tesis metrajınızı veya danışmanlık ihtiyacınızı yerinde ya da çevrimiçi görüşmede netleştiriyoruz.",
        },
        {
          number: "02",
          title: "Yazılı Teklif ve Sözleşme",
          description:
            "Hizmet kalemleri, teslim standartları ve toplam bütçeyi içeren açık ve anlaşılır sözleşmeyi hazırlıyoruz.",
        },
        {
          number: "03",
          title: "Hazırlık ve Planlama",
          description:
            "Sahne programı, ekipman planı veya kurumsal başvuru dosyalarını kararlaştırılan takvime göre eksiksiz hazırlıyoruz.",
        },
        {
          number: "04",
          title: "Uygulama ve Raporlama",
          description:
            "Operasyon boyunca tek proje sorumlusu ile düzenli takip, kalite kontrol ve faturalı teslimat sağlıyoruz.",
        },
      ],
    },
    whyUs: {
      badge: "Kurumsal Standartlar",
      title: "Neden NOVA Global?",
      subtitle:
        "Otel ve tesis yönetimlerinin aradığı disiplinli, şeffaf ve sürdürülebilir hizmet anlayışı.",
      advantages: [
        {
          title: "Sözleşmeli ve Faturalı Yapı",
          description:
            "Tüm sahne prodüksiyonu, etkinlik, temizlik ve danışmanlık hizmetleri tüzel kişiliğimiz altında yazılı sözleşme ve resmi fatura ile sunulur.",
        },
        {
          title: "Tek Proje Sorumlusu",
          description:
            "Her tesis veya etkinlik için doğrudan ulaşabileceğiniz tek yetkili proje yöneticisi atanır; iletişim karmaşası yaşanmaz.",
        },
        {
          title: "Önceden Netleşen Bütçe",
          description:
            "Kapsam dışı sürpriz kalemler olmadan, başlangıçta mutabık kalınan proje veya dönem bütçesi üzerinden ilerlenir.",
        },
        {
          title: "Bölgesel Saha Deneyimi",
          description:
            "Antalya, Belek, Kundu, Kemer, Alanya ve Ege resort otellerinin sezon dinamiklerine ve standartlarına hakim ekip.",
        },
      ],
    },
    faq: {
      badge: "Sık Sorulanlar",
      title: "Sık sorulan sorular",
      items: [
        {
          q: "NOVA Global bir Özel İstihdam Bürosu mudur veya işçi temini yapar mı?",
          a: "Hayır. NOVA Global, 4904 sayılı Kanun kapsamında Özel İstihdam Bürosu değildir; iş arayanlara iş bulma veya işverenlere işçi aracılığı faaliyeti yürütmez. Faaliyetlerimiz sahne prodüksiyonu, kurumsal etkinlik yönetimi, tanımlı kapsamda tesis hizmetleri ve idari danışmanlık ile sınırlıdır.",
        },
        {
          q: "Otel sahne şovları ve canlı müzik programları nasıl planlanır?",
          a: "Otelinizin haftalık veya sezonluk akşam programına göre dans grupları, akrobasi, lobi canlı müzik ve DJ performansları tek prodüksiyon sözleşmesi kapsamında planlanır ve faturalandırılır.",
        },
        {
          q: "Devlet teşvikleri ve hibe danışmanlığı hangi alanları kapsar?",
          a: "İşletmenizin mevcut SGK prim teşvikleri, KOSGEB programları ve Ticaret Bakanlığı fuar/ihracat desteklerinden yararlanma uygunluğu analiz edilir ve resmi başvuru dosyaları hazırlanır.",
        },
        {
          q: "İkamet izni, öğrenci vizesi ve çalışma izni danışmanlığı neleri kapsar?",
          a: "Başvuru türüne göre gerekli evrak listesinin çıkarılması, dosya düzeninin kontrolü ve resmi randevu sürecinde rehberlik hizmetini kapsar. Nihai değerlendirme ve onay yetkisi yalnızca ilgili konsolosluklara, Göç İdaresi Başkanlığı'na ve Çalışma ve Sosyal Güvenlik Bakanlığı'na aittir; onay garantisi, iş bulma aracılığı veya avukatlık temsili sunulmaz.",
        },
        {
          q: "Hizmetleriniz hangi bölgelerde sunulmaktadır?",
          a: "Merkezimiz Antalya olmak üzere Belek, Kundu, Lara, Kemer, Manavgat, Alanya ve Ege bölgesindeki (Bodrum, Marmaris, Fethiye) otel ve kurumsal tesislere hizmet veriyoruz.",
        },
        {
          q: "Teklif süreci ne kadar sürer?",
          a: "İletişim formu veya telefon üzerinden talep kapsamınızı ilettiğinizde, aynı gün veya en geç 24 saat içinde yazılı teklif sunuyoruz.",
        },
      ],
    },
    whatsapp: {
      prefilledText:
        "Merhaba, NOVA Global kurumsal hizmetleri hakkında teklif almak istiyorum.",
    },
    footer: {
      col1Title: "Hizmetler",
      col1Link1: "Sahne Şovları ve Canlı Müzik",
      col1Link2: "Kongre ve Kurumsal Etkinlik",
      col1Link3: "Gala ve Ziyafet Organizasyonu",
      col1Link4: "Otel ve Tesis Temizliği",
      col1Link5: "İkamet, Vize ve Çalışma İzni Danışmanlığı",
      col2Title: "Kurumsal",
      col2Link1: "Neden NOVA Global?",
      col2Link2: "Çalışma Süreci",
      col2Link3: "Sık Sorulan Sorular",
      col2Link4: "Kurumsal Teklif Formu",
      col3Title: "İletişim",
      col3Link1: "Teklif Alın",
      col3Link2: "WhatsApp",
      col3Link3: "0507 087 17 89",
      col3Link4: "E-Posta",
      col3Link5: "Instagram",
    },
  },
  en: {
    nav: {
      home: "Home",
      departments: "Services",
      workflow: "Process",
      whyUs: "Why NOVA",
      contact: "Contact",
      phone: "0507 087 17 89",
      ctaButton: "Request Proposal",
      mobileCta: "Request Proposal",
    },
    hero: {
      eyebrow: "Antalya & Aegean Region",
      headline: "Stage Production, Events and Facility Services for Hotels and Enterprises",
      subheadline:
        "We deliver hotel stage productions, corporate events, defined-scope facility services, and corporate incentive advisory under transparent contracts and full invoicing.",
      badge1: "Written Contracts & Full Invoicing",
      badge2: "Antalya & Aegean Operations",
      badge3: "Proposals Within 24 Hours",
      primaryCta: "Request a Proposal",
      secondaryCta: "Explore Services",
      photo1Tag: "Stage Shows & Live Music",
      photo2Tag: "Congress & Corporate Events",
      photo3Tag: "Hotel & Facility Hygiene",
      photo4Tag: "Incentive & Process Advisory",
    },
    stats: {
      stat1Value: "Single Contact",
      stat1Sub: "One dedicated project lead across your entire production or service scope.",
      stat2Value: "Clear Budgeting",
      stat2Sub: "Written scope and agreed pricing before any project starts.",
      stat3Value: "Fully Invoiced",
      stat3Sub: "Contracted corporate services issued under NOVA Global legal entity.",
      stat4Value: "Antalya & Aegean",
      stat4Sub: "Active field network across Belek, Kundu, Kemer, Lara, Alanya, and Bodrum.",
    },
    services: {
      badge: "Service Scope",
      title: "Corporate services",
      subtitle:
        "Stage production, event management, turnkey facility services, and corporate advisory for resorts and enterprises.",
      ctaCard: "Request Proposal",
      filters: [
        { id: "all" as ServiceCategory, label: "All" },
        { id: "production" as ServiceCategory, label: "Stage & Events" },
        { id: "operations" as ServiceCategory, label: "Facility Services" },
        { id: "advisory" as ServiceCategory, label: "Advisory" },
      ],
      departments: [
        {
          key: "animation_concert",
          category: "production" as ServiceCategory,
          tag: "Stage Production",
          title: "Hotel Stage Shows & Live Music",
          description:
            "International dance revues, acrobatics, lobby live orchestras, DJ and instrumental performances for 5-star resort evening schedules.",
        },
        {
          key: "congress_events",
          category: "production" as ServiceCategory,
          tag: "Event Management",
          title: "Congress, Fair & Corporate Events",
          description:
            "Stage coordination, registration desks, accreditation, guest hosting, and venue management for ANFAS and congress hotels.",
        },
        {
          key: "fb_service",
          category: "production" as ServiceCategory,
          tag: "Banquet Organization",
          title: "Gala, Banquet & Reception Production",
          description:
            "End-to-end event setup, table layout, presentation flow, and turnkey management for corporate galas and launches.",
        },
        {
          key: "housekeeping",
          category: "operations" as ServiceCategory,
          tag: "Facility Services",
          title: "Hotel & Facility Cleaning Services",
          description:
            "Quality-controlled room and common-area hygiene delivered on a defined scope with our own equipment, supplies, and supervisors.",
        },
        {
          key: "government_incentives",
          category: "advisory" as ServiceCategory,
          tag: "Incentive Advisory",
          title: "Government Grants & Incentive Advisory",
          description:
            "Eligibility analysis, documentation, and follow-up for SGK incentives, KOSGEB grants, and Ministry of Trade export/fair supports.",
        },
        {
          key: "permit_visa_advisory",
          category: "advisory" as ServiceCategory,
          tag: "Application Advisory",
          title: "Residence Permit, Student Visa & Work Permit Advisory",
          description:
            "Document checklist review, appointment guidance, and structured application file preparation for residence permits (e-Ikamet), student visas, and employer-filed work permits.",
        },
      ],
    },
    workflow: {
      badge: "Workflow",
      title: "How we work",
      subtitle:
        "Every engagement follows a clear written scope, timeline, and single-point coordination.",
      steps: [
        {
          number: "01",
          title: "Scope Review",
          description:
            "We review your event schedule, facility dimensions, or advisory goals via an on-site or online briefing.",
        },
        {
          number: "02",
          title: "Written Proposal",
          description:
            "We issue a clear contract outlining deliverables, service standards, and fixed project pricing.",
        },
        {
          number: "03",
          title: "Preparation",
          description:
            "Production schedules, equipment plans, or corporate grant files are prepared ahead of launch.",
        },
        {
          number: "04",
          title: "Execution & Reporting",
          description:
            "Dedicated on-site supervision, quality checks, and fully invoiced delivery throughout the contract.",
        },
      ],
    },
    whyUs: {
      badge: "Corporate Standards",
      title: "Why NOVA Global?",
      subtitle:
        "Disciplined, transparent, and contract-backed execution built for hospitality and corporate teams.",
      advantages: [
        {
          title: "Contracted & Invoiced",
          description:
            "All stage productions, events, facility services, and advisory mandates are executed under written corporate agreements.",
        },
        {
          title: "Single Project Lead",
          description:
            "One accountable point of contact oversees every stage of delivery without fragmented communication.",
        },
        {
          title: "Predictable Budgets",
          description:
            "Agreed project or seasonal pricing with no hidden charges outside the signed scope.",
        },
        {
          title: "Regional Expertise",
          description:
            "Deep familiarity with seasonal operations across Antalya, Belek, Kundu, Kemer, Alanya, and the Aegean coast.",
        },
      ],
    },
    faq: {
      badge: "FAQ",
      title: "Frequently asked questions",
      items: [
        {
          q: "Is NOVA Global a Private Employment Agency (İŞKUR ÖİB)?",
          a: "No. NOVA Global does not operate as an employment agency or mediate job placements under Turkish Law No. 4904. Our services are strictly stage production, corporate event management, defined-scope facility services, and corporate advisory.",
        },
        {
          q: "How are hotel stage shows and live music scheduled?",
          a: "Dance groups, acrobatics, lobby live bands, and DJ shows are arranged under a weekly or seasonal production contract with full invoicing.",
        },
        {
          q: "Which government grant programs do you advise on?",
          a: "We prepare eligibility assessments and official application files for SGK incentives, KOSGEB grants, and Ministry of Trade export and fair supports.",
        },
        {
          q: "What does residence permit, student visa, and work permit advisory include?",
          a: "It covers document checklist verification, file organization, and official appointment guidance. Final approval authority rests solely with the relevant consulates, the Presidency of Migration Management, and the Ministry of Labor; no approval guarantee, job placement, or legal representation is provided.",
        },
        {
          q: "Which regions do you serve?",
          a: "Headquartered in Antalya, we serve hotels and corporate venues across Belek, Kundu, Lara, Kemer, Manavgat, Alanya, and Aegean resorts.",
        },
        {
          q: "How fast can we receive a written proposal?",
          a: "Once you share your project scope via the form or phone, we send a written proposal within 24 hours.",
        },
      ],
    },
    whatsapp: {
      prefilledText:
        "Hello, I would like to request a corporate proposal from NOVA Global.",
    },
    footer: {
      col1Title: "Services",
      col1Link1: "Stage Shows & Live Music",
      col1Link2: "Congress & Corporate Events",
      col1Link3: "Gala & Banquet Production",
      col1Link4: "Hotel & Facility Hygiene",
      col1Link5: "Residence, Visa & Permit Advisory",
      col2Title: "Company",
      col2Link1: "Why NOVA Global?",
      col2Link2: "Workflow",
      col2Link3: "FAQ",
      col2Link4: "Request Proposal",
      col3Title: "Contact",
      col3Link1: "Request Proposal",
      col3Link2: "WhatsApp",
      col3Link3: "0507 087 17 89",
      col3Link4: "Email",
      col3Link5: "Instagram",
    },
  },
};
