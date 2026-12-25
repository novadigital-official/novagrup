export type Language = "tr" | "en";

export type ServiceCategory = "all" | "operations" | "advisory";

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
      eyebrow: "NOVA GLOBAL · ANTALYA",
      headline: "Otel ve Fabrika Operasyonlarında Güvenilir Saha Gücünüz",
      subheadline:
        "Otellerde servis, banket ve kat hizmetlerini; üretim ve sanayi tesislerinde saha operasyonlarını kendi ekibimizle yönetiyoruz. İşletmeler ve bireyler için çalışma izni, ikamet ve öğrenci vizesi dosyalarını başından sonuna takip ediyoruz.",
      badge1: "Otel Servis, Banket ve Kat Hizmetleri",
      badge2: "Fabrika ve Tesis Saha Operasyonu",
      badge3: "Çalışma İzni, İkamet ve Öğrenci Vizesi",
      primaryCta: "Teklif ve Bilgi Alın",
      secondaryCta: "Hizmetleri İnceleyin",
    },
    stats: {
      stat1Value: "Kendi Saha Ekibimiz",
      stat1Sub: "Otel servisi, temizlik ve fabrika sahasında başında duran saha sorumlusu.",
      stat2Value: "Resmi ve Faturalı",
      stat2Sub: "Tüm hizmet alımları ve danışmanlık süreçleri sözleşme ve fatura ile yürütülür.",
      stat3Value: "İzin ve Vize Takibi",
      stat3Sub: "Çalışma izni, e-İkamet ve öğrenci vizesinde güncel mevzuata uygun dosya hazırlığı.",
      stat4Value: "Antalya ve Ege Hattı",
      stat4Sub: "Belek, Kundu, Lara, Kemer, Alanya, OSB tesisleri ve Ege bölgesinde aktif hizmet.",
    },
    services: {
      badge: "Hizmet Alanları",
      title: "Hangi alanlarda yanınızdayız?",
      subtitle:
        "Turizm ve sanayi tesislerinin günlük saha operasyonlarını üstleniyor, resmi izin ve vize süreçlerini eksiksiz yürütüyoruz.",
      ctaCard: "Bilgi ve Teklif Al",
      filters: [
        { id: "all" as ServiceCategory, label: "Tümü" },
        { id: "operations" as ServiceCategory, label: "Otel ve Fabrika Operasyonu" },
        { id: "advisory" as ServiceCategory, label: "İzin ve Kurumsal Danışmanlık" },
      ],
      departments: [
        {
          key: "fb_service",
          category: "operations" as ServiceCategory,
          tag: "Otel Operasyonu",
          title: "Otel Servis, Banket ve Salon Operasyonu",
          description:
            "5 yıldızlı otellerde restoran servisi, gala geceleri ve yoğun sezon banketlerinde masa düzeni, servis akışı ve salon koordinasyonunun kendi ekibimizle yönetimi.",
        },
        {
          key: "factory_ops",
          category: "operations" as ServiceCategory,
          tag: "Fabrika ve Tesis",
          title: "Fabrika, Paketleme ve Tesis Saha Operasyonu",
          description:
            "Üretim tesisleri, paketleme hatları ve lojistik depolarda kendi ekip sorumlumuz ve saha kadromuzla tanımlı yardımcı operasyon hizmetleri.",
        },
        {
          key: "housekeeping",
          category: "operations" as ServiceCategory,
          tag: "Otel Operasyonu",
          title: "Kat Hizmetleri ve Genel Alan Temizliği",
          description:
            "Otel odaları, lobi, ortak alanlar ve kurumsal tesislerde kendi ekipmanımız, ekibimiz ve saha sorumlumuzla sezonluk veya yıllık temizlik operasyonu.",
        },
        {
          key: "work_permit",
          category: "advisory" as ServiceCategory,
          tag: "6735 Dosya Danışmanlığı",
          title: "Çalışma İzni Dosya ve Süreç Danışmanlığı",
          description:
            "İşletmelerin mevcut yabancı çalışanları için ilk başvuru ve süre uzatma kriter kontrolü, evrak düzeni ve resmi sistem başvuru rehberliği.",
        },
        {
          key: "permit_visa_advisory",
          category: "advisory" as ServiceCategory,
          tag: "İkamet ve Vize Danışmanlığı",
          title: "İkamet İzni ve Öğrenci Vizesi Danışmanlığı",
          description:
            "Antalya kısa dönem ve öğrenci ikamet izni (e-İkamet) dosyaları ile yurt dışı üniversite ve dil okulu öğrenci vizesi başvuru danışmanlığı.",
        },
        {
          key: "congress_events",
          category: "advisory" as ServiceCategory,
          tag: "Kurumsal ve Teşvik",
          title: "Kongre Organizasyonu, SGK ve KOSGEB Teşvikleri",
          description:
            "ANFAŞ ve kongre otellerinde etkinlik koordinasyonu ile işletmelerin SGK prim teşviki, KOSGEB ve fuar destekleri dosya hazırlığı.",
        },
      ],
    },
    workflow: {
      badge: "Çalışma Süreci",
      title: "Nasıl ilerliyoruz?",
      subtitle:
        "İlk görüşmeden saha teslimatına kadar tüm kapsam, takvim ve bütçe baştan netleşir.",
      steps: [
        {
          number: "01",
          title: "Saha ve İhtiyaç Analizi",
          description:
            "Otel, fabrika veya tesisinizin iş yükünü ya da izin/vize dosya durumunu yüz yüze veya telefonla değerlendiriyoruz.",
        },
        {
          number: "02",
          title: "Kapsam ve Yazılı Teklif",
          description:
            "Görev tanımı, çalışma düzeni veya resmi evrak listesi ile birlikte net hizmet bedelini yazılı paylaşıyoruz.",
        },
        {
          number: "03",
          title: "Ekip ve Dosya Kurulumu",
          description:
            "Operasyon hizmetlerinde kendi saha ekibimizi ve sorumlumuzu görevlendiriyor; danışmanlıkta başvuru dosyasını hazırlıyoruz.",
        },
        {
          number: "04",
          title: "Saha Takibi ve Faturalı Hizmet",
          description:
            "Süreç boyunca sabit tek proje yöneticisiyle kesintisiz kontrol, raporlama ve düzenli faturalı teslimat sağlıyoruz.",
        },
      ],
    },
    whyUs: {
      badge: "Çalışma Standartlarımız",
      title: "Neden NOVA Global?",
      subtitle:
        "Yüksek sezon ve yoğun üretim temposunda işletmelerin yükünü gerçek anlamda hafifleten kurumsal disiplin.",
      advantages: [
        {
          title: "Tek Muhatap, Kesintisiz Takip",
          description:
            "Her otel, fabrika veya başvuru dosyası için doğrudan ulaşabileceğiniz sabit bir sorumlu atanır.",
        },
        {
          title: "Turizm ve Sanayi Deneyimi",
          description:
            "Antalya resort otellerinin servis hızını ve OSB üretim tesislerinin vardiya disiplinini sahadan biliyoruz.",
        },
        {
          title: "Yasal Sınırlara Tam Uyum",
          description:
            "Hem hizmet alımı sözleşmelerinde hem de 6458 ve 6735 kapsamındaki dosya danışmanlıklarında mevzuata tam bağlılık.",
        },
        {
          title: "Sürprizsiz Net Bütçe",
          description:
            "Başlangıçta mutabık kalınan hizmet bedeliyle ilerlenir; kapsam dışı beklenmedik maliyet çıkarılmaz.",
        },
      ],
    },
    faq: {
      badge: "Sık Sorulanlar",
      title: "Sık sorulan sorular",
      items: [
        {
          q: "NOVA Global bir Özel İstihdam Bürosu mudur veya işçi aracılığı yapar mı?",
          a: "Hayır. NOVA Global, 4904 sayılı Kanun kapsamında Özel İstihdam Bürosu değildir; iş arayanlara iş bulma veya işverenlere işçi aracılığı faaliyeti yürütmez. Faaliyetlerimiz kendi saha ekibimizle üstlendiğimiz otel ve fabrika operasyon hizmetleri (hizmet alımı) ile çalışma izni, ikamet, öğrenci vizesi ve teşvik dosya danışmanlığı ile sınırlıdır.",
        },
        {
          q: "Otel servis, temizlik ve fabrika saha operasyonları nasıl yürütülür?",
          a: "Tesisin sezon veya üretim programına göre hizmet kapsamı yazılı olarak belirlenir. Operasyon, NOVA Global'in kendi saha ekibi ve sabit saha sorumlusu ile bağımsız hizmet alımı sözleşmesi kapsamında yürütülür ve resmi fatura ile belgelenir.",
        },
        {
          q: "Çalışma izni, ikamet izni ve öğrenci vizesi danışmanlığı neleri kapsar?",
          a: "Başvuru türüne göre gerekli evrak listesinin çıkarılması, dosya düzeninin kontrolü ve resmi randevu sürecinde rehberlik hizmetini kapsar. Nihai değerlendirme ve onay yetkisi yalnızca ilgili konsolosluklara, Göç İdaresi Başkanlığı'na ve Çalışma ve Sosyal Güvenlik Bakanlığı'na aittir; onay garantisi, iş bulma aracılığı veya avukatlık temsili sunulmaz.",
        },
        {
          q: "SGK teşvikleri ve KOSGEB danışmanlığı hangi işletmeler için uygundur?",
          a: "Antalya ve Türkiye genelindeki otel, üretim ve hizmet işletmelerinin yararlanabileceği SGK prim teşvikleri, KOSGEB destekleri ve fuar/ihracat destekleri için uygunluk analizi ve başvuru takibi yapılır.",
        },
        {
          q: "Hangi bölgelerde hizmet veriyorsunuz?",
          a: "Merkezimiz Antalya olmak üzere Belek, Kundu, Lara, Kemer, Manavgat, Alanya, Antalya OSB ile Ege bölgesindeki (Bodrum, Marmaris, Fethiye) otel ve tesislere hizmet veriyoruz.",
        },
        {
          q: "Teklif ve ön değerlendirme ne kadar sürer?",
          a: "Form, telefon veya WhatsApp üzerinden ulaştığınızda aynı iş günü içinde dönüş yapıyor, kapsam netleştikten sonra 24 saat içinde yazılı teklif sunuyoruz.",
        },
      ],
    },
    whatsapp: {
      prefilledText:
        "Merhaba, NOVA Global otel/fabrika operasyon hizmetleri veya izin/vize danışmanlığı hakkında bilgi almak istiyorum.",
    },
    footer: {
      col1Title: "Hizmetler",
      col1Link1: "Otel Servis ve Banket Operasyonu",
      col1Link2: "Fabrika ve Tesis Saha Operasyonu",
      col1Link3: "Antalya İkamet İzni Danışmanlığı",
      col1Link4: "Öğrenci Vizesi Danışmanlığı",
      col1Link5: "Çalışma İzni Dosya Danışmanlığı",
      col2Title: "Kurumsal",
      col2Link1: "Neden NOVA Global?",
      col2Link2: "Çalışma Süreci",
      col2Link3: "Sık Sorulan Sorular",
      col2Link4: "Teklif ve İletişim",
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
      eyebrow: "NOVA GLOBAL · ANTALYA",
      headline: "Reliable Field Operations for Hotels and Industrial Facilities",
      subheadline:
        "We manage hospitality dining, banquet, housekeeping, and industrial facility operations with our own field teams, and guide businesses and individuals through work permit, residence permit, and student visa documentation.",
      badge1: "Hotel Dining, Banquet & Housekeeping",
      badge2: "Factory & Facility Field Operations",
      badge3: "Work Permit, Residence & Student Visa",
      primaryCta: "Request a Consultation",
      secondaryCta: "Explore Services",
    },
    stats: {
      stat1Value: "Dedicated Field Teams",
      stat1Sub: "On-site supervisors overseeing hotel dining, housekeeping, and industrial operations.",
      stat2Value: "Contracted & Invoiced",
      stat2Sub: "All operational services and advisory engagements are backed by formal contracts.",
      stat3Value: "Permit & Visa Files",
      stat3Sub: "Up-to-date document preparation for work permits, e-Ikamet, and student visas.",
      stat4Value: "Antalya & Aegean",
      stat4Sub: "Active field service across Belek, Kundu, Kemer, Alanya, OIZ plants, and Bodrum.",
    },
    services: {
      badge: "Service Areas",
      title: "Where we support your business",
      subtitle:
        "Hands-on hospitality and industrial field operations alongside structured permit, visa, and grant advisory.",
      ctaCard: "Request Information",
      filters: [
        { id: "all" as ServiceCategory, label: "All" },
        { id: "operations" as ServiceCategory, label: "Hotel & Factory Operations" },
        { id: "advisory" as ServiceCategory, label: "Permit & Corporate Advisory" },
      ],
      departments: [
        {
          key: "fb_service",
          category: "operations" as ServiceCategory,
          tag: "Hotel Operations",
          title: "Hotel Dining, Banquet & Hall Service",
          description:
            "End-to-end dining service flow, banquet table setup, and gala hall coordination delivered by our own hospitality teams.",
        },
        {
          key: "factory_ops",
          category: "operations" as ServiceCategory,
          tag: "Factory & Facility",
          title: "Factory, Packaging & Facility Operations",
          description:
            "Defined auxiliary floor operations, packaging support, and logistics facility services managed by our own on-site supervisors.",
        },
        {
          key: "housekeeping",
          category: "operations" as ServiceCategory,
          tag: "Hotel Operations",
          title: "Housekeeping & Common-Area Cleaning",
          description:
            "Seasonal and year-round room and facility hygiene delivered with our own equipment, staff, and field leads.",
        },
        {
          key: "work_permit",
          category: "advisory" as ServiceCategory,
          tag: "Law 6735 File Advisory",
          title: "Work Permit File & Process Advisory",
          description:
            "Eligibility review, document checklist control, and system filing preparation for employers' existing foreign employees.",
        },
        {
          key: "permit_visa_advisory",
          category: "advisory" as ServiceCategory,
          tag: "Residence & Visa Advisory",
          title: "Residence Permit & Student Visa Advisory",
          description:
            "Structured file preparation and appointment guidance for Antalya e-Ikamet residence permits and abroad student visas.",
        },
        {
          key: "congress_events",
          category: "advisory" as ServiceCategory,
          tag: "Events & Grants",
          title: "Congress Events, SGK & KOSGEB Grants",
          description:
            "Event coordination for ANFAS and congress hotels alongside SGK payroll incentive and KOSGEB grant documentation.",
        },
      ],
    },
    workflow: {
      badge: "Workflow",
      title: "How we work",
      subtitle:
        "Scope, schedule, and pricing are clarified upfront before operations begin.",
      steps: [
        {
          number: "01",
          title: "Site & Scope Briefing",
          description:
            "We evaluate your hotel or factory operational workload or permit/visa documentation needs.",
        },
        {
          number: "02",
          title: "Written Scope & Proposal",
          description:
            "We provide a clear plan detailing deliverables, checklist items, and total service fees.",
        },
        {
          number: "03",
          title: "Team & File Setup",
          description:
            "Our field supervisors deploy operational teams, or our advisors assemble complete application files.",
        },
        {
          number: "04",
          title: "Ongoing Supervision",
          description:
            "Single-point accountability, consistent quality checks, and invoiced corporate delivery.",
        },
      ],
    },
    whyUs: {
      badge: "Our Standards",
      title: "Why NOVA Global?",
      subtitle:
        "Structured field discipline built for peak hospitality seasons and industrial shift schedules.",
      advantages: [
        {
          title: "Single Point of Contact",
          description:
            "One dedicated coordinator oversees every operational contract or advisory file.",
        },
        {
          title: "Hospitality & Industrial Focus",
          description:
            "First-hand field familiarity with Antalya resorts and industrial production zones.",
        },
        {
          title: "Full Regulatory Compliance",
          description:
            "Strict adherence to Turkish service contracting standards and Laws 6458 and 6735.",
        },
        {
          title: "Predictable Budgets",
          description:
            "Agreed upfront service fees with no unexpected charges outside the defined scope.",
        },
      ],
    },
    faq: {
      badge: "FAQ",
      title: "Frequently asked questions",
      items: [
        {
          q: "Is NOVA Global a Private Employment Agency (İŞKUR ÖİB)?",
          a: "No. NOVA Global does not operate as an employment agency or mediate job placements under Turkish Law No. 4904. Our services are limited to defined-scope hotel and factory operations delivered by our own teams and document advisory for permits, visas, and grants.",
        },
        {
          q: "How are hotel dining, cleaning, and factory operations managed?",
          a: "Scope is defined in writing based on seasonal or production schedules. Services are carried out under an independent service contract by NOVA Global's own team and dedicated on-site supervisor.",
        },
        {
          q: "What does work permit, residence permit, and student visa advisory include?",
          a: "It covers document checklist verification, file organization, and official appointment guidance. Final approval authority rests solely with the relevant consulates, the Presidency of Migration Management, and the Ministry of Labor; no approval guarantee, job placement, or legal representation is provided.",
        },
        {
          q: "Which businesses qualify for SGK and KOSGEB grant advisory?",
          a: "We prepare eligibility assessments and official application files for hotels, industrial facilities, and service companies across Turkey.",
        },
        {
          q: "Which regions do you serve?",
          a: "Headquartered in Antalya, we serve hotels and facilities across Belek, Kundu, Lara, Kemer, Alanya, Antalya OIZ, and Aegean resorts.",
        },
        {
          q: "How quickly can we receive a proposal?",
          a: "We respond on the same business day and issue a written proposal within 24 hours once scope is confirmed.",
        },
      ],
    },
    whatsapp: {
      prefilledText:
        "Hello, I would like information about NOVA Global hotel/factory operations or permit advisory services.",
    },
    footer: {
      col1Title: "Services",
      col1Link1: "Hotel Dining & Banquet Operations",
      col1Link2: "Factory & Facility Operations",
      col1Link3: "Antalya Residence Permit Advisory",
      col1Link4: "Student Visa Advisory",
      col1Link5: "Work Permit File Advisory",
      col2Title: "Company",
      col2Link1: "Why NOVA Global?",
      col2Link2: "Workflow",
      col2Link3: "FAQ",
      col2Link4: "Contact & Proposals",
      col3Title: "Contact",
      col3Link1: "Request Proposal",
      col3Link2: "WhatsApp",
      col3Link3: "0507 087 17 89",
      col3Link4: "Email",
      col3Link5: "Instagram",
    },
  },
};
