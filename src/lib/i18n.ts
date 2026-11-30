export type Language = "tr" | "en";

export type ServiceCategory = "all" | "workforce" | "hospitality" | "advisory";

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
      badge: "Otel • Sanayi • İnşaat • Sahne Prodüksiyon",
      headlinePart1: "Otel, Fabrika ve Şantiyeler İçin ",
      headlineGold: "Hazır Ekipler & ",
      headlinePart2: "Sahne Çözümleri",
      subheadline:
        "İşletmeniz için yasal çalışma izinli uluslararası ekipler, 5 yıldızlı otellere sahne şovları ve canlı müzik, anahtar teslim saha operasyonları ve devlet teşvik danışmanlığı — tek muhatap, net bütçe.",
      badge1: "0 $ İşveren Uçak Maliyeti",
      badge2: "Yasal & Sözleşmeli Süreç",
      badge3: "24 Saatte Yazılı Teklif",
      primaryCta: "Hızlı Teklif Alın",
      secondaryCta: "Hizmetleri İnceleyin",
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
      stat1Value: "Tek Muhatap",
      stat1Label: "Saha Amiri Koordinasyonu",
      stat1Sub: "Her operasyonda doğrudan yetkili temsilci",
      stat2Value: "0 $ Uçak Maliyeti",
      stat2Label: "Şeffaf & Sabit Bütçe",
      stat2Sub: "Sürpriz masraf olmadan önceden net fiyat",
      stat3Value: "Esnek Hukuki Yapı",
      stat3Label: "6735 & 4857 Tam Uyumu",
      stat3Sub: "Doğrudan işveren SGK veya faturalı hizmet",
      stat4Value: "7/24 Destek",
      stat4Label: "Kesintisiz Operasyon",
      stat4Sub: "Antalya, Ege ve Türkiye geneli saha ağı",
    },
    services: {
      badge: "Uzmanlık Alanlarımız",
      titlePart1: "İhtiyacınıza Göre ",
      titlePart2: "Net ve Ölçülebilir Çözümler",
      subtitle:
        "Karmaşık prosedürleri biz yönetiyoruz; siz sadece işletmenize ve işinize odaklanın. Sektörünüze uygun hizmet alanını seçin.",
      ctaCard: "Teklif Alın",
      cardBadge: "Öne Çıkan",
      filters: [
        { id: "all" as ServiceCategory, label: "Tümü" },
        { id: "workforce" as ServiceCategory, label: "İşgücü & Şantiye" },
        { id: "hospitality" as ServiceCategory, label: "Otel & Sahne" },
        { id: "advisory" as ServiceCategory, label: "Etkinlik & Teşvik" },
      ],
      departments: [
        {
          key: "international_workforce",
          category: "workforce" as ServiceCategory,
          featured: true,
          tag: "Uluslararası İşgücü",
          title: "Uluslararası İşgücü & Çalışma İzni Koordinasyonu",
          description:
            "Oteller, fabrikalar, madenler ve inşaat şantiyeleri için Nepal, Sri Lanka, Pakistan ve Türkmenistan'dan ön elemeli, canlı mülakatla seçilmiş ve yasal çalışma izinli ekipler kuruyoruz. İşverene uçak bileti maliyeti yoktur.",
          features: [
            "Çalışma izni doğrudan işletmenizin SGK siciline yapılır",
            "İşverene 0 $ uçak bileti ve sıfır ön ödeme avantajı",
            "Görüntülü mülakat sonrası 60 gün saha uyum takibi",
          ],
        },
        {
          key: "animation_concert",
          category: "hospitality" as ServiceCategory,
          featured: true,
          tag: "Sahne & Canlı Müzik",
          title: "Otel Sahne Şovları, Dans Grupları & Canlı Müzik",
          description:
            "Antalya ve Ege 5 yıldızlı otelleri için uluslararası dans revüleri (Latin, Samba, Etnik), akrobasi, LED ve ateş şovları, lobi canlı müzik orkestraları (duo-trio & after-show), DJ + elektro keman ve konsept parti prodüksiyonları.",
          features: [
            "Haftalık veya sezonluk profesyonel akşam şov programı",
            "Lobi duo-trio, orkestra ve DJ + elektro keman ekipleri",
            "%100 sözleşmeli, sigortalı ve faturalı sahne hizmeti",
          ],
        },
        {
          key: "housekeeping",
          category: "hospitality" as ServiceCategory,
          featured: false,
          tag: "Otel Operasyonu",
          title: "Kat Hizmetleri (Housekeeping)",
          description:
            "5 yıldızlı otellerde oda temizliği, kat düzeni, genel alan bakımı ve çamaşırhane akışını deneyimli saha şeflerimiz yönetiminde sabit bütçeyle üstleniyoruz.",
          features: [
            "5 yıldızlı hijyen ve kalite kontrol standartları",
            "NOVA kat şefi gözetiminde günlük denetim",
            "Oda bazlı şeffaf ve sabit fiyatlama",
          ],
        },
        {
          key: "fb_service",
          category: "hospitality" as ServiceCategory,
          featured: false,
          tag: "Yiyecek & İçecek",
          title: "Restoran & Ziyafet Servisi",
          description:
            "Alakart restoranlar, açık büfeler, düğün, gala ve kurumsal banket organizasyonları için eğitimli ve prezantabl servis ekipleri sağlıyoruz.",
          features: [
            "Masa düzeni, kuver ve kusursuz misafir servisi",
            "Gala, kokteyl ve yüksek yoğunluklu banket desteği",
            "Servis amiri yönetiminde kesintisiz akış",
          ],
        },
        {
          key: "warehouse_logistics",
          category: "workforce" as ServiceCategory,
          featured: false,
          tag: "Sanayi & Lojistik",
          title: "Depo, Paketleme & Sevkiyat",
          description:
            "Fabrikalar ve lojistik merkezleri için ürün kabul, tasnif, barkodlama, paketleme ve sevkiyat hazırlık süreçlerini düzenli ekiplerle yürütüyoruz.",
          features: [
            "Paletleme, streçleme ve koli hazırlama hatları",
            "Barkodlama, etiketleme ve hızlı sipariş eşleme",
            "Vardiya ve yoğunluk dönemlerine hızlı uyum",
          ],
        },
        {
          key: "congress_events",
          category: "advisory" as ServiceCategory,
          featured: false,
          tag: "Kurumsal Etkinlik",
          title: "Kongre, Fuar & Etkinlik Yönetimi",
          description:
            "ANFAŞ, Antalya Expo ve Türkiye genelindeki kongre otellerinde misafir karşılama, kayıt masası, akreditasyon ve salon koordinasyonu sunuyoruz.",
          features: [
            "Yabancı dil bilen karşılama ve akreditasyon ekibi",
            "Stand yönlendirme, VIP protokol ve salon düzeni",
            "Başından sonuna saha süpervizörü kontrolü",
          ],
        },
        {
          key: "government_incentives",
          category: "advisory" as ServiceCategory,
          featured: false,
          tag: "Teşvik & Hibe",
          title: "Devlet Destekleri & Teşvik Danışmanlığı",
          description:
            "İşletmenizin hak kazandığı SGK istihdam teşviklerini, KOSGEB hibelerini ve Ticaret Bakanlığı ihracat/fuar desteklerini tespit edip başvurularını uçtan uca takip ediyoruz.",
          features: [
            "SGK prim indirimi ve istihdam teşviki analizi",
            "KOSGEB hibe ve destek programları dosya hazırlığı",
            "Fuar ve hizmet ihracatı destek takibi",
          ],
        },
      ],
    },
    workflow: {
      badge: "Nasıl Çalışırız?",
      titlePart1: "4 Basit Adımda ",
      titleGold: "Zahmetsiz Başlangıç",
      subtitle:
        "Bürokrasi ve koordinasyon yükünü sizden alıyor, her adımı net takvimle raporluyoruz.",
      stage: "Adım",
      steps: [
        {
          number: "01",
          title: "İhtiyaç Analizi",
          description:
            "İşletmenizin kaç kişilik ekibe, hangi sahne programına veya hangi teşvike ihtiyacı olduğunu aynı gün netleştiriyoruz.",
        },
        {
          number: "02",
          title: "Net Teklif & Sözleşme",
          description:
            "Gizli maliyet olmadan, teslim süresi ve kapsamı açıkça yazılmış yazılı teklif ve sözleşmemizi 24 saat içinde sunuyoruz.",
        },
        {
          number: "03",
          title: "Seçim & Yasal Hazırlık",
          description:
            "Adaylarla canlı görüntülü mülakat yapıyor; çalışma izni, SGK veya sahne prodüksiyon hazırlıklarını eksiksiz tamamlıyoruz.",
        },
        {
          number: "04",
          title: "Sahada Başlangıç & Takip",
          description:
            "Ekipleriniz veya şov programınız planlanan tarihte başlar; saha sorumlumuz düzenli kontrol ve raporlamayla süreci takip eder.",
        },
      ],
      bannerTitle: "İşletmeniz İçin Ücretsiz Ön Değerlendirme İsteyin",
      bannerDesc:
        "Kapsamınızı iletin, en geç 24 saat içinde yazılı ve net teklifimizi sunalım.",
      bannerBtn: "Hızlı Teklif Alın",
    },
    faq: {
      badge: "Sıkça Sorulan Sorular",
      title: "Karar Vermeden Önce Bilmeniz Gerekenler",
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
          q: "Otellere hangi sahne şovlarını ve canlı müzik gruplarını sunuyorsunuz?",
          a: "Haftalık veya sezonluk periyotlarla uluslararası dans grupları (Latin, Samba, Etnik), akrobasi/LED/ateş ve sirk şovları, lobi duo-trio canlı müzik orkestraları, DJ + elektro keman performansları ve konsept gece partileri sunuyoruz.",
        },
        {
          q: "Fatura ve sözleşme modeli mevzuata nasıl uyumludur?",
          a: "Tüm operasyonlar NACE 70.20.01 (İdari Danışmanlık) ve 90.20.03 (Canlı Sahne Şovları) kapsamında %100 sözleşmeli ve faturalı yürütülür.",
        },
        {
          q: "Hangi bölgelerde hizmet veriyorsunuz?",
          a: "Antalya (Belek, Kundu, Kemer, Manavgat, Alanya), Ege (Bodrum, Marmaris, Kuşadası, Didim) ve Türkiye genelindeki inşaat şantiyeleri, organize sanayi bölgeleri ile kongre merkezlerinde hizmet veriyoruz.",
        },
        {
          q: "Teklif nasıl ve ne kadar sürede alabilirim?",
          a: "Sayfanın altındaki formu doldurabilir veya doğrudan WhatsApp hattımızdan yazabilirsiniz. İhtiyacınızı inceleyip en geç 24 saat içinde yazılı teklifimizi paylaşıyoruz.",
        },
      ],
    },
    whyUs: {
      badge: "Neden NOVA GLOBAL?",
      titlePart1: "Yöneticilerin Bizi Tercih Etmesinin ",
      titlePart2: "5 Net Sebebi",
      subtitle:
        "Karmaşık mevzuatı ve saha yönetimini kolaylaştıran, şeffaf ve hesap verebilir iş ortaklığı.",
      visualTag: "Kurumsal Güvence",
      visualHeading: "İhtiyaca Göre İki Net Çalışma Modeli",
      visualSub:
        "Yabancı işgücünde doğrudan işveren SGK tescili, saha destek ve sahne şovlarında sabit bütçeli faturalı hizmet.",
      visualBadge1Title: "Tam Mevzuat Uyumu",
      visualBadge1Sub: "6735 ve 4857 Çerçevesinde",
      advantages: [
        {
          title: "Esnek ve Yasal Çalışma Modeli",
          description:
            "Yabancı işgücünde çalışma izinleri doğrudan sizin SGK sicilinize yapılır (6735 sayılı Kanun); tesis destek ve sahne şovlarında ise sabit bütçeli faturalı hizmet sunulur (4857 sayılı Kanun).",
        },
        {
          title: "İşverene 0 $ Uçak Maliyeti",
          description:
            "Uluslararası personel projelerinde uçak bileti maliyeti işverene yansıtılmaz; sürpriz ek giderler olmadan öngörülebilir bir bütçe ile ilerlersiniz.",
        },
        {
          title: "Tek Muhatap, Hızlı Çözüm",
          description:
            "Her projenin başında tek bir yetkili koordinatörümüz bulunur. Saha ve süreç takibi için birden fazla kişiyle uğraşmanıza gerek kalmaz.",
        },
        {
          title: "%100 Sözleşmeli & Faturalı",
          description:
            "Tüm hizmetler resmi NACE 70.20.01 (İdari Danışmanlık) ve NACE 90.20.03 (Canlı Sahne Şovları) kapsamında, yazılı sözleşme ve fatura güvencesiyle yürütülür.",
        },
        {
          title: "Sezona ve Projeye Göre Ölçeklenme",
          description:
            "Şantiye etaplarına, fabrika vardiyalarına veya otel doluluk oranlarına göre ekip sayısı ve şov takvimi hızla uyarlanır.",
        },
      ],
    },
    contact: {
      badge: "Hizmet Teklifi",
      titlePart1: "İşletmeniz İçin ",
      titleGold: "Hızlı Teklif Alın",
      subtitle:
        "İhtiyacınızı kısaca yazın; en geç 24 saat içinde yazılı ve net teklifimizi iletelim.",
      directContactLabel: "WhatsApp Hızlı Hat",
      phone: "0507 087 17 89",
      contactPerson: "Teklif & Operasyon Masası",
      emailLabel: "Kurumsal E-Posta",
      email: "iknovaofis@gmail.com",
      instagramLabel: "Sosyal Medya",
      instagram: "@novaofisss",
      locationLabel: "Hizmet Bölgesi",
      locationMain: "Antalya Merkez / Türkiye",
      locationSub: "Antalya, Ege ve Türkiye Geneli",
      formTitle: "24 Saatte Yazılı Teklif İsteyin",
      formSubtitle:
        "İhtiyaç duyduğunuz alanı seçin; talebiniz anında WhatsApp operasyon masamıza ulaşsın.",
      namePlaceholder: "Adınız Soyadınız / Göreviniz",
      hotelPlaceholder: "Otel / Fabrika / Firma Adı",
      phonePlaceholder: "Telefon Numaranız (05XX...)",
      emailPlaceholder: "Kurumsal E-Posta Adresiniz",
      deptPlaceholder: "İhtiyaç Duyulan Hizmet Alanı",
      deptOption1: "Uluslararası İşgücü Koordinasyonu (Otel / Fabrika / İnşaat)",
      deptOption2: "Otel Sahne Şovları, Dans Grupları & Canlı Müzik",
      deptOption3: "Kat Hizmetleri (Housekeeping)",
      deptOption4: "Restoran & Ziyafet Servisi",
      deptOption5: "Depo, Paketleme & Sevkiyat",
      deptOption6: "Kongre, Fuar & Etkinlik Yönetimi",
      deptOption7: "Devlet Destekleri & Teşvik Danışmanlığı",
      msgPlaceholder: "Kısa notunuz (Örn: 15 personel, şantiye/otel adı veya şov programı)...",
      submitIdle: "Teklif Talebini Gönder",
      submitSending: "Gönderiliyor...",
      submitSuccess: "Talebiniz Alındı & WhatsApp Açıldı!",
    },
    footer: {
      description:
        "NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON DANIŞMANLIK VE LİMİTED ŞİRKETİ; oteller, fabrikalar ve inşaat şantiyeleri için uluslararası işgücü koordinasyonu, sahne prodüksiyonu, tesis destek ve devlet teşvik danışmanlığı sunar.",
      col1Title: "Hizmetlerimiz",
      col1Link1: "Uluslararası İşgücü Tedariki",
      col1Link2: "Otel Sahne Şovları & Canlı Müzik",
      col1Link3: "Kat Hizmetleri & F&B Servis",
      col1Link4: "Depo, Paketleme & Kongre",
      col1Link5: "Devlet Destekleri & Teşvikler",
      col2Title: "Kurumsal",
      col2Link1: "Neden NOVA GLOBAL?",
      col2Link2: "Nasıl Çalışırız?",
      col2Link3: "Sıkça Sorulan Sorular",
      col2Link4: "Hızlı Teklif Al",
      col2Link5: "Kadromuza Katılın (Kariyer)",
      col3Title: "İletişim",
      col3Link1: "Yazılı Teklif Formu",
      col3Link2: "WhatsApp Danışma Hattı",
      col3Link3: "Tel: 0507 087 17 89",
      col3Link4: "iknovaofis@gmail.com",
      col3Link5: "Instagram: @novaofisss",
      copyright:
        "© 2026 NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON DANIŞMANLIK VE LİMİTED ŞİRKETİ. Tüm hakları saklıdır.",
      tagline: "Uluslararası İşgücü • Sahne Prodüksiyon • Kurumsal Tesis Çözümleri",
    },
    whatsapp: {
      tooltip: "WhatsApp Hızlı İletişim",
      prefilledText:
        "Merhaba, NOVA GLOBAL hizmetleri hakkında bilgi ve yazılı teklif almak istiyorum.",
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
      badge: "Hotels • Industry • Construction • Live Stage",
      headlinePart1: "Ready Teams & ",
      headlineGold: "Stage Productions ",
      headlinePart2: "For Hotels, Factories & Sites",
      subheadline:
        "Legally permitted international teams with $0 employer flight cost, live stage shows & bands for 5-star resorts, turnkey facility support, and government incentives advisory — one clear partner, transparent budget.",
      badge1: "$0 Employer Flight Cost",
      badge2: "100% Legal & Contracted",
      badge3: "Written Quote in 24 Hours",
      primaryCta: "Request a Proposal",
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
      stat1Value: "Single Contact",
      stat1Label: "Dedicated Field Supervisor",
      stat1Sub: "One accountable partner for every project",
      stat2Value: "$0 Flight Cost",
      stat2Label: "Transparent Fixed Pricing",
      stat2Sub: "Clear budgets upfront with zero hidden fees",
      stat3Value: "Flexible Legal Setup",
      stat3Label: "Laws 6735 & 4857 Compliant",
      stat3Sub: "Direct employer SGK or invoiced lump-sum",
      stat4Value: "24/7 Support",
      stat4Label: "Uninterrupted Continuity",
      stat4Sub: "Antalya, Aegean & nationwide coverage",
    },
    services: {
      badge: "Our Expertise",
      titlePart1: "Clear, Measurable Solutions ",
      titlePart2: "Built Around Your Needs",
      subtitle:
        "We handle complex procedures and field coordination so you can focus on running your business.",
      ctaCard: "Request Quote",
      cardBadge: "Featured",
      filters: [
        { id: "all" as ServiceCategory, label: "All" },
        { id: "workforce" as ServiceCategory, label: "Workforce & Sites" },
        { id: "hospitality" as ServiceCategory, label: "Hotels & Stage" },
        { id: "advisory" as ServiceCategory, label: "Events & Grants" },
      ],
      departments: [
        {
          key: "international_workforce",
          category: "workforce" as ServiceCategory,
          featured: true,
          tag: "Global Workforce",
          title: "International Workforce & Work Permit Coordination",
          description:
            "Pre-vetted, live-interviewed international teams from Nepal, Sri Lanka, Pakistan, and Turkmenistan for hotels, factories, mines, and construction sites — with $0 employer flight cost.",
          features: [
            "Work permits registered directly under your SGK payroll",
            "$0 employer flight cost and zero upfront fees",
            "Live video interviews + 60-day onboarding support",
          ],
        },
        {
          key: "animation_concert",
          category: "hospitality" as ServiceCategory,
          featured: true,
          tag: "Stage & Live Music",
          title: "Hotel Stage Shows, Dance Troupes & Live Music",
          description:
            "Professional international dance revues (Latin, Samba, Ethnic), acrobatics, LED & fire acts, live music bands (lobby duo-trio & after-show), DJ + electric violin, and concept parties for 5-star resorts.",
          features: [
            "Weekly or full-season curated evening stage lineup",
            "Lobby duo-trio, live orchestras & DJ + electric violin",
            "100% contracted, insured & invoiced productions",
          ],
        },
        {
          key: "housekeeping",
          category: "hospitality" as ServiceCategory,
          featured: false,
          tag: "Hotel Operations",
          title: "Housekeeping & Public Areas",
          description:
            "5-star room hygiene, public area care, and laundry flow managed under dedicated NOVA floor supervisors with fixed, predictable budgets.",
          features: [
            "5-star resort hygiene and inspection benchmarks",
            "Daily supervision by on-site NOVA floor leads",
            "Transparent room-based fixed pricing",
          ],
        },
        {
          key: "fb_service",
          category: "hospitality" as ServiceCategory,
          featured: false,
          tag: "Food & Beverage",
          title: "Restaurant & Banquet Service",
          description:
            "Experienced, well-presented service teams for a la carte dining, open buffets, weddings, galas, and corporate banquets.",
          features: [
            "Impeccable table setup and guest service standards",
            "High-volume banquet, gala, and cocktail support",
            "Seamless flow led by our F&B supervisor",
          ],
        },
        {
          key: "warehouse_logistics",
          category: "workforce" as ServiceCategory,
          featured: false,
          tag: "Industry & Logistics",
          title: "Warehouse, Packaging & Dispatch",
          description:
            "Organized teams for receiving, sorting, barcoding, packaging, palletizing, and dispatch preparation across factories and logistics hubs.",
          features: [
            "Palletizing, wrapping, and packaging lines",
            "Accurate barcoding, labeling, and order picking",
            "Rapid scaling for peak shifts and shipments",
          ],
        },
        {
          key: "congress_events",
          category: "advisory" as ServiceCategory,
          featured: false,
          tag: "Corporate Events",
          title: "Congress, Expo & Event Operations",
          description:
            "Guest welcoming, registration desks, accreditation, VIP protocol, and hall coordination at ANFAS, Antalya Expo, and congress hotels nationwide.",
          features: [
            "Multilingual reception and accreditation teams",
            "Stand guidance, VIP protocol & hall logistics",
            "End-to-end on-site supervisor coordination",
          ],
        },
        {
          key: "government_incentives",
          category: "advisory" as ServiceCategory,
          featured: false,
          tag: "Grants & Subsidies",
          title: "Government Incentives & Grants Advisory",
          description:
            "We identify and manage your company's eligible social security employment subsidies, KOSGEB grants, and export/trade fair incentives from filing to payout.",
          features: [
            "SGK employment incentive audits & optimization",
            "KOSGEB grant & support application management",
            "Export & international trade fair subsidy tracking",
          ],
        },
      ],
    },
    workflow: {
      badge: "How It Works",
      titlePart1: "4 Simple Steps to ",
      titleGold: "Effortless Launch",
      subtitle:
        "We remove bureaucracy and coordination overhead, keeping every milestone clear and predictable.",
      stage: "Step",
      steps: [
        {
          number: "01",
          title: "Needs Assessment",
          description:
            "We clarify your headcount, stage calendar, or grant eligibility on the very same day.",
        },
        {
          number: "02",
          title: "Clear Quote & Contract",
          description:
            "Within 24 hours, you receive a transparent written proposal with fixed terms and zero hidden fees.",
        },
        {
          number: "03",
          title: "Selection & Compliance",
          description:
            "You interview candidates live on video while we complete all permits, payroll, or production logistics.",
        },
        {
          number: "04",
          title: "Launch & Ongoing Oversight",
          description:
            "Your team or show lineup launches on schedule with regular supervisor checks and reporting.",
        },
      ],
      bannerTitle: "Request a Free Initial Assessment",
      bannerDesc:
        "Share your scope and receive a clear written proposal within 24 hours.",
      bannerBtn: "Request a Proposal",
    },
    faq: {
      badge: "Frequently Asked Questions",
      title: "Clear Answers Before You Decide",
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
          q: "Which stage shows and live music acts do you offer hotels?",
          a: "We provide weekly or seasonal international dance troupes (Latin, Samba, Ethnic), acrobatics/LED/fire and circus acts, lobby duo-trio live bands, DJ + electric violin performances, and concept night parties.",
        },
        {
          q: "How are invoicing and contracts structured for legal compliance?",
          a: "All operations are 100% contracted and invoiced under NACE 70.20.01 (Administrative Consulting) and NACE 90.20.03 (Live Stage Shows).",
        },
        {
          q: "Which regions do you serve?",
          a: "We serve Antalya (Belek, Kundu, Kemer, Manavgat, Alanya), the Aegean coast (Bodrum, Marmaris, Kusadasi, Didim), and construction sites, industrial zones, and congress centers across Turkey.",
        },
        {
          q: "How quickly can I get a written proposal?",
          a: "Fill out the form below or message us on WhatsApp. We review your scope and deliver a written proposal within 24 hours.",
        },
      ],
    },
    whyUs: {
      badge: "Why NOVA GLOBAL?",
      titlePart1: "5 Clear Reasons ",
      titlePart2: "Executives Choose Us",
      subtitle:
        "A transparent, accountable partner that simplifies compliance and on-site execution.",
      visualTag: "Corporate Assurance",
      visualHeading: "Two Clear Models Built Around Your Project",
      visualSub:
        "Direct employer payroll permits for global staff; fixed invoiced packages for site support and stage shows.",
      visualBadge1Title: "Full Legal Compliance",
      visualBadge1Sub: "Laws 6735 & 4857",
      advantages: [
        {
          title: "Flexible, Fully Compliant Structure",
          description:
            "International staff permits are registered directly under your company's SGK (Law No. 6735); facility support and stage shows are delivered under fixed invoiced packages (Law No. 4857).",
        },
        {
          title: "$0 Employer Flight Cost",
          description:
            "Employers pay zero flight ticket costs in international workforce projects — keeping your budget predictable from day one.",
        },
        {
          title: "One Partner, Fast Execution",
          description:
            "Every engagement is led by a single dedicated coordinator so your management never chases multiple contacts.",
        },
        {
          title: "100% Contracted & Invoiced",
          description:
            "Every project is executed under formal NACE 70.20.01 (Administrative Consulting) and NACE 90.20.03 (Live Stage Shows) agreements.",
        },
        {
          title: "Scalable to Seasons & Shifts",
          description:
            "Headcounts and stage calendars scale effortlessly with construction phases, factory shifts, and hotel occupancy.",
        },
      ],
    },
    contact: {
      badge: "Service Proposal",
      titlePart1: "Request a ",
      titleGold: "Fast Written Proposal",
      subtitle:
        "Tell us briefly what you need and receive a clear written proposal within 24 hours.",
      directContactLabel: "WhatsApp Direct Line",
      phone: "+90 507 087 17 89",
      contactPerson: "Proposals & Operations Desk",
      emailLabel: "Corporate Email",
      email: "iknovaofis@gmail.com",
      instagramLabel: "Social Media",
      instagram: "@novaofisss",
      locationLabel: "Service Area",
      locationMain: "Antalya / Nationwide Turkey",
      locationSub: "Antalya, Aegean & Nationwide Deployment",
      formTitle: "Get Your Written Proposal in 24 Hours",
      formSubtitle:
        "Select your required service and send your inquiry directly to our WhatsApp desk.",
      namePlaceholder: "Your Full Name & Title",
      hotelPlaceholder: "Hotel / Factory / Company Name",
      phonePlaceholder: "Phone Number (+90...)",
      emailPlaceholder: "Corporate Email Address",
      deptPlaceholder: "Required Service Area",
      deptOption1: "International Workforce Coordination (Hotel / Factory / Construction)",
      deptOption2: "Hotel Stage Shows, Dance Troupes & Live Music",
      deptOption3: "Housekeeping & Public Areas",
      deptOption4: "Restaurant & Banquet Service",
      deptOption5: "Warehouse, Packaging & Dispatch",
      deptOption6: "Congress, Expo & Event Operations",
      deptOption7: "Government Incentives & Grants Advisory",
      msgPlaceholder: "Brief note (e.g., 15 staff, project name, or show schedule)...",
      submitIdle: "Send Proposal Request",
      submitSending: "Sending...",
      submitSuccess: "Request Sent & WhatsApp Opened!",
    },
    footer: {
      description:
        "NOVA GLOBAL delivers international workforce coordination, hotel stage productions, turnkey facility support, and government incentives advisory for hotels, factories, and construction projects.",
      col1Title: "Services",
      col1Link1: "International Workforce",
      col1Link2: "Hotel Stage Shows & Live Music",
      col1Link3: "Housekeeping & F&B Service",
      col1Link4: "Warehouse & Congress Ops",
      col1Link5: "Government Grants Advisory",
      col2Title: "Corporate",
      col2Link1: "Why NOVA GLOBAL?",
      col2Link2: "How It Works",
      col2Link3: "FAQ",
      col2Link4: "Request Proposal",
      col2Link5: "Join Our Team (Careers)",
      col3Title: "Contact",
      col3Link1: "Proposal Form",
      col3Link2: "WhatsApp Desk",
      col3Link3: "Tel: +90 507 087 17 89",
      col3Link4: "iknovaofis@gmail.com",
      col3Link5: "Instagram: @novaofisss",
      copyright: "© 2026 NOVA GLOBAL LIMITED. All rights reserved.",
      tagline: "International Workforce • Stage Production • Corporate Solutions",
    },
    whatsapp: {
      tooltip: "Quick Chat on WhatsApp",
      prefilledText:
        "Hello, I would like information and a written proposal for NOVA GLOBAL services.",
    },
  },
};
