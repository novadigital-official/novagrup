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
    overview: {
      eyebrow: "İki Ana Hizmet Kanalı",
      title: "İster işletmeniz için saha operasyonu, ister resmi izin dosyanız için birebir rehberlik.",
      subtitle:
        "Antalya merkezli ekibimizle otel ve fabrika sahasındaki günlük iş yükünü üstleniyor; çalışma izni, ikamet ve öğrenci vizesi başvurularında evrak sürecini hatasız yönetiyoruz.",
      track1Title: "Otel ve Fabrika İşletmeleri",
      track1Desc:
        "Restoran servisi, banket, kat hizmetleri, paketleme ve depo saha operasyonları ile 6735 çalışma izni ve SGK/KOSGEB teşvik dosyaları.",
      track1Cta: "Kurumsal hizmetleri incele",
      track2Title: "Bireysel Başvuru Sahipleri",
      track2Desc:
        "Antalya kısa dönem, öğrenci ve aile ikamet izni (e-İkamet) ile yurt dışı üniversite ve dil okulu öğrenci vizesi dosya hazırlığı.",
      track2Link1: "Antalya İkamet İzni",
      track2Link2: "Öğrenci Vizesi",
      photoCaptionLeft: "Fabrika ve Paketleme Saha Operasyonu",
      photoCaptionRight: "Antalya · OSB",
    },
    services: {
      badge: "Hizmetlerimiz",
      title: "Hangi alanda destek arıyorsunuz?",
      subtitle:
        "İhtiyacınız olan hizmeti seçip doğrudan teklif isteyebilir veya izin/vize sayfalarımızdan tüm evrak detaylarını inceleyebilirsiniz.",
      ctaCard: "Teklif Al",
      filters: [
        { id: "all" as ServiceCategory, label: "Tümü" },
        { id: "operations" as ServiceCategory, label: "Otel & Fabrika" },
        { id: "advisory" as ServiceCategory, label: "İzin, Vize & Teşvik" },
      ],
      departments: [
        {
          key: "fb_service",
          category: "operations" as ServiceCategory,
          tag: "Otel Operasyonu",
          title: "Otel Restoran, Servis ve Banket Operasyonu",
          description:
            "5 yıldızlı otellerin açık büfe, alakart restoran ve gala davetlerinde masa düzeni ve servis akışını kendi saha ekibimizle yönetiyoruz.",
        },
        {
          key: "factory_ops",
          category: "operations" as ServiceCategory,
          tag: "Fabrika & Üretim",
          title: "Fabrika, Paketleme ve Depo Saha Operasyonu",
          description:
            "Antalya OSB ve üretim tesislerinde paketleme, ayrıştırma ve vardiya uyumlu yardımcı saha hizmetlerini sözleşmeli olarak üstleniyoruz.",
        },
        {
          key: "housekeeping",
          category: "operations" as ServiceCategory,
          tag: "Kat Hizmetleri",
          title: "Otel Kat Hizmetleri ve Genel Alan Temizliği",
          description:
            "Misafir odaları, lobi, SPA ve ortak alanlarda kendi ekipmanımız ve sabit saha sorumlumuzla günlük ve sezonluk hijyen operasyonu.",
        },
        {
          key: "work_permit",
          category: "advisory" as ServiceCategory,
          tag: "6735 Çalışma İzni",
          title: "Çalışma İzni Dosya ve Süreç Danışmanlığı",
          description:
            "İşverenlerin mevcut yabancı çalışanları için 6735 kriter kontrolü, ilk başvuru, süre uzatma ve e-İzin dosya hazırlık rehberliği.",
        },
        {
          key: "permit_visa_advisory",
          category: "advisory" as ServiceCategory,
          tag: "İkamet & Vize",
          title: "Antalya İkamet İzni ve Öğrenci Vizesi",
          description:
            "Kısa dönem, öğrenci ve aile e-İkamet başvuruları ile yurt dışı üniversite ve dil okulu öğrenci vizesi dosya hazırlık danışmanlığı.",
        },
        {
          key: "congress_events",
          category: "advisory" as ServiceCategory,
          tag: "Kongre & Teşvik",
          title: "Kongre Organizasyonu, SGK ve KOSGEB",
          description:
            "ANFAŞ ve otel kongrelerinde salon koordinasyonu ile işletmelerin SGK prim teşviki, KOSGEB ve fuar destekleri dosya takibi.",
        },
      ],
    },
    workflow: {
      badge: "4 Adımda İşleyiş",
      title: "Bize ulaştıktan sonra süreç nasıl ilerliyor?",
      subtitle:
        "İlk görüşmeden teslimata kadar görev kapsamı, evrak listesi ve toplam bütçe işe başlamadan önce yazılı olarak netleşir.",
      steps: [
        {
          number: "01",
          title: "Ücretsiz Ön Görüşme",
          description:
            "Tesisinizin iş kapsamını veya izin/vize dosyanızı telefonla ya da Antalya Kepez ofisimizde dinleyip değerlendiriyoruz.",
        },
        {
          number: "02",
          title: "Yazılı Kapsam ve Teklif",
          description:
            "Saha planını veya resmi evrak listesini ve net hizmet bedelini sürpriz kalem olmadan 24 saat içinde paylaşıyoruz.",
        },
        {
          number: "03",
          title: "Ekip veya Dosya Kurulumu",
          description:
            "Operasyon işlerinde kendi saha ekibimizi ve sorumlumuzu planlıyor; danışmanlıkta başvuru dosyanızı eksiksiz derliyoruz.",
        },
        {
          number: "04",
          title: "Düzenli Takip ve Fatura",
          description:
            "Süreç boyunca sabit tek proje sorumlusuyla düzenli kontrol, bilgilendirme ve resmi faturalı teslimat sağlıyoruz.",
        },
      ],
    },
    whyUs: {
      badge: "Bölge Ağı ve Kurumsal Güvence",
      title: "Antalya merkez ofisimizden sahaya ve resmi kurumlara tek elden takip",
      subtitle:
        "Slogan değil somut işleyiş: açık adres, kayıtlı tüzel kişilik, yerel saha ağı ve güncel mevzuata tam uyum.",
      advantages: [
        {
          title: "Aktif Hizmet Bölgelerimiz",
          description:
            "Antalya Merkez, Belek, Kundu, Lara, Kemer, Manavgat, Alanya, Antalya OSB ile Ege’de Bodrum, Marmaris ve Fethiye (dosya danışmanlığı Türkiye geneli).",
        },
        {
          title: "Sabit Proje Sorumlusu",
          description:
            "Otel, fabrika veya bireysel dosya sürecinizde her aşamada doğrudan ulaşabileceğiniz tek yetkili iletişim kişisi.",
        },
        {
          title: "Kayıtlı Tüzel Kişilik ve Fatura",
          description:
            "NOVA Global Ltd. Şti. (MERSİS: 0632159982000001) çatısı altında yazılı sözleşme ve resmi faturalı çalışma düzeni.",
        },
        {
          title: "4904, 6458 ve 6735 Tam Uyum",
          description:
            "Bağımsız hizmet alımı sözleşmelerinde ve izin/vize dosya rehberliğinde yasal sınırlara ve resmi kurum kurallarına tam bağlılık.",
        },
      ],
    },
    faq: {
      badge: "Merak Edilenler",
      title: "Karar vermeden önce sık sorulanlar",
      sideNote: "Aradığınız yanıtı bulamadınız mı? Aynı gün bilgi almak için doğrudan arayabilirsiniz.",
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
    overview: {
      eyebrow: "Two Clear Service Tracks",
      title: "Field operations for enterprises, and structured permit guidance for applicants.",
      subtitle:
        "From our Antalya headquarters, we handle daily hotel and factory support operations and prepare compliant work permit, residence, and student visa files.",
      track1Title: "Hotels & Industrial Plants",
      track1Desc:
        "Restaurant service, banquet, housekeeping, packaging and warehouse operations alongside Law 6735 work permits and SGK/KOSGEB grants.",
      track1Cta: "Explore corporate services",
      track2Title: "Individual Applicants",
      track2Desc:
        "Antalya short-term, student, and family e-Ikamet residence permits as well as abroad university and language school student visas.",
      track2Link1: "Antalya Residence Permit",
      track2Link2: "Student Visa",
      photoCaptionLeft: "Factory & Packaging Floor Operations",
      photoCaptionRight: "Antalya · OIZ",
    },
    services: {
      badge: "Our Services",
      title: "Which service do you need?",
      subtitle:
        "Select a service below to request a same-day quote or open the dedicated guide pages for full document requirements.",
      ctaCard: "Request Quote",
      filters: [
        { id: "all" as ServiceCategory, label: "All" },
        { id: "operations" as ServiceCategory, label: "Hotel & Factory" },
        { id: "advisory" as ServiceCategory, label: "Permits, Visas & Grants" },
      ],
      departments: [
        {
          key: "fb_service",
          category: "operations" as ServiceCategory,
          tag: "Hotel Operations",
          title: "Hotel Restaurant, Dining & Banquet Operations",
          description:
            "End-to-end buffet, a-la-carte dining, and gala banquet service delivered by our own supervised hospitality teams.",
        },
        {
          key: "factory_ops",
          category: "operations" as ServiceCategory,
          tag: "Factory & Production",
          title: "Factory, Packaging & Warehouse Operations",
          description:
            "Contracted packaging, sorting, and shift-aligned auxiliary floor operations across Antalya OIZ and industrial plants.",
        },
        {
          key: "housekeeping",
          category: "operations" as ServiceCategory,
          tag: "Housekeeping",
          title: "Hotel Housekeeping & Facility Cleaning",
          description:
            "Daily and seasonal guest room, lobby, SPA, and common-area cleaning with our own equipment and on-site supervisors.",
        },
        {
          key: "work_permit",
          category: "advisory" as ServiceCategory,
          tag: "Law 6735 Work Permit",
          title: "Work Permit File & Process Advisory",
          description:
            "Law 6735 workplace criteria check, initial and renewal documentation, and e-Permit portal guidance for employers.",
        },
        {
          key: "permit_visa_advisory",
          category: "advisory" as ServiceCategory,
          tag: "Residence & Visa",
          title: "Antalya Residence Permit & Student Visa",
          description:
            "Structured file preparation for short-term, student, and family e-Ikamet permits and abroad university/language student visas.",
        },
        {
          key: "congress_events",
          category: "advisory" as ServiceCategory,
          tag: "Congress & Grants",
          title: "Congress Events, SGK & KOSGEB Grants",
          description:
            "On-site coordination for ANFAS and resort congresses alongside SGK payroll incentive and KOSGEB grant documentation.",
        },
      ],
    },
    workflow: {
      badge: "4-Step Process",
      title: "How we move from inquiry to delivery",
      subtitle:
        "Deliverables, checklists, and fixed pricing are confirmed in writing before any work begins.",
      steps: [
        {
          number: "01",
          title: "Free Initial Briefing",
          description:
            "We review your operational workload or permit/visa case by phone or at our Antalya Kepez office.",
        },
        {
          number: "02",
          title: "Written Scope & Quote",
          description:
            "We issue a clear operational plan or checklist with transparent pricing within 24 hours.",
        },
        {
          number: "03",
          title: "Team or File Setup",
          description:
            "We organize our own supervised field team for operations, or assemble your complete permit/visa application file.",
        },
        {
          number: "04",
          title: "Follow-Up & Invoicing",
          description:
            "One dedicated coordinator provides ongoing checks, updates, and fully invoiced delivery.",
        },
      ],
    },
    whyUs: {
      badge: "Regional Network & Accountability",
      title: "Single-point coordination from our Antalya office to the field",
      subtitle:
        "Concrete reliability: registered corporate entity, local field reach, and strict legal compliance.",
      advantages: [
        {
          title: "Active Service Regions",
          description:
            "Antalya Central, Belek, Kundu, Lara, Kemer, Manavgat, Alanya, Antalya OIZ, Bodrum, Marmaris, and Fethiye (advisory nationwide).",
        },
        {
          title: "Dedicated Coordinator",
          description:
            "One accountable contact overseeing every stage of your operational contract or application file.",
        },
        {
          title: "Registered Entity & Invoicing",
          description:
            "Operated under NOVA Global Ltd. Şti. (MERSİS: 0632159982000001) with formal written agreements and invoicing.",
        },
        {
          title: "Full Regulatory Compliance",
          description:
            "Strict adherence to Turkish Laws 4904, 6458, and 6735 across service contracts and permit advisory.",
        },
      ],
    },
    faq: {
      badge: "FAQ",
      title: "Frequently asked questions",
      sideNote: "Have a specific question? Call us directly for a same-day answer.",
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
