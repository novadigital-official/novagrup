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
      phone: "+90 507 087 17 89",
      ctaButton: "Teklif Alın",
      mobileCta: "Teklif Alın",
    },
    hero: {
      eyebrow: "NOVA GLOBAL",
      headline: "Antalya’da Saha Operasyonları ve Resmi İzin Danışmanlığı",
      subheadline:
        "NOVA Global iki ayrı uzmanlık biriminde hizmet verir: otel ve sanayi tesisleri için kendi ekibimizle yürüttüğümüz sözleşmeli saha operasyonları ile bireyler ve işletmeler için ikamet, çalışma izni ve öğrenci vizesi dosya danışmanlığı.",
      badge1: "Otel ve Fabrika Operasyonları",
      badge2: "Antalya İkamet İzni (e-İkamet)",
      badge3: "İşveren Çalışma İzni (6735)",
      badge4: "Yurt Dışı Öğrenci Vizesi",
      primaryCta: "Ücretsiz Ön Görüşme Alın",
      secondaryCta: "Hizmetleri İnceleyin",
    },
    overview: {
      eyebrow: "İki Uzmanlık Birimi",
      title: "İki ayrı uzmanlık birimi, tek kurumsal muhatap.",
      subtitle:
        "Antalya merkezli ekibimizle bir yanda işletmelerin sahadaki operasyon yükünü üstleniyor, diğer yanda ikamet, çalışma izni ve öğrenci vizesi başvuru dosyalarını mevzuata uygun hazırlıyoruz.",
      track1Title: "Saha ve Etkinlik Operasyonları",
      track1Desc:
        "5 yıldızlı otellerde restoran, banket, kat hizmetleri ve sahne şovları; Antalya OSB ve üretim tesislerinde paketleme ile depo saha operasyonları.",
      track1Cta: "Operasyon hizmetlerini gör",
      track2Title: "İzin ve Vize Dosya Danışmanlığı",
      track2Desc:
        "Antalya kısa dönem, öğrenci ve aile ikamet izni (e-İkamet), 6735 işveren çalışma izni ve yurt dışı üniversite veya dil okulu öğrenci vizesi dosya hazırlığı.",
      track2Link1: "İkamet İzni",
      track2Link2: "Öğrenci Vizesi",
      photoCaptionLeft: "Kurumsal Organizasyon ve Saha Koordinasyonu",
      photoCaptionRight: "Antalya",
    },
    services: {
      badge: "Hizmetlerimiz",
      title: "Hangi birimimizden destek arıyorsunuz?",
      subtitle:
        "İhtiyacınıza göre saha operasyonlarımızı veya izin ve vize rehberlerimizi inceleyebilir, aynı iş günü içinde ön değerlendirme alabilirsiniz.",
      ctaCard: "Teklif Al",
      filters: [
        { id: "all" as ServiceCategory, label: "Tümü" },
        { id: "operations" as ServiceCategory, label: "Saha & Etkinlik" },
        { id: "advisory" as ServiceCategory, label: "İzin & Vize Danışmanlığı" },
      ],
      departments: [
        {
          key: "fb_housekeeping",
          category: "operations" as ServiceCategory,
          title: "Otel Restoran, Banket ve Kat Hizmetleri",
          description:
            "5 yıldızlı otellerin açık büfe, alakart restoran, gala davetleri ve kat temizliği operasyonlarını kendi saha ekibimiz ve sorumlumuzla yönetiyoruz.",
        },
        {
          key: "factory_ops",
          category: "operations" as ServiceCategory,
          title: "Fabrika, Paketleme ve Depo Operasyonu",
          description:
            "Antalya OSB ve üretim tesislerinde paketleme, ayrıştırma ve vardiya uyumlu yardımcı saha operasyonlarını sözleşmeli olarak üstleniyoruz.",
        },
        {
          key: "animation_congress",
          category: "operations" as ServiceCategory,
          title: "Otel Animasyon, Sahne Şovları ve Kongre",
          description:
            "Resort otellerin akşam programları için profesyonel dans, akrobasi ve canlı müzik prodüksiyonu ile ANFAŞ ve otel kongre koordinasyonu.",
        },
        {
          key: "residence_permit",
          category: "advisory" as ServiceCategory,
          title: "Antalya İkamet İzni (e-İkamet)",
          description:
            "Kısa dönem, tapu, aile ve öğrenci ikamet izni ilk başvuru ile 60 günlük süre uzatma dosyalarının hazırlanması ve kapalı mahalle kontrolü.",
        },
        {
          key: "work_permit",
          category: "advisory" as ServiceCategory,
          title: "İşveren Çalışma İzni (6735)",
          description:
            "Mevcut yabancı çalışanlar ve şirket ortakları için 5 Türk çalışan ve mali kriter kontrolü, e-İzin dosya hazırlığı ve SGK/KOSGEB teşvik rehberliği.",
        },
        {
          key: "student_visa",
          category: "advisory" as ServiceCategory,
          title: "Yurt Dışı Öğrenci Vizesi",
          description:
            "Yurt dışı üniversite ve dil okulu başvuruları için kabul mektubu sonrası konsolosluk dosyası, finansal kanıt, niyet mektubu ve randevu hazırlığı.",
        },
      ],
    },
    workflow: {
      badge: "İşleyiş",
      title: "Süreç nasıl ilerliyor?",
      subtitle:
        "İlk görüşmeden teslimata kadar kapsam, evrak listesi ve hizmet bedeli işe başlamadan önce yazılı olarak netleşir.",
      steps: [
        {
          number: "01",
          title: "Ön Görüşme",
          description:
            "Tesisinizin iş kapsamını veya izin/vize durumunuzu telefon, WhatsApp ya da randevulu görüşmede değerlendiriyoruz.",
        },
        {
          number: "02",
          title: "Yazılı Plan ve Teklif",
          description:
            "Saha planını veya güncel evrak listesini ve net hizmet bedelini şeffaf kalemlerle aynı iş günü içinde paylaşıyoruz.",
        },
        {
          number: "03",
          title: "Ekip veya Dosya Hazırlığı",
          description:
            "Operasyonlarda kendi saha ekibimizi ve sorumlumuzu planlıyor; danışmanlıkta başvuru dosyanızı eksiksiz derliyoruz.",
        },
        {
          number: "04",
          title: "Takip ve Faturalı Teslim",
          description:
            "Süreç boyunca sabit tek proje sorumlusuyla düzenli bilgilendirme, kontrol ve resmi faturalı teslimat sağlıyoruz.",
        },
      ],
    },
    whyUs: {
      badge: "Kurumsal Güvence",
      title: "Antalya merkez ofisimizden sahaya ve başvuru süreçlerine tek elden takip",
      subtitle:
        "Kayıtlı tüzel kişilik, şeffaf sözleşme, yerel saha deneyimi ve güncel mevzuata uygun düzenli işleyiş.",
      advantages: [
        {
          title: "Antalya ve Ege Hizmet Ağı",
          description:
            "Antalya Merkez, Belek, Kundu, Lara, Kemer, Manavgat, Alanya, Antalya OSB ile Bodrum, Marmaris ve Fethiye; dosya danışmanlığında Türkiye geneli destek.",
        },
        {
          title: "Tek Yetkili Sorumlu",
          description:
            "Otel, fabrika veya bireysel izin/vize sürecinizde her aşamada doğrudan ulaşabileceğiniz sabit iletişim yetkilisi.",
        },
        {
          title: "Yazılı Sözleşme ve Fatura",
          description:
            "NOVA Global Ltd. Şti. çatısı altında net kapsamlı hizmet sözleşmesi ve resmi kurumsal faturalandırma.",
        },
        {
          title: "Güncel Mevzuat Takibi",
          description:
            "Antalya kapalı mahalle listesi, 6735 çalışma izni eşikleri ve konsolosluk evrak standartları doğrultusunda düzenli dosya hazırlığı.",
        },
      ],
    },
    faq: {
      badge: "Sık Sorulanlar",
      title: "Karar vermeden önce sık sorulanlar",
      sideNote: "Dosyanız veya tesisiniz için net bilgi almak isterseniz aynı iş günü içinde doğrudan arayabilirsiniz.",
      items: [
        {
          q: "Antalya ikamet izni (oturma izni) başvurusunda nelere dikkat edilmelidir?",
          a: "Antalya’da Konyaaltı (Liman, Hurma, Sarısu), Alanya (Mahmutlar, Kestel, Avsallar, Kargıcak), Muratpaşa (Topçular) ve Döşemealtı (AOSB 2-3. Kısım) mahalleleri yeni ikamet başvurularına kapalıdır. Göç İdaresi listeyi güncelleyebileceğinden kira kontratı veya başvuru öncesi adresin uygunluğu e-İkamet ve YİMER 157 üzerinden teyit edilmeli; pasaport geçerliliği, sağlık sigortası ve gelir belgeleri eksiksiz hazırlanmalıdır.",
        },
        {
          q: "İşveren çalışma izni (6735) için temel şartlar nelerdir?",
          a: "6735 sayılı kanun kapsamında genel kural olarak her yabancı çalışan için işyerinde en az 5 Türk vatandaşının istihdam edilmesi gerekir. Ayrıca şirketin en az 500.000 TL ödenmiş sermayeye (veya faal şirketlerde 8.000.000 TL net satış ya da 150.000 USD ihracata) sahip olması aranır. Dosya öncesi şirket uygunluk kontrolü yapıp e-İzin başvuru evraklarını eksiksiz hazırlıyoruz.",
        },
        {
          q: "Yurt dışı öğrenci vizesi dosyası nasıl hazırlanır?",
          a: "Üniversite veya dil okulundan resmi kabul mektubu (Letter of Acceptance) alındıktan sonra hedef ülkenin güncel konsolosluk standartlarına göre bloke hesap/sponsor finansal kanıtları, niyet mektubu (SOP), apostilli tercümeler, sağlık sigortası ve randevu dosyası tek tek kontrol edilerek hazırlanır.",
        },
        {
          q: "Otel ve fabrika operasyon hizmetleriniz nasıl yürütülür?",
          a: "İşletmenin sezon, gala, animasyon veya vardiya takvimine göre iş kapsamı yazılı sözleşmeyle belirlenir. Operasyon, NOVA Global’in kendi saha ekibi ve sabit proje sorumlusu tarafından sözleşmeli hizmet modeliyle yürütülür ve resmi fatura ile belgelenir.",
        },
        {
          q: "Hangi bölgelerde ve dillerde hizmet veriyorsunuz?",
          a: "Saha operasyonları ve otel animasyonlarında Antalya Merkez, Belek, Kundu, Lara, Kemer, Manavgat, Alanya, Antalya OSB ile Bodrum, Marmaris ve Fethiye’ye hizmet veriyoruz. İkamet, çalışma izni ve öğrenci vizesi dosya danışmanlığında Türkçe, İngilizce ve Rusça destek sağlıyoruz.",
        },
        {
          q: "Ön değerlendirme ve teklif ne kadar sürede iletilir?",
          a: "Form, telefon (0507 087 17 89) veya WhatsApp üzerinden ulaştığınızda aynı iş günü içinde dönüş yapıyor, kapsam netleştikten sonra yazılı teklifimizi paylaşıyoruz.",
        },
      ],
    },
    whatsapp: {
      prefilledText:
        "Merhaba, NOVA Global ikamet izni, çalışma izni, öğrenci vizesi danışmanlığı veya otel/fabrika operasyon hizmetleri hakkında bilgi almak istiyorum.",
    },
    footer: {
      col1Title: "İzin ve Vize Rehberleri",
      col1Link1: "Otel Restoran, Banket ve Kat Hizmetleri",
      col1Link2: "Fabrika, Paketleme ve Depo Operasyonu",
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
      phone: "+90 507 087 17 89",
      ctaButton: "Request Proposal",
      mobileCta: "Request Proposal",
    },
    hero: {
      eyebrow: "NOVA GLOBAL",
      headline: "Field Operations and Permit Advisory in Antalya",
      subheadline:
        "NOVA Global operates through two dedicated divisions: contracted field operations for hotels and industrial plants with our own teams, and file preparation advisory for Antalya residence permits, work permits, and student visas.",
      badge1: "Hotel & Factory Operations",
      badge2: "Antalya Residence Permit",
      badge3: "Work Permits (Law 6735)",
      badge4: "Abroad Student Visa",
      primaryCta: "Request Free Consultation",
      secondaryCta: "Explore Services",
    },
    overview: {
      eyebrow: "Two Dedicated Divisions",
      title: "Two specialized divisions, one accountable corporate partner.",
      subtitle:
        "From our Antalya headquarters, we manage on-site hospitality and industrial operations while guiding residents, students, and employers through compliant permit files.",
      track1Title: "Field & Event Operations",
      track1Desc:
        "Hotel dining, banquet, housekeeping, and evening stage shows alongside Antalya OIZ packaging and warehouse operations.",
      track1Cta: "View operational services",
      track2Title: "Permit & Visa File Advisory",
      track2Desc:
        "Antalya e-Ikamet residence permits and renewals, Law 6735 employer work permits, and abroad university or language school student visas.",
      track2Link1: "Residence Permit",
      track2Link2: "Student Visa",
      photoCaptionLeft: "Corporate Events & Field Coordination",
      photoCaptionRight: "Antalya",
    },
    services: {
      badge: "Our Services",
      title: "Which division can assist you?",
      subtitle:
        "Explore our operational services or dedicated permit and visa guides and receive a written assessment within the same business day.",
      ctaCard: "Request Quote",
      filters: [
        { id: "all" as ServiceCategory, label: "All" },
        { id: "operations" as ServiceCategory, label: "Field & Events" },
        { id: "advisory" as ServiceCategory, label: "Permit & Visa Advisory" },
      ],
      departments: [
        {
          key: "fb_housekeeping",
          category: "operations" as ServiceCategory,
          title: "Hotel Dining, Banquet & Housekeeping",
          description:
            "Buffet, a-la-carte dining, gala banquet service, and guest room housekeeping delivered by our own supervised field teams.",
        },
        {
          key: "factory_ops",
          category: "operations" as ServiceCategory,
          title: "Factory, Packaging & Warehouse Operations",
          description:
            "Contracted packaging, sorting, and shift-aligned auxiliary floor operations across Antalya OIZ and industrial plants.",
        },
        {
          key: "animation_congress",
          category: "operations" as ServiceCategory,
          title: "Hotel Animation, Stage Shows & Congress",
          description:
            "Evening dance revues, acrobatics, live music production for resorts alongside ANFAS and hotel congress coordination.",
        },
        {
          key: "residence_permit",
          category: "advisory" as ServiceCategory,
          title: "Antalya Residence Permit (e-Ikamet)",
          description:
            "Short-term, property (TAPU), family, and student residence permit files, 60-day renewals, and closed-district address checks.",
        },
        {
          key: "work_permit",
          category: "advisory" as ServiceCategory,
          title: "Employer Work Permit (Law 6735)",
          description:
            "5-Turkish-employee ratio and financial threshold checks, e-Permit dossier preparation, and SGK/KOSGEB incentive guidance.",
        },
        {
          key: "student_visa",
          category: "advisory" as ServiceCategory,
          title: "Abroad Student Visa Advisory",
          description:
            "Post-acceptance consular file assembly, financial proof/blocked account checks, statement of purpose, and appointment prep.",
        },
      ],
    },
    workflow: {
      badge: "Process",
      title: "How we move from inquiry to delivery",
      subtitle:
        "Scope, document checklists, and transparent pricing are confirmed in writing before any work starts.",
      steps: [
        {
          number: "01",
          title: "Initial Briefing",
          description:
            "We review your operational needs or permit/visa case by phone, WhatsApp, or scheduled meeting.",
        },
        {
          number: "02",
          title: "Written Plan & Quote",
          description:
            "We share a clear operational schedule or document list with fixed pricing within the same business day.",
        },
        {
          number: "03",
          title: "Team or File Setup",
          description:
            "We deploy our own supervised team for operations, or assemble your complete permit/visa application file.",
        },
        {
          number: "04",
          title: "Follow-Up & Invoicing",
          description:
            "One dedicated coordinator provides ongoing checks, updates, and formally invoiced delivery.",
        },
      ],
    },
    whyUs: {
      badge: "Corporate Assurance",
      title: "Single-point coordination from our Antalya office",
      subtitle:
        "Registered corporate entity, formal service contracts, regional reach, and up-to-date regulatory tracking.",
      advantages: [
        {
          title: "Antalya & Aegean Reach",
          description:
            "Antalya Central, Belek, Kundu, Lara, Kemer, Manavgat, Alanya, Antalya OIZ, Bodrum, Marmaris, and Fethiye; advisory nationwide.",
        },
        {
          title: "Dedicated Coordinator",
          description:
            "One accountable contact overseeing every stage of your operational contract or application file.",
        },
        {
          title: "Written Contract & Invoicing",
          description:
            "Operated under NOVA Global Ltd. Şti. with clear service agreements and official corporate invoicing.",
        },
        {
          title: "Up-to-Date Compliance",
          description:
            "Current tracking of Antalya closed neighborhoods, Law 6735 thresholds, and consular file standards.",
        },
      ],
    },
    faq: {
      badge: "FAQ",
      title: "Frequently asked questions",
      sideNote: "Need clear details for your file or venue? Call us directly for a same-day response.",
      items: [
        {
          q: "What should applicants check before applying for an Antalya residence permit?",
          a: "Certain neighborhoods in Antalya—including Liman, Hurma, and Sarısu in Konyaaltı, and Mahmutlar, Kestel, Avsallar, and Kargıcak in Alanya—are closed to new residence permits. Because the Directorate of Migration Management may update this list, address eligibility should always be verified via e-Ikamet and YIMER 157 before signing a lease.",
        },
        {
          q: "What are the core Law 6735 criteria for an employer work permit in Turkey?",
          a: "Employers generally need at least 5 Turkish employees per foreign worker and 500,000 TL paid-in capital (or 8M TL net sales / 150K USD exports for active companies). We verify eligibility and prepare complete e-Permit files.",
        },
        {
          q: "How is an abroad student visa file prepared?",
          a: "Once you receive your university or language school acceptance letter, we verify financial proofs or blocked accounts, statement of purpose, apostilled translations, insurance, and consular appointment documents.",
        },
        {
          q: "How are hotel and factory operations delivered?",
          a: "Scope is defined in writing based on seasonal or shift schedules and delivered by NOVA Global's own supervised field team under a formal service contract with corporate invoicing.",
        },
        {
          q: "Which regions and languages do you support?",
          a: "Field operations cover Antalya, Belek, Kundu, Lara, Kemer, Manavgat, Alanya, Antalya OIZ, Bodrum, Marmaris, and Fethiye. Permit and visa file advisory is available nationwide in Turkish, English, and Russian.",
        },
        {
          q: "How quickly do you respond to inquiries?",
          a: "We reply within the same business day via form, phone (0507 087 17 89), or WhatsApp and share a written proposal once scope is clear.",
        },
      ],
    },
    whatsapp: {
      prefilledText:
        "Hello, I would like information about NOVA Global Antalya residence permit, work permit, student visa advisory, or hotel/factory operations.",
    },
    footer: {
      col1Title: "Permit & Visa Guides",
      col1Link1: "Hotel Dining, Banquet & Housekeeping",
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
