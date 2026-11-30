export type Language = "tr" | "en";

export const content = {
  tr: {
    nav: {
      home: "Ana Sayfa",
      departments: "Hizmetlerimiz",
      workflow: "Nasıl Çalışırız?",
      whyUs: "Neden NOVA?",
      advisory: "Kadroya Katıl",
      contact: "İletişim",
      phone: "0507 087 17 89",
      ctaButton: "Teklif Alın",
      mobileCta: "Teklif Alın",
    },
    hero: {
      badge: "Otel, Sanayi, İnşaat & Sahne Prodüksiyon Çözümleri",
      headlinePart1: "Otel, Sanayi ve İnşaat Projeleri İçin ",
      headlineGold: "Uluslararası İşgücü & ",
      headlinePart2: "Sahne Prodüksiyon Çözümleri",
      subheadline:
        "5 yıldızlı oteller, sanayi fabrikaları ve büyük ölçekli inşaat şantiyeleri için 6735 sayılı Kanun kapsamında uluslararası işgücü koordinasyonu, 2027 sezonu profesyonel sahne şovları (NACE 90.20.03) ve 4857 m.2 entegre tesis destek çözümleri.",
      badge1: "6735 & 4857 Çift Model",
      badge2: "0$ İşveren Uçak Maliyeti",
      badge3: "NACE 70.20.01 & 90.20.03",
      primaryCta: "Hizmet Teklifi İsteyin",
      secondaryCta: "Hizmetlerimizi İnceleyin",
      photo1Tag: "Uluslararası İşgücü",
      photo1Title: "Yabancı İşgücü (Otel & Fabrika)",
      photo2Tag: "İnşaat & Şantiye",
      photo2Title: "Şantiye & Taahhüt Kadroları",
      photo3Tag: "Sahne & Canlı Müzik",
      photo3Title: "Otel Sahne Şovları & Canlı Müzik",
      photo4Tag: "Tesis Destek",
      photo4Title: "Entegre Tesis Destek",
      housingBadge: "NOVA Saha Amirleri Gözetiminde",
    },
    stats: {
      stat1Value: "Saha Koordinasyonu",
      stat1Label: "Saha Amirleri Yönetiminde",
      stat1Sub: "Tüm ekiplerin başında NOVA saha amiri",
      stat2Value: "Götürü Bedel",
      stat2Label: "Sürprizsiz Sabit Fiyatlama",
      stat2Sub: "Oda, kuver veya metraj bazlı net bütçe",
      stat3Value: "Çift Hukuki Model",
      stat3Label: "6735 & 4857 Tam Uyumu",
      stat3Sub: "Model A işveren SGK tescili, Model B götürü fatura",
      stat4Value: "7/24 Kesintisiz",
      stat4Label: "Hızlı Koordinasyon & Yönetim",
      stat4Sub: "Tüm operasyonlarımızda kesintisiz süreklilik",
    },
    services: {
      badge: "Hizmetlerimiz",
      titlePart1: "Tesisiniz İçin ",
      titlePart2: "Tanımlı Hizmet Çözümleri",
      subtitle:
        "4857 sayılı İş Kanunu m.2 çerçevesinde NOVA saha amirleri yönetiminde, tanımlı kapsam ve götürü bedelli kurumsal dış kaynak (outsourcing) modelleri.",
      ctaCard: "Teklif Alın",
      cardBadge: "Götürü Bedel",
      departments: [
        {
          key: "international_workforce",
          tag: "Uluslararası İşgücü",
          title: "Yabancı İşgücü İdari Süreç & Saha Koordinasyonu",
          description:
            "İnşaat şantiyeleri, taahhüt projeleri, fabrikalar, maden işletmeleri ve oteller için Nepal, Sri Lanka, Pakistan ve Türkmenistan kaynaklı aday ön eleme, canlı mülakat ve 6735 çalışma izni koordinasyonu.",
          features: [
            "6735 Sayılı Kanun Kapsamında Doğrudan İşveren SGK Tescili",
            "İşverene 0 USD Uçak Bileti & Sıfır Ön Ödeme Avantajı",
            "Ön Onaylı CV & Canlı Görüntülü Mülakat Organizasyonu",
            "60 Gün Saha Uyum ve Koordinasyon Takibi",
          ],
        },
        {
          key: "housekeeping",
          tag: "Housekeeping",
          title: "Kat Hizmetleri & Housekeeping",
          description:
            "Belek, Kundu, Kemer ve Alanya 5 yıldızlı resort otellerinde oda hijyeni, kat ve genel alan bakımı ile çamaşırhane işletimi.",
          features: [
            "Oda ve Kat Hijyen Standartları",
            "Meydan & Genel Alan Hijyen Planı",
            "Çamaşırhane Tasnif & Dağıtım Akışı",
            "NOVA Kat Şefi & Süpervizör Kontrolü",
          ],
        },
        {
          key: "fb_service",
          tag: "F&B Servis",
          title: "Restoran & Ziyafet Servisi",
          description:
            "Resort oteller, alakart restoranlar, banket, kokteyl ve gala etkinliklerinde profesyonel servis akış koordinasyonu.",
          features: [
            "Masa Düzeni & Kuver Açım Yönetimi",
            "Banket, Kokteyl & Gala Desteği",
            "Bar Hazırlık & İçecek Sunum Standartları",
            "NOVA Servis Amiri Koordinasyonu",
          ],
        },
        {
          key: "kitchen_hygiene",
          tag: "Mutfak Hijyeni",
          title: "Mutfak Hijyeni & Sanitasyon",
          description:
            "Tesisinizin hijyen prosedürleri ve tanımlı sanitasyon kriterleri doğrultusunda endüstriyel mutfak sanitasyonu, bulaşıkhane ve atık yönetimi.",
          features: [
            "Steward Operasyonu & Kimyasal Takibi",
            "Gece Derin Temizlik & Dezenfeksiyon",
            "Çöp Ayrıştırma & Atık Yönetimi",
            "NOVA Mutfak Hijyen Sorumlusu Denetimi",
          ],
        },
        {
          key: "animation_concert",
          tag: "Sahne & Canlı Müzik",
          title: "Otel Sahne Şovları, Dans Grupları & Canlı Müzik (2027 Sezonu)",
          description:
            "Antalya ve Ege 5 yıldızlı resort otelleri için profesyonel uluslararası dans revüleri (Latin, Samba, Etnik), akrobasi/LED/ateş şovları, canlı müzik orkestraları (lobi duo-trio & after-show), DJ + elektro keman performansları ve konsept parti prodüksiyonları. (NACE 90.20.03)",
          features: [
            "Uluslararası Dans Revüleri (Latin, Samba, Etnik)",
            "Akrobasi, Sirk, LED & Ateş Şov Prodüksiyonları",
            "Canlı Müzik Orkestraları, Lobi Duo-Trio & DJ + Elektro Keman",
            "NACE 90.20.03 Kapsamında %100 Sözleşmeli ve Faturalı",
          ],
        },
        {
          key: "warehouse_logistics",
          tag: "Depo & Lojistik",
          title: "Depo, Paketleme & Sevkiyat",
          description:
            "Ürün kabul, tasnif, barkodlama, paketleme ve sevkiyata hazırlık süreçlerinin yönetimi.",
          features: [
            "Paletleme, Streçleme & Koli Hazırlığı",
            "Barkodlama, Etiketleme & Sipariş Eşleme",
            "Yükleme-Boşaltma & Sevk Alanı Düzeni",
            "NOVA Depo Operasyon Sorumlusu Gözetimi",
          ],
        },
        {
          key: "congress_events",
          tag: "Kongre & Fuar",
          title: "Kongre, Fuar & Etkinlik",
          description:
            "ANFAŞ Fuar Merkezi, Antalya Expo Center ve Türkiye geneli kongre otellerinde salon koordinasyonu, akreditasyon ve saha lojistiği.",
          features: [
            "Stand Alanı Yönlendirme & Karşılama",
            "Kayıt Masası, Akreditasyon & Yaka Kartı",
            "Kongre Salonları Teknik & Lojistik Takip",
            "NOVA Saha Süpervizörü Yönetiminde Tam Akış",
          ],
        },
        {
          key: "b2b_sales",
          tag: "B2B Satış",
          title: "B2B Satış Geliştirme",
          description:
            "Kurumsal işletmeler için hedef pazar araştırması ve ön teyitli ticari randevu organizasyonu.",
          features: [
            "Hedef Sektör & Karar Verici Haritalama",
            "KVKK Uyumlu Ticari İletişim & Filtreleme",
            "Canlı Toplantı & Randevu Takvimi",
            "Düzenli Veri & Dönüşüm Raporlaması",
          ],
        },
        {
          key: "government_incentives",
          tag: "Teşvik & Hibe",
          title: "Devlet Destekleri & Teşvik",
          description:
            "SGK prim teşvikleri, KOSGEB ve Ticaret Bakanlığı hibe başvuru ve takip süreçleri.",
          features: [
            "SGK İstihdam Teşvikleri Analizi & Takibi",
            "KOSGEB Hibe & Kredi Başvuru Yönetimi",
            "Hizmet İhracatı & Fuar Desteği Dosyası",
            "Resmi Kurum Süreçlerinin Uçtan Uca Takibi",
          ],
        },
      ],
    },
    workflow: {
      badge: "Nasıl Çalışırız?",
      titlePart1: "4 Adımda Tanımlı ve ",
      titleGold: "Şeffaf Operasyonel Süreç",
      subtitle:
        "Tesis yönetimlerinin operasyon planlama ve koordinasyon yükünü devralan kurumsal hizmet alım modeli.",
      stage: "Adım",
      steps: [
        {
          number: "01",
          title: "Keşif & Kapsam Belirleme",
          description:
            "Tesisinizi yerinde inceler; oda sayısı, kuver kapasitesi, alan büyüklüğü ve operasyon periyodunu dikkate alarak hizmet şartnamesini hazırlarız.",
        },
        {
          number: "02",
          title: "Hizmet Sözleşmesi & SLA Mutabakatı",
          description:
            "Götürü bedel, kalite kriterleri, günlük denetim standartları ve teslim parametrelerini içeren resmi hizmet alım sözleşmesi imzalanır.",
        },
        {
          number: "03",
          title: "Ekip Organizasyonu & Saha Amiriyle Başlangıç",
          description:
            "SGK, özlük ve NOVA’nın sorumluluğundaki İSG süreçleri tamamlanan ekiplerimiz, kadrolu saha amirimiz koordinasyonunda göreve başlar.",
        },
        {
          number: "04",
          title: "Günlük Denetim & Düzenli Raporlama",
          description:
            "Saha amirimiz her gün operasyon uygunluk raporunu tesis yönetimine sunar. Hizmet bedeli; teslim edilen çıktılar üzerinden mutabakatla faturalandırılır.",
        },
      ],
      bannerTitle: "Tesisiniz İçin Yerinde Saha Keşfi ve Operasyon Analizi İsteyin",
      bannerDesc:
        "Tesisinizi yerinde inceleyelim, en geç 24 saat içinde kapsamı netleştirilmiş yazılı hizmet teklifimizi sunalım.",
      bannerBtn: "Hizmet Teklifi İsteyin",
    },
    faq: {
      badge: "Sıkça Sorulan Sorular",
      title: "Yabancı İşgücü, 2027 Sahne Şovları & Mevzuat Hakkında",
      items: [
        {
          q: "Oteller, fabrikalar ve inşaat şantiyeleri için yabancı personel süreci nasıl işler?",
          a: "Nepal, Sri Lanka, Pakistan ve Türkmenistan kaynaklı ekiplerde işverene 0 $ uçak bileti maliyeti, ön onaylı CV/canlı mülakat ve 6735 sayılı Kanun kapsamında yasal çalışma izni koordinasyonu sunuyoruz. Çalışma izinleri doğrudan işletmenizin SGK siciline tescil edilir.",
        },
        {
          q: "50 Milyon TL üzeri cirosu olan şirketlerde yabancı istihdam kotası nedir?",
          a: "Çalışma Bakanlığı kriterlerine göre yıllık net satışı 50 Milyon TL ve üzeri işletmelerde ilk 5 yabancı için 5 Türk çalışan kotası aranmamaktadır.",
        },
        {
          q: "2027 sezonu için otellere hangi sahne şovlarını ve canlı müzik gruplarını sunuyorsunuz?",
          a: "Haftalık veya sezonluk periyotlarla uluslararası dans grupları (Latin, Samba, Etnik), akrobasi/LED/ateş ve sirk şovları, lobi duo-trio canlı müzik orkestraları, DJ + elektro keman performansları ve konsept gece partileri sunuyoruz.",
        },
        {
          q: "Fatura ve sözleşme modeli mevzuata nasıl uyumludur?",
          a: "Tüm operasyonlar NACE 70.20.01 (İdari Danışmanlık) ve 90.20.03 (Canlı Sahne Şovları) kapsamında %100 sözleşmeli ve faturalı yürütülür.",
        },
        {
          q: "Hangi bölgelerde hizmet veriyorsunuz?",
          a: "Antalya (Belek, Kundu, Kemer, Manavgat, Alanya), Ege (Bodrum, Marmaris, Kuşadası, Didim) ve Türkiye genelindeki inşaat şantiyeleri, organize sanayi bölgeleri ile kongre/fuar merkezlerinde hizmet veriyoruz.",
        },
        {
          q: "Teklif nasıl alabilirim?",
          a: "Sitedeki kurumsal teklif formunu doldurabilir, WhatsApp hattımızdan veya e-posta ile ulaşabilirsiniz. Projenizin kapsamını inceleyip yazılı teklifimizi en geç 24 saat içinde sunarız.",
        },
      ],
    },
    whyUs: {
      badge: "Neden NOVA?",
      titlePart1: "Tesisiniz ve Şantiyeniz İçin ",
      titlePart2: "Çift Modelli Hukuki & Operasyonel Güvence",
      subtitle:
        "6735 sayılı Kanun (Model A) ve 4857 sayılı İş Kanunu (Model B) çerçevesinde şeffaf, sözleşmeli ve mevzuata tam uyumlu çözüm ortaklığı.",
      visualTag: "Kurumsal Güvence",
      visualHeading: "Çift Modelli Sözleşmeli Yapı (6735 & 4857)",
      visualSub:
        "Yabancı işgücünde doğrudan işveren SGK tescili, entegre tesis destek ve sahne prodüksiyonlarında götürü bedel.",
      visualBadge1Title: "Model A & Model B",
      visualBadge1Sub: "6735 ve 4857 Tam Uyumu",
      advantages: [
        {
          title: "Esnek Hukuki Model (6735 & 4857 Uyumu)",
          description:
            "Uluslararası işgücü projelerinde çalışma izinleri doğrudan işletmenizin SGK siciline tescil edilir (Model A); entegre tesis destek ve sahne prodüksiyonlarında ise götürü bedelli faturalı hizmet sunulur (Model B).",
        },
        {
          title: "Saha Amirleriyle Birebir Takip",
          description:
            "Her operasyonun başında kadrolu saha amirimiz yer alır. Tesis veya şantiye yönetiminiz sahada tek bir profesyonel muhatapla iletişim kurar.",
        },
        {
          title: "Şeffaf Maliyet, Sürprizsiz Fiyatlama",
          description:
            "Model A'da işverene 0 $ uçak bileti maliyeti ve net danışmanlık modeli; Model B'de oda, kuver, alan veya şov paketi bazında sabit götürü bedel ile faturalandırılır.",
        },
        {
          title: "NACE 70.20.01 & 90.20.03 Mevzuat Uyumu",
          description:
            "Tüm süreçler NACE 70.20.01 (İdari Danışmanlık) ve NACE 90.20.03 (Canlı Sahne Şovları) kapsamında %100 yazılı sözleşmeli ve faturalı yürütülür.",
        },
        {
          title: "Esnek Kapsam ve Sezonluk Ölçek",
          description:
            "Şantiye etaplarına, fabrika vardiyalarına ve otel sezonluk doluluk değişimlerine göre ekip ve şov programı hızla ölçeklenir.",
        },
      ],
    },
    contact: {
      badge: "Hizmet Teklifi",
      titlePart1: "Tesisiniz İçin ",
      titleGold: "Hizmet Teklifi İsteyin",
      subtitle:
        "Operasyon kapsamınızı ve tesis bilgilerinizi iletin; saha keşfi sonrası en geç 24 saat içinde yazılı hizmet teklifimizi sunalım.",
      directContactLabel: "Saha Koordinasyon WhatsApp",
      phone: "0507 087 17 89",
      contactPerson: "Hızlı Teklif & Mesaj Masası",
      emailLabel: "Kurumsal E-Posta",
      email: "iknovaofis@gmail.com",
      instagramLabel: "Sosyal Medya",
      instagram: "@novaofisss",
      locationLabel: "Hizmet Bölgesi",
      locationMain: "Antalya Merkez / Türkiye",
      locationSub: "Belek, Kemer, Lara, Kundu, Manavgat, Side, Alanya",
      formTitle: "Tesisiniz İçin Hızlı Operasyon & Hizmet Teklifi",
      formSubtitle:
        "Tesisinizin ihtiyaç duyduğu operasyon alanlarını iletin; teklifiniz anında WhatsApp operasyon masamıza düşsün.",
      namePlaceholder: "Adınız Soyadınız / Göreviniz",
      hotelPlaceholder: "İşletme / Otel / Firma Adı",
      phonePlaceholder: "Telefon Numaranız (05XX...)",
      emailPlaceholder: "Kurumsal E-Posta Adresiniz",
      deptPlaceholder: "İhtiyaç Duyulan Hizmet Alanı",
      deptOption1: "Uluslararası İşgücü Koordinasyonu (Sanayi / Maden / Otel)",
      deptOption2: "Kat Hizmetleri & Housekeeping Operasyonu",
      deptOption3: "Restoran & Ziyafet Servis Operasyonu",
      deptOption4: "Bulaşıkhane & Mutfak Sanitasyon Operasyonu",
      deptOption5: "Animasyon, Sahne Şovları & Konser Koordinasyonu",
      deptOption6: "İnşaat, Tadilat & Tesis Bakım Hizmetleri",
      deptOption7: "Depo, Paketleme & Sevkiyat Operasyonları",
      deptOption8: "Kongre, Fuar & Etkinlik Saha Operasyonları",
      deptOption9: "B2B Satış Geliştirme & İletişim Operasyonu",
      deptOption10: "Devlet Destekleri & Teşvik Danışmanlığı",
      msgPlaceholder: "Tahmini hizmet kapsamı (Oda sayısı, kuver, m², hacim veya operasyon notunuz)...",
      submitIdle: "Hizmet Talebini WhatsApp'a İlet",
      submitSending: "İletiliyor...",
      submitSuccess: "Talebiniz Alındı & WhatsApp Açıldı!",
    },
    footer: {
      description:
        "NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON DANIŞMANLIK VE LİMİTED ŞİRKETİ, sanayi tesisleri, maden işletmeleri ve otellere 6735 sayılı Kanun kapsamında uluslararası işgücü idari süreç danışmanlığı ve 4857 sayılı İş Kanunu çerçevesinde entegre tesis destek çözümleri sunar.",
      col1Title: "Hizmetlerimiz",
      col1Link1: "Kat Hizmetleri & Housekeeping",
      col1Link2: "Restoran & Ziyafet Servisi",
      col1Link3: "Bulaşıkhane & Sanitasyon",
      col1Link4: "Animasyon, Sahne & Konser",
      col1Link5: "İnşaat, Tadilat & Bakım",
      col1Link6: "Depo, Paketleme & Sevkiyat",
      col1Link7: "Kongre & Fuar Operasyonları",
      col1Link8: "B2B Satış & Çağrı Operasyonu",
      col1Link9: "Devlet Teşvikleri Danışmanlığı",
      col2Title: "Kurumsal",
      col2Link1: "Neden NOVA GLOBAL?",
      col2Link2: "Nasıl Çalışırız?",
      col2Link3: "SLA & Hizmet Standartları",
      col2Link4: "Hizmet Teklifi Al",
      col2Link5: "Kadromuza Katılın (Kariyer)",
      col3Title: "İletişim",
      col3Link1: "Yazılı Hizmet Teklifi",
      col3Link2: "WhatsApp Danışma Masası",
      col3Link3: "Tel: 0507 087 17 89",
      col3Link4: "iknovaofis@gmail.com",
      col3Link5: "Instagram: @novaofisss",
      copyright: "© 2026 NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON DANIŞMANLIK VE LİMİTED ŞİRKETİ. Tüm hakları saklıdır.",
      tagline: "Kurumsal Tesis Departman İşletimi & Hizmet Alım Çözümleri",
    },
    whatsapp: {
      tooltip: "WhatsApp Danışma Hattı",
      prefilledText: "Merhaba, tesis departman işletim ve hizmet alım çözümleri hakkında bilgi ve teklif almak istiyorum.",
    },
  },
  en: {
    nav: {
      home: "Home",
      departments: "Services",
      workflow: "How It Works",
      whyUs: "Why NOVA?",
      advisory: "Join Our Team",
      contact: "Contact",
      phone: "+90 507 087 17 89",
      ctaButton: "Get Proposal",
      mobileCta: "Get Proposal",
    },
    hero: {
      badge: "Hotels, Industry, Construction & Stage Production",
      headlinePart1: "International Workforce & ",
      headlineGold: "Stage Production ",
      headlinePart2: "For Hotels, Industry & Construction",
      subheadline:
        "Law No. 6735 international workforce coordination for 5-star hotels, factories, and construction sites, 2027 season live stage shows (NACE 90.20.03), and Law No. 4857 integrated facility support.",
      badge1: "6735 & 4857 Dual Model",
      badge2: "$0 Employer Flight Cost",
      badge3: "NACE 70.20.01 & 90.20.03",
      primaryCta: "Request Service Proposal",
      secondaryCta: "Explore Services",
      photo1Tag: "Global Workforce",
      photo1Title: "International Staff (Hotel & Factory)",
      photo2Tag: "Construction",
      photo2Title: "Site & Contracting Crews",
      photo3Tag: "Stage & Live Music",
      photo3Title: "Hotel Stage Shows & Live Music",
      photo4Tag: "Facility Support",
      photo4Title: "Integrated Facility Support",
      housingBadge: "Under NOVA Field Supervision",
    },
    stats: {
      stat1Value: "Field Coordination",
      stat1Label: "Led by On-Site Supervisors",
      stat1Sub: "NOVA supervisor active on every operation",
      stat2Value: "Lump-Sum Pricing",
      stat2Label: "Transparent Fixed Budget",
      stat2Sub: "Billing by room, cover, or show package",
      stat3Value: "Dual Legal Model",
      stat3Label: "6735 & 4857 Compliant",
      stat3Sub: "Model A direct employer SGK, Model B lump-sum",
      stat4Value: "24/7 Continuity",
      stat4Label: "Rapid Response & Management",
      stat4Sub: "Operational continuity across all partner sites",
    },
    services: {
      badge: "Services",
      titlePart1: "Defined Service Solutions ",
      titlePart2: "For Your Facility",
      subtitle:
        "Defined-scope, lump-sum operational solutions managed directly by NOVA field supervisors.",
      ctaCard: "Request Quote",
      cardBadge: "Lump-Sum",
      departments: [
        {
          key: "international_workforce",
          tag: "International Workforce",
          title: "International Workforce Administrative & Field Coordination",
          description:
            "Candidate pre-screening, live video interviews, and Law No. 6735 work permit coordination from Nepal, Sri Lanka, Pakistan, and Turkmenistan for construction sites, factories, mines, and hotels.",
          features: [
            "Direct Employer Payroll Registration under Law No. 6735",
            "0 USD Employer Flight Cost & Zero Upfront Fee",
            "Pre-Vetted CVs & Live Video Interview Scheduling",
            "60-Day Onboarding & Replacement Coordination",
          ],
        },
        {
          key: "housekeeping",
          tag: "Housekeeping",
          title: "Housekeeping & Public Areas",
          description:
            "5-star hotel standard room hygiene, public area sanitation, and laundry flow management.",
          features: [
            "Defined Room Hygiene Standards",
            "Public Area Periodic Sanitation",
            "Laundry Sorting & Flow Management",
            "NOVA Floor Supervisor & Audits",
          ],
        },
        {
          key: "fb_service",
          tag: "F&B Service",
          title: "Restaurant & Banquet Service",
          description:
            "Standard-compliant service flow for a la carte dining, open buffets, and private events.",
          features: [
            "Table Layout & Cover Flow",
            "Banquet, Cocktail & Gala Operations",
            "Bar Preparation & Drink Standards",
            "NOVA Service Supervisor Coordination",
          ],
        },
        {
          key: "kitchen_hygiene",
          tag: "Kitchen Hygiene",
          title: "Stewarding & Kitchen Sanitation",
          description:
            "Turnkey dishwashing, kitchen prep sanitation, and deep cleaning aligned with your facility hygiene criteria.",
          features: [
            "Steward Operations & Chemical Controls",
            "Nightly Deep Clean & Sanitation",
            "Waste Separation & Flow Control",
            "NOVA Kitchen Hygiene Supervisor",
          ],
        },
        {
          key: "animation_concert",
          tag: "Stage & Live Music",
          title: "Hotel Stage Shows, Dance Troupes & Live Music (2027 Season)",
          description:
            "Professional international dance revues (Latin, Samba, Ethnic), acrobatics/LED/fire shows, live music orchestras (lobby duo-trio & after-show), DJ + electric violin acts, and concept party productions for 5-star Antalya & Aegean resorts. (NACE 90.20.03)",
          features: [
            "International Dance Revues (Latin, Samba, Ethnic)",
            "Acrobatics, Circus, LED & Fire Stage Shows",
            "Live Music Bands, Lobby Duo-Trio & DJ + Electric Violin",
            "100% Contracted & Invoiced under NACE 90.20.03",
          ],
        },
        {
          key: "warehouse_logistics",
          tag: "Warehouse & Logistics",
          title: "Warehouse & Packaging Logistics",
          description:
            "Product receiving, sorting, barcoding, palletizing, and shipping logistics management.",
          features: [
            "Palletizing, Wrapping & Packing",
            "Barcoding, Labeling & Order Matching",
            "Loading/Unloading & Dispatch Flow",
            "NOVA Warehouse Operations Supervisor",
          ],
        },
        {
          key: "congress_events",
          tag: "Congress & Events",
          title: "Congress & Event Operations",
          description:
            "Turnkey field coordination for registration desks, hall logistics, and event flow.",
          features: [
            "Stand Guidance & Guest Welcoming",
            "Registration & Accreditation Desks",
            "Hall Technical & Logistics Control",
            "Full Coordination Under NOVA Supervisor",
          ],
        },
        {
          key: "b2b_sales",
          tag: "B2B Sales",
          title: "B2B Sales Development",
          description:
            "Target market research and pre-qualified commercial meeting scheduling.",
          features: [
            "Target Market & Decision-Maker Mapping",
            "KVKK-Compliant Outreach & Qualification",
            "Live Meeting Scheduling Calendar",
            "Regular Data & Conversion Reports",
          ],
        },
        {
          key: "government_incentives",
          tag: "Grants & Subsidies",
          title: "Government Incentives Advisory",
          description:
            "Expert tracking for social security employment subsidies and ministerial grant programs.",
          features: [
            "Labor Subsidy Analysis & Tracking",
            "KOSGEB Grant Application Management",
            "Service Export & Trade Fair Filing",
            "End-to-End Institutional Follow-up",
          ],
        },
      ],
    },
    workflow: {
      badge: "How We Work",
      titlePart1: "4 Structured Steps to ",
      titleGold: "Turnkey Operational Delivery",
      subtitle:
        "A corporate outsourcing model that eliminates management overhead and ensures seamless operational execution.",
      stage: "Step",
      steps: [
        {
          number: "01",
          title: "Discovery & Scope Definition",
          description:
            "We inspect your facility on-site, assessing room counts, covers, area size, and seasonal periods to draft a clear service specification.",
        },
        {
          number: "02",
          title: "Service Contract & SLA Agreement",
          description:
            "A written lump-sum service contract is signed, detailing quality benchmarks, daily inspection standards, and delivery metrics.",
        },
        {
          number: "03",
          title: "Team Deployment Under Field Supervisor",
          description:
            "Trained crews—with social security, HR, and NOVA’s statutory OHS obligations fulfilled—commence work under our dedicated supervisor.",
        },
        {
          number: "04",
          title: "Daily Audit & Performance Reporting",
          description:
            "Our field supervisor presents daily compliance reports to property management. Invoicing is settled transparently based on verified outputs.",
        },
      ],
      bannerTitle: "Request an On-Site Operational Assessment for Your Facility",
      bannerDesc:
        "We evaluate your property within 24 hours to present a transparent, customized service proposal.",
      bannerBtn: "Request a Proposal",
    },
    faq: {
      badge: "Frequently Asked Questions",
      title: "International Workforce, 2027 Stage Shows & Compliance",
      items: [
        {
          q: "How does the international workforce process work for hotels, factories, and construction sites?",
          a: "For teams sourced from Nepal, Sri Lanka, Pakistan, and Turkmenistan, we provide $0 employer flight ticket cost, pre-vetted CVs/live video interviews, and statutory Law No. 6735 work permit coordination with direct registration onto the employer's SGK payroll.",
        },
        {
          q: "What is the foreign employment quota for companies with turnover above 50 Million TL?",
          a: "Under Ministry of Labor criteria, enterprises with annual net sales of 50 Million TL or above are exempt from the 5-Turkish-staff-per-foreigner quota for their first 5 foreign employees.",
        },
        {
          q: "Which stage shows and live music acts do you offer hotels for the 2027 season?",
          a: "We provide weekly or seasonal international dance troupes (Latin, Samba, Ethnic), acrobatics/LED/fire and circus acts, lobby duo-trio live bands, DJ + electric violin performances, and concept night parties.",
        },
        {
          q: "How are invoicing and contracts structured for legal compliance?",
          a: "All operations are 100% contracted and invoiced under NACE 70.20.01 (Management & Administrative Consulting) and NACE 90.20.03 (Live Stage Shows).",
        },
        {
          q: "Which regions do you serve?",
          a: "We serve Antalya (Belek, Kundu, Kemer, Manavgat, Alanya), the Aegean coast (Bodrum, Marmaris, Kusadasi, Didim), and construction sites, industrial zones, and congress centers across Turkey.",
        },
        {
          q: "How can I request a proposal?",
          a: "Submit the corporate proposal form on this page or reach us via WhatsApp or e-mail. We deliver a written, defined-scope proposal within 24 hours.",
        },
      ],
    },
    whyUs: {
      badge: "Why NOVA?",
      titlePart1: "Dual-Model Legal & ",
      titlePart2: "Operational Assurance for Your Site",
      subtitle:
        "Transparent, contracted partnership fully compliant with Law No. 6735 (Model A) and Labor Law No. 4857 (Model B).",
      visualTag: "Corporate SLA",
      visualHeading: "Dual-Model Contractual Structure (6735 & 4857)",
      visualSub:
        "Direct employer SGK registration for international staff; lump-sum invoicing for integrated facility support and stage shows.",
      visualBadge1Title: "Model A & Model B",
      visualBadge1Sub: "6735 & 4857 Full Compliance",
      advantages: [
        {
          title: "Flexible Legal Model (6735 & 4857 Compliance)",
          description:
            "For international workforce projects, work permits are registered directly under your company's SGK payroll (Model A); for integrated facility support and stage productions, fixed lump-sum invoiced services are delivered (Model B).",
        },
        {
          title: "Dedicated On-Site Field Supervisors",
          description:
            "Operations are led on-site by our field supervisor. Your facility or construction management coordinates with a single accountable partner.",
        },
        {
          title: "Transparent Costs, No Surprises",
          description:
            "$0 employer flight cost and clear advisory terms under Model A; fixed lump-sum pricing by room, cover, area, or show package under Model B.",
        },
        {
          title: "NACE 70.20.01 & 90.20.03 Compliance",
          description:
            "All engagements are 100% contracted and invoiced under NACE 70.20.01 (Administrative Consulting) and NACE 90.20.03 (Live Stage Shows).",
        },
        {
          title: "Flexible Scope & Peak Scalability",
          description:
            "Rapid scaling aligned with construction phases, factory shifts, and seasonal hotel occupancy.",
        },
      ],
    },
    contact: {
      badge: "Service Proposal",
      titlePart1: "Request a Turnkey ",
      titleGold: "Service Proposal",
      subtitle:
        "Submit your facility requirements; we conduct on-site discovery and deliver a written service proposal within 24 hours.",
      directContactLabel: "Operations WhatsApp Desk",
      phone: "+90 507 087 17 89",
      contactPerson: "Instant Proposal & Advisory Desk",
      emailLabel: "Corporate Email",
      email: "iknovaofis@gmail.com",
      instagramLabel: "Social Media",
      instagram: "@novaofisss",
      locationLabel: "Service Area",
      locationMain: "Turkey",
      locationSub: "Turnkey Nationwide Operational Deployment",
      formTitle: "Turnkey Operations & Service Proposal Request",
      formSubtitle:
        "Submit your facility operational scope to receive a tailored proposal directly via WhatsApp.",
      namePlaceholder: "Your Full Name & Title",
      hotelPlaceholder: "Facility / Hotel / Enterprise Name",
      phonePlaceholder: "Phone Number (+90...)",
      emailPlaceholder: "Corporate Email Address",
      deptPlaceholder: "Required Service Sector",
      deptOption1: "International Workforce Coordination (Industrial / Mining / Hotel)",
      deptOption2: "Housekeeping & Public Areas Operations",
      deptOption3: "Restaurant & Banquet Service Operations",
      deptOption4: "Stewarding & Kitchen Sanitation Operations",
      deptOption5: "Animation, Stage Shows & Concert Operations",
      deptOption6: "Construction, Renovation & Maintenance",
      deptOption7: "Warehouse Packaging & Dispatch Operations",
      deptOption8: "Congress, Expo & Event Field Operations",
      deptOption9: "B2B Sales Development & Direct Outreach",
      deptOption10: "Government Incentives & Subsidies Advisory",
      msgPlaceholder: "Estimated scope (number of rooms, covers, sqm, volume or notes)...",
      submitIdle: "Send Request via WhatsApp",
      submitSending: "Sending...",
      submitSuccess: "Request Sent & WhatsApp Opened!",
    },
    footer: {
      description:
        "NOVA GLOBAL is a premier corporate facility management and service contracting company providing defined-scope department operations under Turkish Labor Law No. 4857.",
      col1Title: "Services",
      col1Link1: "Housekeeping & Public Areas",
      col1Link2: "Restaurant & Banquet Operations",
      col1Link3: "Stewarding & Kitchen Sanitation",
      col1Link4: "Animation, Stage & Concerts",
      col1Link5: "Construction & Renovation",
      col1Link6: "Warehouse Packaging & Dispatch",
      col1Link7: "Congress & Expo Field Operations",
      col1Link8: "B2B Direct Sales Operations",
      col1Link9: "Government Incentives Advisory",
      col2Title: "Corporate",
      col2Link1: "Why NOVA GLOBAL?",
      col2Link2: "How It Works",
      col2Link3: "SLA & Standards",
      col2Link4: "Request Proposal",
      col2Link5: "Join Our Team (Careers)",
      col3Title: "Contact",
      col3Link1: "Service Proposal",
      col3Link2: "WhatsApp Desk",
      col3Link3: "Tel: +90 507 087 17 89",
      col3Link4: "iknovaofis@gmail.com",
      col3Link5: "Instagram: @novaofisss",
      copyright: "© 2026 NOVA GLOBAL LIMITED. All rights reserved.",
      tagline: "Corporate Facility Operations & Outsource Contracting",
    },
    whatsapp: {
      tooltip: "Quick Chat on WhatsApp",
      prefilledText: "Hello, I would like to inquire about NOVA turnkey department management and service contracting.",
    },
  },
};
