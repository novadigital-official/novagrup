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
      eyebrow: "NOVA GLOBAL · ANTALYA VE EGE",
      headline: "Otel Restoran, Fabrika Operasyonları ve İzin Danışmanlığı",
      subheadline:
        "Antalya ve Ege otellerinde restoran servisi, banket ve kat hizmetlerini; fabrika ve paketleme tesislerinde yardımcı saha operasyonlarını kendi ekibimizle yürütüyoruz. İşletmeler ve bireyler için çalışma izni, Antalya ikamet izni ve öğrenci vizesi dosyalarını baştan sona hazırlıyoruz.",
      badge1: "Otel Restoran, Banket ve Kat Hizmetleri",
      badge2: "Fabrika, Paketleme ve Depo Operasyonu",
      badge3: "Çalışma İzni, e-İkamet ve Öğrenci Vizesi",
      primaryCta: "Ücretsiz Ön Görüşme ve Teklif",
      secondaryCta: "Hizmetleri İnceleyin",
    },
    stats: {
      stat1Value: "Kendi Saha Ekibimiz",
      stat1Sub: "Otel restoranı, kat hizmetleri ve fabrika hattında başında duran sabit saha sorumlusu.",
      stat2Value: "Sözleşmeli ve Faturalı",
      stat2Sub: "Tüm hizmet alımı ve danışmanlık işleri yazılı kapsam ve resmi fatura ile yürütülür.",
      stat3Value: "İzin ve Vize Dosya Takibi",
      stat3Sub: "6735 çalışma izni, Antalya e-İkamet ve yurt dışı öğrenci vizesinde eksiksiz evrak hazırlığı.",
      stat4Value: "Antalya ve Ege Geneli",
      stat4Sub: "Belek, Kundu, Lara, Kemer, Manavgat, Alanya, Antalya OSB ve Ege otellerinde aktif destek.",
    },
    services: {
      badge: "Hizmet Alanlarımız",
      title: "İşletmelere ve bireylere nasıl destek oluyoruz?",
      subtitle:
        "Her hizmet kalemimiz açık kapsam, net bütçe ve yasal mevzuata tam uyumla yürütülür. İhtiyacınıza uygun alanı seçip aynı gün teklif alabilirsiniz.",
      ctaCard: "Bu hizmet için teklif al",
      filters: [
        { id: "all" as ServiceCategory, label: "Tüm Hizmetler (6)" },
        { id: "operations" as ServiceCategory, label: "Otel ve Fabrika Operasyonu" },
        { id: "advisory" as ServiceCategory, label: "İzin, Vize ve Teşvik" },
      ],
      departments: [
        {
          key: "fb_service",
          category: "operations" as ServiceCategory,
          tag: "Otel Restoran & Banket",
          title: "Otel Restoran, Servis ve Banket Operasyonu",
          description:
            "5 yıldızlı otellerin açık büfe, alakart restoran ve gala davetlerinde masa düzeni, servis akışı ve salon koordinasyonunu kendi saha ekibimizle yürütüyoruz.",
          highlights: [
            "Kahvaltı, öğle ve akşam restoran servis düzeni",
            "Gala, düğün ve kongre banket operasyonu",
            "Sabit saha sorumlusu ile günlük kalite takibi",
          ],
        },
        {
          key: "factory_ops",
          category: "operations" as ServiceCategory,
          tag: "Fabrika & Üretim",
          title: "Fabrika, Paketleme ve Depo Saha Operasyonu",
          description:
            "Antalya OSB ve sanayi tesislerinde paketleme, etiketleme ve yardımcı tesis operasyonlarını bağımsız hizmet alımı sözleşmesiyle kendi ekibimizle üstleniyoruz.",
          highlights: [
            "Paketleme, ayrıştırma ve hat destek operasyonu",
            "Vardiya programına uyumlu saha koordinasyonu",
            "Resmi sözleşmeli ve faturalı kurumsal hizmet",
          ],
        },
        {
          key: "housekeeping",
          category: "operations" as ServiceCategory,
          tag: "Kat Hizmetleri",
          title: "Otel Kat Hizmetleri ve Genel Alan Temizliği",
          description:
            "Otel misafir odaları, lobi, SPA ve ortak alanların günlük ve sezonluk hijyen operasyonunu kendi ekipmanımız ve saha sorumlumuzla yönetiyoruz.",
          highlights: [
            "Oda hazırlığı, lobi ve ortak alan hijyeni",
            "Sezon açılışı detaylı temizlik ve günlük bakım",
            "Otel hijyen standartlarına uygun düzenli kontrol",
          ],
        },
        {
          key: "work_permit",
          category: "advisory" as ServiceCategory,
          tag: "6735 Çalışma İzni",
          title: "Çalışma İzni Dosya ve Süreç Danışmanlığı",
          description:
            "İşverenlerin mevcut yabancı çalışanları için Çalışma ve Sosyal Güvenlik Bakanlığı kriter incelemesi, ilk başvuru ve süre uzatma dosya hazırlığı sunuyoruz.",
          highlights: [
            "6735 sayılı Kanun işyeri kriter ve kota analizi",
            "Yurt içi, yurt dışı ilk başvuru ve uzatma dosyası",
            "e-İzin sistemi başvuru ve evrak kontrol rehberliği",
          ],
        },
        {
          key: "permit_visa_advisory",
          category: "advisory" as ServiceCategory,
          tag: "İkamet & Öğrenci Vizesi",
          title: "Antalya İkamet İzni ve Öğrenci Vizesi Danışmanlığı",
          description:
            "Antalya kısa dönem, öğrenci ve aile ikamet izni (e-İkamet) başvuruları ile yurt dışı üniversite ve dil okulu öğrenci vizesi dosya hazırlığında birebir rehberlik veriyoruz.",
          highlights: [
            "e-İkamet form düzeni ve randevu dosya kontrolü",
            "Yurt dışı üniversite ve dil okulu vize evrak listesi",
            "Niyet mektubu, finansal belge ve randevu hazırlığı",
          ],
        },
        {
          key: "congress_events",
          category: "advisory" as ServiceCategory,
          tag: "Kongre & Teşvik",
          title: "Kongre Organizasyonu, SGK ve KOSGEB Teşvikleri",
          description:
            "ANFAŞ ve kongre otellerinde etkinlik saha yönetimi ile işletmelerin yararlanabileceği SGK prim teşviki, KOSGEB ve fuar destekleri dosya takibini yapıyoruz.",
          highlights: [
            "Kongre ve fuarlarda kayıt, karşılama ve salon düzeni",
            "SGK işveren prim teşviki uygunluk analizi",
            "KOSGEB ve Ticaret Bakanlığı destek dosya hazırlığı",
          ],
        },
      ],
    },
    workflow: {
      badge: "4 Adımda İşleyiş",
      title: "Süreç nasıl ilerliyor?",
      subtitle:
        "İlk görüşmeden teslimata kadar kapsam, evrak listesi, takvim ve maliyet en başta yazılı olarak netleşir.",
      steps: [
        {
          number: "01",
          title: "Ücretsiz Ön Görüşme",
          description:
            "Otel, fabrika veya tesisinizin iş kapsamını ya da ikamet, vize ve çalışma izni durumunuzu telefonla veya Antalya ofisimizde değerlendiriyoruz.",
        },
        {
          number: "02",
          title: "Yazılı Kapsam ve Teklif",
          description:
            "Operasyon planını veya resmi başvuru evrak listesini ve net hizmet bedelini sürpriz kalem olmadan yazılı paylaşıyoruz.",
        },
        {
          number: "03",
          title: "Ekip veya Dosya Hazırlığı",
          description:
            "Tesis hizmetlerinde kendi saha ekibimizi ve sorumlumuzu planlıyor; izin ve vize danışmanlığında başvuru dosyanızı eksiksiz derliyoruz.",
        },
        {
          number: "04",
          title: "Düzenli Takip ve Fatura",
          description:
            "Süreç boyunca sabit tek yetkili muhatapla düzenli kontrol, bilgilendirme ve resmi faturalı teslimat sağlıyoruz.",
        },
      ],
    },
    whyUs: {
      badge: "Neden NOVA Global?",
      title: "Sahada ve dosyada hata payını sıfıra indiren düzen",
      subtitle:
        "Antalya'daki turizm ve sanayi işletmelerinin gerçek saha ihtiyaçlarını biliyor; tüm operasyon ve dosya süreçlerini yasal zeminde yürütüyoruz.",
      advantages: [
        {
          title: "Tek Yetkili Muhatap",
          description:
            "Hem saha operasyonlarında hem de izin/vize dosyalarında doğrudan ulaşabileceğiniz sabit bir proje sorumlunuz olur.",
        },
        {
          title: "Antalya Merkezli Hızlı Müdahale",
          description:
            "Kepez merkez ofisimizden Belek, Kundu, Lara, Kemer, Alanya, Antalya OSB ve Ege hattına aynı gün saha desteği veriyoruz.",
        },
        {
          title: "4904, 6458 ve 6735 Tam Uyum",
          description:
            "Hizmet alımı sözleşmelerinde ve izin/vize dosya danışmanlığında tüm resmi mevzuata ve yasal sınırlara eksiksiz uyuyoruz.",
        },
        {
          title: "Şeffaf ve Önceden Belli Bütçe",
          description:
            "İşe başlamadan önce kararlaştırılan tutar dışında gizli ücret çıkarılmaz; tüm hizmetler resmi fatura ile belgelenir.",
        },
      ],
    },
    faq: {
      badge: "Merak Edilenler",
      title: "Sık sorulan sorular",
      items: [
        {
          q: "NOVA Global bir Özel İstihdam Bürosu mudur veya işçi aracılığı yapar mı?",
          a: "Hayır. NOVA Global, 4904 sayılı Kanun kapsamında Özel İstihdam Bürosu değildir; iş arayanlara iş bulma veya işverenlere işçi aracılığı faaliyeti yürütmez. Faaliyetlerimiz kendi saha ekibimiz ve sorumlumuzla üstlendiğimiz otel ve fabrika operasyon hizmetleri (hizmet alımı) ile çalışma izni, ikamet izni, öğrenci vizesi ve devlet teşvikleri dosya danışmanlığı ile sınırlıdır.",
        },
        {
          q: "Otel restoran servisi, kat hizmetleri ve fabrika saha operasyonu nasıl yürütülür?",
          a: "İşletmenin sezon veya vardiya programına göre yapılacak iş kalemleri yazılı sözleşmeyle netleştirilir. Operasyon, NOVA Global'in kendi saha ekibi ve başında duran sabit saha sorumlusu tarafından bağımsız hizmet alımı modeliyle yürütülür ve resmi fatura ile belgelenir.",
        },
        {
          q: "Antalya ikamet izni (oturma izni) ve öğrenci vizesi danışmanlığı neleri kapsar?",
          a: "Kısa dönem, öğrenci ve aile ikamet izni (e-İkamet) ile yurt dışı üniversite/dil okulu öğrenci vizesi başvurularında güncel evrak listesinin çıkarılması, dosya düzeninin kontrolü ve randevu sürecinde rehberlik sağlanır. Nihai değerlendirme ve onay yetkisi yalnızca ilgili konsolosluklara ve Göç İdaresi Başkanlığı'na aittir; onay garantisi veya avukatlık temsili sunulmaz.",
        },
        {
          q: "Çalışma izni dosya danışmanlığında hangi aşamaları takip ediyorsunuz?",
          a: "6735 sayılı Uluslararası İşgücü Kanunu kapsamında işyerinin mevcut yabancı çalışanları için istihdam ve ödenmiş sermaye kriterlerinin ön kontrolü, ilk başvuru veya süre uzatma evraklarının hazırlanması ve e-İzin sistemine uygun dosya düzeni konusunda rehberlik sunuyoruz. Nihai karar yetkisi Çalışma ve Sosyal Güvenlik Bakanlığı'na aittir.",
        },
        {
          q: "Hangi il ve ilçelerde hizmet veriyorsunuz?",
          a: "Merkez ofisimiz Antalya Kepez'dedir. Saha operasyonlarında Antalya Merkez, Belek, Kundu, Lara, Kemer, Manavgat, Alanya, Antalya Organize Sanayi Bölgesi (OSB) ile Ege'de Bodrum, Marmaris ve Fethiye'ye hizmet veriyoruz. İzin, vize ve teşvik dosya danışmanlığında Türkiye geneli çevrimiçi ve yüz yüze destek sağlıyoruz.",
        },
        {
          q: "Teklif ve ön değerlendirme için ne kadar bekleriz?",
          a: "Form, telefon (0507 087 17 89) veya WhatsApp üzerinden ulaştığınızda aynı iş günü içinde dönüş yapıyor; kapsam netleştikten sonra en geç 24 saat içinde yazılı teklif iletiyoruz.",
        },
      ],
    },
    whatsapp: {
      prefilledText:
        "Merhaba, NOVA Global otel/fabrika operasyon hizmetleri veya çalışma izni, ikamet ve öğrenci vizesi danışmanlığı hakkında bilgi almak istiyorum.",
    },
    footer: {
      col1Title: "Hizmetler",
      col1Link1: "Otel Restoran ve Banket Operasyonu",
      col1Link2: "Fabrika ve Depo Saha Operasyonu",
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
      eyebrow: "NOVA GLOBAL · ANTALYA & AEGEAN",
      headline: "Hotel Restaurant, Factory Operations and Permit Advisory",
      subheadline:
        "We run hotel restaurant service, banquet, and housekeeping operations across Antalya and the Aegean alongside industrial packaging and facility support with our own field teams, and guide businesses and individuals through work permit, Antalya residence permit, and student visa documentation.",
      badge1: "Hotel Restaurant, Banquet & Housekeeping",
      badge2: "Factory, Packaging & Facility Operations",
      badge3: "Work Permit, e-Ikamet & Student Visa",
      primaryCta: "Request Free Consultation",
      secondaryCta: "Explore Services",
    },
    stats: {
      stat1Value: "Dedicated Field Teams",
      stat1Sub: "On-site supervisors overseeing restaurant service, housekeeping, and industrial lines.",
      stat2Value: "Contracted & Invoiced",
      stat2Sub: "Every operational engagement and advisory file is covered by formal written agreements.",
      stat3Value: "Permit & Visa Files",
      stat3Sub: "Compliant documentation for Law 6735 work permits, Antalya e-Ikamet, and student visas.",
      stat4Value: "Antalya & Aegean Coast",
      stat4Sub: "Active field support across Belek, Kundu, Lara, Kemer, Alanya, Antalya OIZ, and Bodrum.",
    },
    services: {
      badge: "Service Areas",
      title: "How we support businesses and applicants",
      subtitle:
        "Clear scope, transparent pricing, and full regulatory compliance across every operational and advisory line.",
      ctaCard: "Request proposal for this service",
      filters: [
        { id: "all" as ServiceCategory, label: "All Services (6)" },
        { id: "operations" as ServiceCategory, label: "Hotel & Factory Operations" },
        { id: "advisory" as ServiceCategory, label: "Permit, Visa & Grants" },
      ],
      departments: [
        {
          key: "fb_service",
          category: "operations" as ServiceCategory,
          tag: "Hotel Dining & Banquet",
          title: "Hotel Restaurant, Dining & Banquet Operations",
          description:
            "End-to-end buffet, a-la-carte restaurant service, and gala banquet coordination delivered by our own supervised hospitality teams.",
          highlights: [
            "Breakfast, lunch, and dinner restaurant table flow",
            "Gala, wedding, and congress banquet operations",
            "Dedicated on-site supervisor with daily quality checks",
          ],
        },
        {
          key: "factory_ops",
          category: "operations" as ServiceCategory,
          tag: "Factory & Production",
          title: "Factory, Packaging & Warehouse Operations",
          description:
            "Packaging, sorting, and auxiliary industrial floor operations in Antalya OIZ and plants managed under formal service contracts.",
          highlights: [
            "Packaging, sorting, and line support operations",
            "Shift-aligned industrial floor coordination",
            "Contracted and fully invoiced corporate service",
          ],
        },
        {
          key: "housekeeping",
          category: "operations" as ServiceCategory,
          tag: "Housekeeping",
          title: "Hotel Housekeeping & Facility Cleaning",
          description:
            "Daily and seasonal room, lobby, SPA, and common-area cleaning managed with our own equipment and on-site supervisors.",
          highlights: [
            "Guest room readiness, lobby, and common-area hygiene",
            "Pre-season deep cleaning and daily maintenance",
            "Consistent supervision matched to 5-star hotel standards",
          ],
        },
        {
          key: "work_permit",
          category: "advisory" as ServiceCategory,
          tag: "Law 6735 Work Permit",
          title: "Work Permit File & Process Advisory",
          description:
            "Ministry of Labor eligibility review, document verification, and application file preparation for employers' existing foreign staff.",
          highlights: [
            "Law 6735 workplace criteria and quota pre-check",
            "Initial domestic/abroad and renewal file preparation",
            "e-Permit portal filing guidance and document review",
          ],
        },
        {
          key: "permit_visa_advisory",
          category: "advisory" as ServiceCategory,
          tag: "Residence & Student Visa",
          title: "Antalya Residence Permit & Student Visa Advisory",
          description:
            "One-on-one file preparation guidance for Antalya short-term, student, and family e-Ikamet permits and abroad university/language student visas.",
          highlights: [
            "e-Ikamet form accuracy and appointment file review",
            "Abroad university and language school visa checklists",
            "Statement of purpose, financial docs, and appointment prep",
          ],
        },
        {
          key: "congress_events",
          category: "advisory" as ServiceCategory,
          tag: "Congress & Grants",
          title: "Congress Management, SGK & KOSGEB Grants",
          description:
            "On-site coordination for ANFAS and resort congresses alongside SGK payroll incentive and KOSGEB grant documentation.",
          highlights: [
            "Congress registration desks, hosting, and hall flow",
            "SGK employer payroll incentive eligibility review",
            "KOSGEB and Ministry of Trade grant file preparation",
          ],
        },
      ],
    },
    workflow: {
      badge: "4-Step Process",
      title: "How we work",
      subtitle:
        "Scope, checklist, schedule, and fees are put in writing before work starts.",
      steps: [
        {
          number: "01",
          title: "Free Initial Briefing",
          description:
            "We review your hotel or factory operational workload or your permit/visa case by phone or at our Antalya office.",
        },
        {
          number: "02",
          title: "Written Scope & Quote",
          description:
            "We deliver a clear written plan, document checklist, and fixed service fee with no hidden costs.",
        },
        {
          number: "03",
          title: "Team or File Setup",
          description:
            "We deploy our own supervised field team for operations, or assemble a complete application file for permits and visas.",
        },
        {
          number: "04",
          title: "Follow-Up & Invoicing",
          description:
            "A single accountable point of contact provides ongoing updates, quality checks, and fully invoiced delivery.",
        },
      ],
    },
    whyUs: {
      badge: "Why NOVA Global?",
      title: "Reliable execution on the floor and on paper",
      subtitle:
        "Built around real Antalya hospitality and industrial schedules with full legal compliance.",
      advantages: [
        {
          title: "Single Point of Contact",
          description:
            "One dedicated coordinator oversees every operational contract or advisory file directly.",
        },
        {
          title: "Fast Antalya-Based Support",
          description:
            "Same-day coordination from our Kepez headquarters across Antalya resorts, Antalya OIZ, and Aegean properties.",
        },
        {
          title: "Full Legal Compliance",
          description:
            "Strict adherence to Turkish Laws 4904, 6458, and 6735 across service contracts and permit advisory.",
        },
        {
          title: "Transparent Fixed Fees",
          description:
            "Agreed upfront pricing backed by formal corporate invoicing with zero surprise extras.",
        },
      ],
    },
    faq: {
      badge: "FAQ",
      title: "Frequently asked questions",
      items: [
        {
          q: "Is NOVA Global a Private Employment Agency (İŞKUR ÖİB)?",
          a: "No. NOVA Global does not operate as an employment agency or mediate job placements under Turkish Law No. 4904. Our services are strictly limited to hotel and factory operations delivered by our own teams under service contracts and document advisory for permits, visas, and grants.",
        },
        {
          q: "How are hotel dining, housekeeping, and factory operations managed?",
          a: "Scope is defined in writing based on seasonal or shift schedules. Services are carried out by NOVA Global's own team and on-site supervisor under an independent service contract with full corporate invoicing.",
        },
        {
          q: "What does Antalya residence permit and student visa advisory cover?",
          a: "It covers document checklist verification, file organization, and official appointment guidance for e-Ikamet and abroad student visas. Final approval authority rests solely with the relevant consulates and the Presidency of Migration Management; no approval guarantee or legal representation is provided.",
        },
        {
          q: "What stages do you support in work permit file advisory?",
          a: "Under Law 6735, we review employer workplace criteria and quotas, verify required initial or renewal documents for existing foreign staff, and organize files for the official e-Permit portal. Final decisions rest solely with the Ministry of Labor.",
        },
        {
          q: "Which regions do you serve?",
          a: "Headquartered in Antalya Kepez, we deliver field operations across Antalya, Belek, Kundu, Lara, Kemer, Manavgat, Alanya, Antalya OIZ, Bodrum, Marmaris, and Fethiye, and offer permit/visa advisory nationwide.",
        },
        {
          q: "How quickly can we get a quote?",
          a: "We respond the same business day via form, phone (0507 087 17 89), or WhatsApp, and send a written quote within 24 hours.",
        },
      ],
    },
    whatsapp: {
      prefilledText:
        "Hello, I would like information about NOVA Global hotel/factory operations or work permit, residence, and student visa advisory.",
    },
    footer: {
      col1Title: "Services",
      col1Link1: "Hotel Restaurant & Banquet Operations",
      col1Link2: "Factory & Warehouse Operations",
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
