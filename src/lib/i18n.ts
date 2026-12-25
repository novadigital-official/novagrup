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
      headline: "Otel ve İşletmeler İçin Operasyon Hizmetleri ve İzin Danışmanlığı",
      subheadline:
        "Otellerin ve tesislerin kat hizmetleri, temizlik, banket ve organizasyon operasyonlarını kendi saha ekibimizle yönetiyor; işletmeler ve bireyler için çalışma izni, ikamet ve öğrenci vizesi süreçlerini eksiksiz takip ediyoruz.",
      badge1: "Otel ve Tesis Saha Operasyonu",
      badge2: "Çalışma İzni, İkamet ve Öğrenci Vizesi",
      badge3: "Antalya ve Ege Bölgesi Genelinde Hizmet",
      primaryCta: "Teklif ve Bilgi Alın",
      secondaryCta: "Hizmetleri İnceleyin",
    },
    stats: {
      stat1Value: "Kendi Saha Ekibimiz",
      stat1Sub: "Kat hizmetleri, temizlik ve banket işlerinde başında duran saha sorumlusu.",
      stat2Value: "Resmi ve Faturalı",
      stat2Sub: "Tüm operasyon ve danışmanlık süreçleri hizmet sözleşmesi ve fatura ile yürütülür.",
      stat3Value: "Güncel Dosya Takibi",
      stat3Sub: "Çalışma izni, e-İkamet ve öğrenci vizesinde eksiksiz evrak ve randevu rehberliği.",
      stat4Value: "Antalya ve Ege Ağı",
      stat4Sub: "Belek, Kundu, Lara, Kemer, Alanya, Bodrum ve Marmaris hattında aktif destek.",
    },
    services: {
      badge: "Hizmet Alanları",
      title: "Hangi alanlarda destek veriyoruz?",
      subtitle:
        "Otel ve tesislerin günlük operasyon yükünü üstleniyor, resmi izin ve teşvik dosyalarını mevzuata uygun şekilde hazırlıyoruz.",
      ctaCard: "Bilgi ve Teklif Al",
      filters: [
        { id: "all" as ServiceCategory, label: "Tümü" },
        { id: "operations" as ServiceCategory, label: "Otel ve Tesis Operasyonu" },
        { id: "advisory" as ServiceCategory, label: "İzin ve Teşvik Danışmanlığı" },
      ],
      departments: [
        {
          key: "housekeeping",
          category: "operations" as ServiceCategory,
          tag: "Otel ve Tesis Operasyonu",
          title: "Kat Hizmetleri ve Genel Alan Temizliği",
          description:
            "Otel odaları, lobi, ortak alanlar ve kurumsal tesislerde kendi ekipmanımız, ekibimiz ve saha sorumlumuzla sezonluk veya yıllık temizlik operasyonu.",
        },
        {
          key: "fb_service",
          category: "operations" as ServiceCategory,
          tag: "Otel ve Tesis Operasyonu",
          title: "Banket, Gala ve Salon Servis Operasyonu",
          description:
            "Otel davetleri, kurumsal gala geceleri ve yoğun sezon banketlerinde salon kurulumu, servis akışı ve operasyon yönetiminin tek elden yürütülmesi.",
        },
        {
          key: "work_permit",
          category: "advisory" as ServiceCategory,
          tag: "6735 Dosya Danışmanlığı",
          title: "Çalışma İzni Dosya ve Süreç Danışmanlığı",
          description:
            "İşletmelerin mevcut yabancı çalışanları için ilk başvuru ve süre uzatma evrak kontrolü, kriter incelemesi ve resmi sistem başvuru hazırlığı.",
        },
        {
          key: "permit_visa_advisory",
          category: "advisory" as ServiceCategory,
          tag: "İkamet ve Vize Danışmanlığı",
          title: "İkamet İzni ve Öğrenci Vizesi Danışmanlığı",
          description:
            "Antalya kısa dönem ve öğrenci ikamet izni (e-İkamet) dosyaları ile yurt dışı üniversite ve dil okulu öğrenci vizesi başvuru rehberliği.",
        },
        {
          key: "congress_events",
          category: "operations" as ServiceCategory,
          tag: "Kurumsal Organizasyon",
          title: "Kongre, Fuar ve Kurumsal Etkinlik Yönetimi",
          description:
            "ANFAŞ, Antalya Expo ve kongre otellerinde kayıt masası, akreditasyon, yönlendirme ve baştan sona etkinlik saha koordinasyonu.",
        },
        {
          key: "government_incentives",
          category: "advisory" as ServiceCategory,
          tag: "Kurumsal Danışmanlık",
          title: "SGK Teşvikleri ve KOSGEB Danışmanlığı",
          description:
            "İşletmenizin SGK prim teşvikleri, KOSGEB destekleri ve Ticaret Bakanlığı fuar/ihracat destekleri için uygunluk analizi ve dosya takibi.",
        },
      ],
    },
    workflow: {
      badge: "Çalışma Süreci",
      title: "Nasıl ilerliyoruz?",
      subtitle:
        "İlk görüşmeden teslimata kadar kapsam, takvim ve maliyet en başta netleştirilir.",
      steps: [
        {
          number: "01",
          title: "İhtiyaç ve Kapsam Görüşmesi",
          description:
            "Tesisinizin sezonluk operasyon kapsamını veya izin/vize dosya durumunu yüz yüze ya da telefonla netleştiriyoruz.",
        },
        {
          number: "02",
          title: "Net Plan ve Teklif",
          description:
            "Yapılacak iş kalemlerini, saha düzenini veya gerekli evrak listesini ve toplam hizmet bedelini yazılı paylaşıyoruz.",
        },
        {
          number: "03",
          title: "Ekip ve Dosya Hazırlığı",
          description:
            "Tesis operasyonlarında saha ekibimizi ve sorumlumuzu planlıyor; izin/vize süreçlerinde başvuru dosyasını eksiksiz hazırlıyoruz.",
        },
        {
          number: "04",
          title: "Saha Takibi ve Teslimat",
          description:
            "Süreç boyunca tek yetkili muhatapla düzenli kontrol, raporlama ve faturalı hizmet sunuyoruz.",
        },
      ],
    },
    whyUs: {
      badge: "Çalışma Prensiplerimiz",
      title: "Neden NOVA Global?",
      subtitle:
        "Otel yönetimlerinin ve başvuru sahiplerinin sahada karşılaştığı aksaklıkları önleyen düzenli işleyiş.",
      advantages: [
        {
          title: "Tek Muhatap, Hızlı Çözüm",
          description:
            "Operasyon veya dosya sürecinizde doğrudan ulaşabileceğiniz sabit bir proje sorumlusu atanır.",
        },
        {
          title: "Sezon Dinamiklerine Hakimiyet",
          description:
            "Antalya, Belek, Kundu, Kemer, Alanya ve Ege otellerinin yüksek sezon temposunu ve standartlarını biliyoruz.",
        },
        {
          title: "Mevzuata Uygun Resmi İşleyiş",
          description:
            "Hem tesis hizmet alımlarında hem de 6458 ve 6735 kapsamındaki dosya danışmanlıklarında yasal sınırlara tam uyum.",
        },
        {
          title: "Önceden Belli Bütçe",
          description:
            "İşe başlamadan önce mutabık kalınan bedel üzerinden ilerlenir; sonradan çıkan sürpriz masraf olmaz.",
        },
      ],
    },
    faq: {
      badge: "Sık Sorulanlar",
      title: "Sık sorulan sorular",
      items: [
        {
          q: "NOVA Global bir Özel İstihdam Bürosu mudur veya işçi aracılığı yapar mı?",
          a: "Hayır. NOVA Global, 4904 sayılı Kanun kapsamında Özel İstihdam Bürosu değildir; iş arayanlara iş bulma veya işverenlere işçi aracılığı faaliyeti yürütmez. Faaliyetlerimiz kendi saha ekibimizle üstlendiğimiz otel/tesis operasyon hizmetleri (kat hizmetleri, temizlik, banket, kongre) ile izin, vize ve teşvik dosya danışmanlığı ile sınırlıdır.",
        },
        {
          q: "Otel kat hizmetleri ve tesis operasyon hizmeti nasıl yürütülür?",
          a: "Otel veya tesisin oda sayısı, genel alan metrajı ve sezon yoğunluğuna göre hizmet kapsamı belirlenir. Temizlik ve operasyon süreci, NOVA Global'in kendi saha ekibi, ekipmanı ve sabit saha sorumlusu ile hizmet alımı sözleşmesi kapsamında yürütülür ve faturalandırılır.",
        },
        {
          q: "Çalışma izni, ikamet izni ve öğrenci vizesi danışmanlığı neleri kapsar?",
          a: "Başvuru türüne göre gerekli evrak listesinin çıkarılması, dosya düzeninin kontrolü ve resmi randevu sürecinde rehberlik hizmetini kapsar. Nihai değerlendirme ve onay yetkisi yalnızca ilgili konsolosluklara, Göç İdaresi Başkanlığı'na ve Çalışma ve Sosyal Güvenlik Bakanlığı'na aittir; onay garantisi, iş bulma aracılığı veya avukatlık temsili sunulmaz.",
        },
        {
          q: "Devlet teşvikleri ve SGK / KOSGEB danışmanlığı hangi alanları kapsar?",
          a: "İşletmenizin yararlanabileceği SGK prim teşvikleri, KOSGEB destek programları ve Ticaret Bakanlığı fuar/ihracat destekleri analiz edilir, resmi başvuru dosyaları hazırlanıp takip edilir.",
        },
        {
          q: "Hangi bölgelerde hizmet veriyorsunuz?",
          a: "Merkezimiz Antalya olmak üzere Belek, Kundu, Lara, Kemer, Manavgat, Alanya ve Ege bölgesindeki (Bodrum, Marmaris, Fethiye) otel ve işletmelere hizmet veriyoruz.",
        },
        {
          q: "Ne kadar sürede dönüş ve teklif alabiliriz?",
          a: "Form, telefon veya WhatsApp üzerinden talebinizi ilettiğinizde aynı iş günü içinde dönüş yapıyor, kapsam netleştikten sonra 24 saat içinde yazılı teklif sunuyoruz.",
        },
      ],
    },
    whatsapp: {
      prefilledText:
        "Merhaba, NOVA Global otel operasyon hizmetleri veya izin/vize danışmanlığı hakkında bilgi almak istiyorum.",
    },
    footer: {
      col1Title: "Hizmetler",
      col1Link1: "Kat Hizmetleri ve Tesis Temizliği",
      col1Link2: "Banket ve Kongre Operasyonu",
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
      headline: "Hotel Operations Services and Permit Advisory for Enterprises",
      subheadline:
        "We manage housekeeping, facility cleaning, banquet, and congress operations with our own field teams, and guide businesses and individuals through work permit, residence permit, and student visa documentation.",
      badge1: "Hotel & Facility Field Operations",
      badge2: "Work Permit, Residence & Student Visa",
      badge3: "Serving Antalya & the Aegean Coast",
      primaryCta: "Request a Consultation",
      secondaryCta: "Explore Services",
    },
    stats: {
      stat1Value: "Dedicated Field Teams",
      stat1Sub: "On-site supervisors overseeing housekeeping, facility, and banquet delivery.",
      stat2Value: "Contracted & Invoiced",
      stat2Sub: "All operational services and advisory engagements are backed by formal contracts.",
      stat3Value: "Compliant Documentation",
      stat3Sub: "Up-to-date document preparation for work permits, e-Ikamet, and student visas.",
      stat4Value: "Antalya & Aegean",
      stat4Sub: "Active field coordination across Belek, Kundu, Lara, Kemer, Alanya, and Bodrum.",
    },
    services: {
      badge: "Service Areas",
      title: "How we support your operations",
      subtitle:
        "Hands-on hotel and facility operations alongside structured work permit, residence, visa, and grant documentation.",
      ctaCard: "Request Information",
      filters: [
        { id: "all" as ServiceCategory, label: "All" },
        { id: "operations" as ServiceCategory, label: "Hotel & Facility Operations" },
        { id: "advisory" as ServiceCategory, label: "Permit & Grant Advisory" },
      ],
      departments: [
        {
          key: "housekeeping",
          category: "operations" as ServiceCategory,
          tag: "Hotel & Facility Operations",
          title: "Housekeeping & Facility Cleaning Operations",
          description:
            "Seasonal and year-round room and common-area cleaning delivered with our own equipment, staff, and on-site supervisors.",
        },
        {
          key: "fb_service",
          category: "operations" as ServiceCategory,
          tag: "Hotel & Facility Operations",
          title: "Banquet, Gala & Dining Operations",
          description:
            "End-to-end hall setup, banquet coordination, and event service execution for luxury hotels and corporate galas.",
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
          category: "operations" as ServiceCategory,
          tag: "Corporate Events",
          title: "Congress, Fair & Event Management",
          description:
            "Registration desks, accreditation, guest guidance, and on-site coordination for ANFAS and resort congress centers.",
        },
        {
          key: "government_incentives",
          category: "advisory" as ServiceCategory,
          tag: "Corporate Advisory",
          title: "SGK Incentives & KOSGEB Advisory",
          description:
            "Eligibility analysis and documentation follow-up for SGK payroll incentives, KOSGEB programs, and trade fair grants.",
        },
      ],
    },
    workflow: {
      badge: "Workflow",
      title: "How we work",
      subtitle:
        "Scope, schedule, and pricing are clarified upfront before any project begins.",
      steps: [
        {
          number: "01",
          title: "Scope Briefing",
          description:
            "We review your hotel operational scope or permit/visa documentation needs via an on-site or phone call.",
        },
        {
          number: "02",
          title: "Clear Plan & Proposal",
          description:
            "We provide a written outline of deliverables, checklist items, and total service fees.",
        },
        {
          number: "03",
          title: "Team & File Preparation",
          description:
            "Our field supervisors organize operational deployment, or our advisors assemble complete application files.",
        },
        {
          number: "04",
          title: "Execution & Follow-Up",
          description:
            "Ongoing single-point accountability, quality control, and fully invoiced delivery.",
        },
      ],
    },
    whyUs: {
      badge: "Our Standards",
      title: "Why NOVA Global?",
      subtitle:
        "Reliable field execution and compliant documentation built for hospitality and corporate teams.",
      advantages: [
        {
          title: "Single Point of Contact",
          description:
            "One dedicated coordinator oversees every operational contract or advisory file.",
        },
        {
          title: "Hospitality Season Experience",
          description:
            "Deep familiarity with peak-season demands across Antalya, Belek, Kemer, Alanya, and Aegean resorts.",
        },
        {
          title: "Full Regulatory Compliance",
          description:
            "Strict adherence to Turkish service contracting standards and Laws 6458 and 6735.",
        },
        {
          title: "Transparent Pricing",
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
          a: "No. NOVA Global does not operate as an employment agency or mediate job placements under Turkish Law No. 4904. Our services are limited to defined-scope hotel/facility operations delivered by our own teams and document advisory for permits, visas, and grants.",
        },
        {
          q: "How are hotel housekeeping and facility operations managed?",
          a: "Scope is defined by room count, common areas, and seasonal schedule. Services are carried out under a service contract by NOVA Global's own team, equipment, and dedicated on-site supervisor.",
        },
        {
          q: "What does work permit, residence permit, and student visa advisory include?",
          a: "It covers document checklist verification, file organization, and official appointment guidance. Final approval authority rests solely with the relevant consulates, the Presidency of Migration Management, and the Ministry of Labor; no approval guarantee, job placement, or legal representation is provided.",
        },
        {
          q: "Which government grant programs do you advise on?",
          a: "We prepare eligibility assessments and official application files for SGK incentives, KOSGEB grants, and Ministry of Trade export and fair supports.",
        },
        {
          q: "Which regions do you serve?",
          a: "Headquartered in Antalya, we serve hotels and enterprises across Belek, Kundu, Lara, Kemer, Manavgat, Alanya, and Aegean resorts.",
        },
        {
          q: "How quickly can we receive a proposal?",
          a: "We respond on the same business day and issue a written proposal within 24 hours once scope is confirmed.",
        },
      ],
    },
    whatsapp: {
      prefilledText:
        "Hello, I would like information about NOVA Global hotel operations or permit advisory services.",
    },
    footer: {
      col1Title: "Services",
      col1Link1: "Housekeeping & Facility Cleaning",
      col1Link2: "Banquet & Congress Operations",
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
