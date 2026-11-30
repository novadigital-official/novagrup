"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Building2,
  Phone,
  User,
  MessageSquare,
  MessageCircle,
  Mail,
  Loader2,
  CheckCircle2,
  ShieldCheck,
  Clock,
  MapPin,
  Layers,
  Briefcase,
  Users,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/lib/LanguageContext";

function InstagramIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function ContactCTA() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<"corporate" | "candidate">("corporate");
  const [formState, setFormState] = useState<"idle" | "sending" | "sent">("idle");

  // Corporate Form Data
  const [corpData, setCorpData] = useState({
    name: "",
    hotelName: "",
    phone: "",
    department: "Uluslararası İşgücü Koordinasyonu (Otel / Sanayi / İnşaat)",
    message: "",
    corpKvkkConsent: true,
    corpWhatsAppConsent: true,
  });

  // Candidate Form Data
  const [candidateData, setCandidateData] = useState({
    name: "",
    phone: "",
    district: "Kepez / Antalya",
    department: "Kat Hizmetleri & Housekeeping Ekipleri",
    availability: "Hemen Başlayabilirim",
    notes: "",
    candKvkkConsent: true,
    candWhatsAppConsent: true,
  });

  // URL Hash Listener & Service Card Pre-selection Listener
  useEffect(() => {
    const serviceKeyToOption: Record<string, string> = {
      international_workforce: "Uluslararası İşgücü Koordinasyonu (Otel / Sanayi / İnşaat)",
      animation_concert: "Otel Sahne Şovları, Dans Grupları & Canlı Müzik",
      housekeeping: "Kat Hizmetleri (Housekeeping)",
      fb_service: "Restoran & Ziyafet Servisi",
      warehouse_logistics: "Depo, Paketleme & Sevkiyat",
      congress_events: "Kongre, Fuar & Etkinlik Yönetimi",
      government_incentives: "Devlet Destekleri & Teşvik Danışmanlığı",
    };

    const handleServiceSelect = (evt: Event) => {
      const key = (evt as CustomEvent<string>).detail;
      const mapped = serviceKeyToOption[key];
      if (mapped) {
        setActiveTab("corporate");
        setCorpData((prev) => ({ ...prev, department: mapped }));
      }
    };

    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === "#kadro-basvuru" || hash === "#kariyer") {
        setActiveTab("candidate");
      } else if (hash === "#iletisim" || hash === "#teklif") {
        setActiveTab("corporate");
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    window.addEventListener("nova-select-service", handleServiceSelect);
    return () => {
      window.removeEventListener("hashchange", handleHash);
      window.removeEventListener("nova-select-service", handleServiceSelect);
    };
  }, []);

  const handleCorpChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const { checked } = e.target as HTMLInputElement;
      setCorpData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setCorpData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleCandidateChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const { checked } = e.target as HTMLInputElement;
      setCandidateData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setCandidateData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Submit Corporate Proposal Request
  const handleCorpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!corpData.corpKvkkConsent) {
      alert(language === "tr" ? "Lütfen KVKK Aydınlatma Metni'ni onaylayın." : "Please agree to the privacy statement.");
      return;
    }
    setFormState("sending");

    // Open WhatsApp synchronously on user gesture so iOS Safari never blocks it
    if (corpData.corpWhatsAppConsent) {
      const waText = encodeURIComponent(
        `🏛️ *NOVA GLOBAL — KURUMSAL OPERASYON VE HİZMET TALEBİ*\n\n` +
        `👤 *Yetkili:* ${corpData.name}\n` +
        `🏨 *İşletme / Otel / Tesis:* ${corpData.hotelName}\n` +
        `📞 *İletişim Tel:* ${corpData.phone}\n` +
        `🏢 *Talep Edilen Hizmet Alanı:* ${corpData.department}\n` +
        (corpData.message ? `📝 *Talep / Operasyon Notu:* ${corpData.message}\n` : "") +
        `\n_novaorganizasyon7.com.tr kurumsal operasyon masası üzerinden iletildi._`
      );
      window.open(`https://wa.me/905070871789?text=${waText}`, "_blank");
    }

    const w = window as Window & { gtag?: (...args: unknown[]) => void };
    w.gtag?.("event", "generate_lead", {
      event_category: "Corporate_B2B",
      department: corpData.department,
    });

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "corporate", ...corpData }),
      });

      setFormState("sent");
      setTimeout(() => {
        setFormState("idle");
        setCorpData({
          name: "",
          hotelName: "",
          phone: "",
          department: "Uluslararası İşgücü Koordinasyonu (Otel / Sanayi / İnşaat)",
          message: "",
          corpKvkkConsent: true,
          corpWhatsAppConsent: true,
        });
      }, 4000);
    } catch {
      setFormState("idle");
    }
  };

  // Submit Candidate Application
  const handleCandidateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateData.candKvkkConsent) {
      alert(language === "tr" ? "Lütfen Çalışan Adayı KVKK Aydınlatma Metni'ni onaylayın." : "Please agree to the candidate privacy statement.");
      return;
    }
    setFormState("sending");

    // Open WhatsApp synchronously on user gesture so iOS Safari never blocks it
    if (candidateData.candWhatsAppConsent) {
      const waText = encodeURIComponent(
        `👷 *NOVA GLOBAL — KADRO İSTİHDAM VE İŞ BAŞVURUSU*\n\n` +
        `👤 *Aday Adı Soyadı:* ${candidateData.name}\n` +
        `📞 *İletişim Tel:* ${candidateData.phone}\n` +
        `📍 *İkamet İlçesi:* ${candidateData.district}\n` +
        `🏢 *Çalışmak İstenen Alan:* ${candidateData.department}\n` +
        `⏱️ *İşe Başlama Durumu:* ${candidateData.availability}\n` +
        (candidateData.notes ? `📝 *Deneyim / Not:* ${candidateData.notes}\n` : "") +
        `\n_NOVA GLOBAL kendi bünyesinde SGK'lı istihdam değerlendirmesi için iletilmiştir._`
      );
      window.open(`https://wa.me/905070871789?text=${waText}`, "_blank");
    }

    const w = window as Window & { gtag?: (...args: unknown[]) => void };
    w.gtag?.("event", "generate_lead", {
      event_category: "Corporate_B2B",
      department: corpData.department,
    });

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "candidate", ...candidateData }),
      });

      setFormState("sent");
      setTimeout(() => {
        setFormState("idle");
        setCandidateData({
          name: "",
          phone: "",
          district: "Kepez / Antalya",
          department: "Kat Hizmetleri & Housekeeping Ekipleri",
          availability: "Hemen Başlayabilirim",
          notes: "",
          candKvkkConsent: true,
          candWhatsAppConsent: true,
        });
      }, 4000);
    } catch {
      setFormState("idle");
    }
  };

  return (
    <section id="iletisim" className="scroll-mt-20 relative py-5 sm:py-6 bg-gradient-to-b from-brand-deeper via-brand-dark to-brand-darkest overflow-hidden text-white">
      {/* Anchor for Candidate jump */}
      <div id="kadro-basvuru" className="absolute -top-20" />

      {/* Subtle background grid & glowing accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(212,175,55,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.3) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-0 right-1/4 w-[380px] h-[380px] bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[320px] h-[320px] bg-brand-light/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          
          {/* LEFT COLUMN: Fast Info & Direct Contact Channels (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-3"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-gold/10 text-gold border border-gold/30 mb-1.5">
                {activeTab === "corporate" ? (
                  <>
                    <Clock size={11} className="text-gold" />
                    <span>{language === "tr" ? "Hızlı İletişim & Teklif" : "Direct Advisory & Proposal"}</span>
                  </>
                ) : (
                  <>
                    <Users size={11} className="text-gold" />
                    <span>{language === "tr" ? "Kariyer & İşe Alım" : "Careers & Hiring"}</span>
                  </>
                )}
              </span>

              <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-white tracking-tight leading-snug">
                {activeTab === "corporate" ? (
                  language === "tr" ? (
                    <>
                      Tesisiniz İçin <span className="text-gradient-gold">Hemen Teklif Alın</span>
                    </>
                  ) : (
                    <>
                      Request an <span className="text-gradient-gold">Operations Proposal</span>
                    </>
                  )
                ) : (
                  language === "tr" ? (
                    <>
                      Kendi SGK&apos;lı <span className="text-gradient-gold">Kadromuza Katılın</span>
                    </>
                  ) : (
                    <>
                      Join Our <span className="text-gradient-gold">Direct Payroll Team</span>
                    </>
                  )
                )}
              </h2>

              <p className="mt-1.5 text-white/70 text-xs font-light leading-relaxed">
                {activeTab === "corporate" ? (
                  language === "tr"
                    ? "Otel ve kurumsal tesisler için tanımlı kapsamda departman işletimi sunuyoruz. Detayları iletin, en geç 24 saat içinde teklifimizi hazırlayalım."
                    : "Defined-scope department management and facility operations. Submit your scope to receive a tailored proposal within 24 hours."
                ) : (
                  language === "tr"
                    ? "Otel ve tesis departman operasyonlarımızda, NOVA GLOBAL bordrosunda tam SGK, servis ve yemek olanaklarıyla görev alacak çalışma arkadaşları arıyoruz."
                    : "Join our dedicated operational teams across our partner facilities, directly employed under NOVA GLOBAL payroll with statutory benefits."
                )}
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-2">
              {/* WhatsApp Card */}
              <a
                href={siteConfig.social.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Saha Koordinasyon WhatsApp"
                className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-gold/50 hover:bg-white/[0.08] transition-all duration-300 group shadow-md"
              >
                <div className="w-9 h-9 rounded-lg bg-gold/15 border border-gold/30 flex items-center justify-center flex-shrink-0 group-hover:scale-105 group-hover:bg-gold group-hover:text-brand-deeper transition-all duration-300 text-gold">
                  <MessageCircle size={17} />
                </div>
                <div>
                  <p className="text-gold/80 text-[10px] font-bold uppercase tracking-wider">
                    {activeTab === "corporate"
                      ? (language === "tr" ? "Saha Koordinasyon WhatsApp" : "Field Coordination WhatsApp")
                      : (language === "tr" ? "İK & Başvuru Danışma" : "HR & Recruitment WhatsApp")}
                  </p>
                  <p className="text-white font-black text-sm group-hover:text-gold transition-colors">
                    0507 087 17 89
                  </p>
                </div>
              </a>

              {/* Email Card */}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                aria-label="Email"
                className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-gold/50 hover:bg-white/[0.08] transition-all duration-300 group shadow-md"
              >
                <div className="w-9 h-9 rounded-lg bg-gold/15 border border-gold/30 flex items-center justify-center flex-shrink-0 group-hover:scale-105 group-hover:bg-gold group-hover:text-brand-deeper transition-all duration-300 text-gold">
                  <Mail size={17} />
                </div>
                <div>
                  <p className="text-gold/80 text-[10px] font-bold uppercase tracking-wider">
                    {activeTab === "corporate"
                      ? (language === "tr" ? "Kurumsal E-Posta" : "Corporate Email")
                      : (language === "tr" ? "İnsan Kaynakları" : "HR Email")}
                  </p>
                  <p className="text-white font-black text-sm group-hover:text-gold transition-colors">
                    iknovaofis@gmail.com
                  </p>
                </div>
              </a>

              {/* Instagram Card */}
              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-gold/50 hover:bg-white/[0.08] transition-all duration-300 group shadow-md"
              >
                <div className="w-9 h-9 rounded-lg bg-gold/15 border border-gold/30 flex items-center justify-center flex-shrink-0 group-hover:scale-105 group-hover:bg-gold group-hover:text-brand-deeper transition-all duration-300 text-gold">
                  <InstagramIcon size={17} />
                </div>
                <div>
                  <p className="text-gold/80 text-[10px] font-bold uppercase tracking-wider">
                    {language === "tr" ? "Sosyal Medya" : "Social Media"}
                  </p>
                  <p className="text-white font-black text-sm group-hover:text-gold transition-colors">
                    @novaofisss
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Dual Tab Segmented Card (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div className="bg-white/[0.04] backdrop-blur-2xl rounded-2xl p-3.5 sm:p-5 border border-white/15 shadow-xl relative h-full flex flex-col justify-between">
              
              {/* Apple-style Segmented Tab Switcher with Clear Gap and Separation */}
              <div className="grid grid-cols-2 gap-2 p-1 mb-3 rounded-xl bg-black/50 border border-white/15">
                <button
                  type="button"
                  onClick={() => setActiveTab("corporate")}
                  className={`py-2 px-2.5 rounded-lg text-xs sm:text-sm font-bold text-center transition-all cursor-pointer ${
                    activeTab === "corporate"
                      ? "bg-gradient-to-r from-gold to-gold-light text-brand-deeper shadow-md"
                      : "text-white/65 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {language === "tr" ? "Kurumsal Hizmet Teklifi (B2B)" : "Corporate Proposal (B2B)"}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("candidate")}
                  className={`py-2 px-2.5 rounded-lg text-xs sm:text-sm font-bold text-center transition-all cursor-pointer ${
                    activeTab === "candidate"
                      ? "bg-gradient-to-r from-gold to-gold-light text-brand-deeper shadow-md"
                      : "text-white/65 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {language === "tr" ? "Kadromuza Katılın (İş)" : "Join Our Payroll"}
                </button>
              </div>

              {/* TAB 1: B2B CORPORATE PROPOSAL FORM */}
              {activeTab === "corporate" && (
                <div className="flex-grow flex flex-col justify-between">
                  {/* Header */}
                  <div className="mb-3">
                    <h3 className="text-base sm:text-lg font-bold text-white mb-0.5 flex items-center gap-2">
                      <Building2 size={17} className="text-gold" />
                      <span>{language === "tr" ? "Tesisiniz İçin Hızlı Operasyon & Hizmet Teklifi" : "Request an Operations & Service Proposal"}</span>
                    </h3>
                    <p className="text-white/50 text-xs font-light">
                      {language === "tr"
                        ? "Tesisinizin ihtiyaç duyduğu operasyon alanlarını iletin; teklifiniz anında WhatsApp operasyon masamıza düşsün."
                        : "Submit your facility's operational requirements to receive a tailored proposal directly via WhatsApp."}
                    </p>
                  </div>

                  <form onSubmit={handleCorpSubmit} className="space-y-2.5 flex-grow flex flex-col justify-between">
                    <div className="space-y-2.5">
                      {/* Name & Hotel Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div className="relative">
                          <label htmlFor="corp-name" className="sr-only">Adınız Soyadınız</label>
                          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30">
                            <User size={14} />
                          </div>
                          <input
                            id="corp-name"
                            type="text"
                            name="name"
                            value={corpData.name}
                            onChange={handleCorpChange}
                            placeholder={language === "tr" ? "Adınız Soyadınız / Göreviniz" : "Your Name & Title"}
                            required
                            className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/15 rounded-xl text-white text-xs sm:text-sm placeholder:text-white/30 focus:outline-none focus:border-gold focus:bg-white/[0.08] transition-all"
                          />
                        </div>

                        <div className="relative">
                          <label htmlFor="corp-hotel" className="sr-only">İşletme / Otel Adı</label>
                          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30">
                            <Building2 size={14} />
                          </div>
                          <input
                            id="corp-hotel"
                            type="text"
                            name="hotelName"
                            value={corpData.hotelName}
                            onChange={handleCorpChange}
                            placeholder={language === "tr" ? "İşletme / Otel / Firma Adı" : "Hotel / Facility Name"}
                            required
                            className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/15 rounded-xl text-white text-xs sm:text-sm placeholder:text-white/30 focus:outline-none focus:border-gold focus:bg-white/[0.08] transition-all"
                          />
                        </div>
                      </div>

                      {/* Phone Number */}
                      <div className="relative">
                        <label htmlFor="corp-phone" className="sr-only">Telefon Numaranız</label>
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30">
                          <Phone size={14} />
                        </div>
                        <input
                          id="corp-phone"
                          type="tel"
                          name="phone"
                          value={corpData.phone}
                          onChange={handleCorpChange}
                          placeholder={language === "tr" ? "Telefon Numaranız (05XX...)" : "Phone Number (+90...)"}
                          required
                          className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/15 rounded-xl text-white text-xs sm:text-sm placeholder:text-white/30 focus:outline-none focus:border-gold focus:bg-white/[0.08] transition-all"
                        />
                      </div>

                      {/* Department Select */}
                      <div className="relative">
                        <label htmlFor="corp-department" className="sr-only">Hizmet Alanı</label>
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none">
                          <Layers size={14} />
                        </div>
                        <select
                          id="corp-department"
                          name="department"
                          value={corpData.department}
                          onChange={handleCorpChange}
                          className="w-full pl-9 pr-3 py-2 bg-brand-dark border border-white/15 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:border-gold transition-all cursor-pointer"
                        >
                          <option value="Uluslararası İşgücü Koordinasyonu (Otel / Sanayi / İnşaat)">Uluslararası İşgücü Koordinasyonu (Otel / Sanayi / İnşaat)</option>
                          <option value="Otel Sahne Şovları, Dans Grupları & Canlı Müzik">Otel Sahne Şovları, Dans Grupları & Canlı Müzik</option>
                          <option value="Kat Hizmetleri (Housekeeping)">Kat Hizmetleri (Housekeeping)</option>
                          <option value="Restoran & Ziyafet Servisi">Restoran & Ziyafet Servisi</option>
                          <option value="Depo, Paketleme & Sevkiyat">Depo, Paketleme & Sevkiyat</option>
                          <option value="Kongre, Fuar & Etkinlik Yönetimi">Kongre, Fuar & Etkinlik Yönetimi</option>
                          <option value="Devlet Destekleri & Teşvik Danışmanlığı">Devlet Destekleri & Teşvik Danışmanlığı</option>
                          <option value="Tüm Operasyon Alanları (Entegre Tesis Destek)">Tüm Operasyon Alanları (Entegre Tesis Destek)</option>
                        </select>
                      </div>

                      {/* Optional Note */}
                      <div className="relative">
                        <label htmlFor="corp-message" className="sr-only">Operasyon Notu</label>
                        <div className="absolute left-3 top-2.5 text-white/30">
                          <MessageSquare size={14} />
                        </div>
                        <textarea
                          id="corp-message"
                          name="message"
                          value={corpData.message}
                          onChange={handleCorpChange}
                          placeholder={language === "tr" ? "Tahmini kapsam (Oda sayısı, kuver, metraj veya operasyon notunuz - Opsiyonel)..." : "Estimated scope, department size, or specific notes (Optional)..."}
                          rows={2}
                          className="w-full pl-9 pr-3 py-1.5 bg-white/5 border border-white/15 rounded-xl text-white text-xs sm:text-sm placeholder:text-white/30 focus:outline-none focus:border-gold focus:bg-white/[0.08] transition-all resize-none"
                        />
                      </div>
                      {/* 1. KVKK Aydınlatma Onayı (Zorunlu) */}
                      <label className="flex items-start gap-2 text-[10px] text-white/70 cursor-pointer pt-0.5">
                        <input
                          type="checkbox"
                          name="corpKvkkConsent"
                          checked={corpData.corpKvkkConsent}
                          onChange={handleCorpChange}
                          className="mt-0.5 accent-gold cursor-pointer"
                        />
                        <span>
                          {language === "tr" ? (
                            <>
                              <strong className="text-white">KVKK Aydınlatma Metni’ni</strong> okudum ve bilgilendirildim.
                            </>
                          ) : (
                            <>
                              I acknowledge and accept the <strong className="text-white">Privacy Notice</strong>.
                            </>
                          )}
                        </span>
                      </label>

                      {/* 2. WhatsApp Aktarım Onayı (Açık Rıza) */}
                      <label className="flex items-start gap-2 text-[10px] text-white/60 cursor-pointer">
                        <input
                          type="checkbox"
                          name="corpWhatsAppConsent"
                          checked={corpData.corpWhatsAppConsent}
                          onChange={handleCorpChange}
                          className="mt-0.5 accent-gold cursor-pointer"
                        />
                        <span>
                          {language === "tr"
                            ? "Hizmet talebimin teklif ve iletişim amacıyla WhatsApp operasyon hattına aktarılmasını kabul ediyorum."
                            : "I consent to transmitting my inquiry to the WhatsApp operations channel."}
                        </span>
                      </label>
                    </div>

                    {/* Submit CTA */}
                    <button
                      type="submit"
                      disabled={formState !== "idle"}
                      className="w-full mt-2 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-gold via-gold-bright to-gold text-brand-deeper font-extrabold text-xs sm:text-sm hover:shadow-xl hover:shadow-gold/30 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {formState === "idle" && (
                        <>
                          <Send size={14} />
                          <span>{language === "tr" ? "Hizmet Talebini WhatsApp'a İlet" : "Send Proposal Request via WhatsApp"}</span>
                        </>
                      )}
                      {formState === "sending" && (
                        <>
                          <Loader2 size={14} className="animate-spin" />
                          <span>{language === "tr" ? "İletiliyor..." : "Sending..."}</span>
                        </>
                      )}
                      {formState === "sent" && (
                        <>
                          <CheckCircle2 size={14} className="text-emerald-800" />
                          <span>{language === "tr" ? "Talebiniz Alındı & WhatsApp Açıldı!" : "Request Sent & WhatsApp Opened!"}</span>
                        </>
                      )}
                    </button>
                  </form>

                  {/* Corporate Legal Notice */}
                  <p className="mt-1.5 text-center text-[10px] text-white/40 leading-normal">
                    {language === "tr"
                      ? "Operasyonlar NOVA GLOBAL’in kendi bordrolu kadrosu ve saha amirleriyle 4857 sayılı İş Kanunu kapsamında yürütülür."
                      : "All operations are executed under independent service contracts with NOVA GLOBAL's direct payroll teams."}
                  </p>
                </div>
              )}

              {/* TAB 2: CANDIDATE / JOB APPLICATION FORM */}
              {activeTab === "candidate" && (
                <div className="flex-grow flex flex-col justify-between">
                  {/* Header */}
                  <div className="mb-3">
                    <h3 className="text-base sm:text-lg font-bold text-white mb-0.5 flex items-center gap-2">
                      <Briefcase size={17} className="text-gold" />
                      <span>{language === "tr" ? "NOVA Kadrosuna Katılın (İş Başvurusu)" : "Join NOVA Direct Payroll"}</span>
                    </h3>
                    <p className="text-white/50 text-xs font-light">
                      {language === "tr"
                        ? "Yürüttüğümüz tesis operasyonlarımızda NOVA GLOBAL bordrosunda görev alacak çalışma arkadaşları arıyoruz."
                        : "Apply to join NOVA GLOBAL's direct operational payroll across our partner facilities."}
                    </p>
                  </div>

                  <form onSubmit={handleCandidateSubmit} className="space-y-2.5 flex-grow flex flex-col justify-between">
                    <div className="space-y-2.5">
                      {/* Name & Phone Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div className="relative">
                          <label htmlFor="cand-name" className="sr-only">Adınız Soyadınız</label>
                          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30">
                            <User size={14} />
                          </div>
                          <input
                            id="cand-name"
                            type="text"
                            name="name"
                            value={candidateData.name}
                            onChange={handleCandidateChange}
                            placeholder={language === "tr" ? "Adınız Soyadınız" : "Full Name"}
                            required
                            className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/15 rounded-xl text-white text-xs sm:text-sm placeholder:text-white/30 focus:outline-none focus:border-gold focus:bg-white/[0.08] transition-all"
                          />
                        </div>

                        <div className="relative">
                          <label htmlFor="cand-phone" className="sr-only">Telefon Numaranız</label>
                          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30">
                            <Phone size={14} />
                          </div>
                          <input
                            id="cand-phone"
                            type="tel"
                            name="phone"
                            value={candidateData.phone}
                            onChange={handleCandidateChange}
                            placeholder={language === "tr" ? "Telefon Numaranız (05XX...)" : "Phone Number (+90...)"}
                            required
                            className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/15 rounded-xl text-white text-xs sm:text-sm placeholder:text-white/30 focus:outline-none focus:border-gold focus:bg-white/[0.08] transition-all"
                          />
                        </div>
                      </div>

                      {/* District & Availability Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div className="relative">
                          <label htmlFor="cand-district" className="sr-only">Çalışma / İkamet Bölgesi</label>
                          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none">
                            <MapPin size={14} />
                          </div>
                          <select
                            id="cand-district"
                            name="district"
                            value={candidateData.district}
                            onChange={handleCandidateChange}
                            className="w-full pl-9 pr-3 py-2 bg-brand-dark border border-white/15 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:border-gold transition-all cursor-pointer"
                          >
                            <option value="Merkez / Şehir İçi Tesisler">Merkez / Şehir İçi Tesisler</option>
                            <option value="Sahil / Resort Oteller">Sahil / Resort Oteller</option>
                            <option value="Tüm Bölgeler (Lojmanlı / Seyahat Edebilir)">Tüm Bölgeler (Lojmanlı / Seyahat Edebilir)</option>
                            <option value="Diğer / Belirtilecek">Diğer / Belirtilecek</option>
                          </select>
                        </div>

                        <div className="relative">
                          <label htmlFor="cand-avail" className="sr-only">İşe Başlama Durumu</label>
                          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none">
                            <Clock size={14} />
                          </div>
                          <select
                            id="cand-avail"
                            name="availability"
                            value={candidateData.availability}
                            onChange={handleCandidateChange}
                            className="w-full pl-9 pr-3 py-2 bg-brand-dark border border-white/15 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:border-gold transition-all cursor-pointer"
                          >
                            <option value="Hemen Başlayabilirim">Hemen Başlayabilirim</option>
                            <option value="3-5 Gün İçinde">3-5 Gün İçinde</option>
                            <option value="15 Gün İçinde">15 Gün İçinde</option>
                            <option value="Sezon Başında">Sezon Başında</option>
                          </select>
                        </div>
                      </div>

                      {/* Desired Department */}
                      <div className="relative">
                        <label htmlFor="cand-dept" className="sr-only">Görev Almak İstediğiniz Departman</label>
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none">
                          <Briefcase size={14} />
                        </div>
                        <select
                          id="cand-dept"
                          name="department"
                          value={candidateData.department}
                          onChange={handleCandidateChange}
                          className="w-full pl-9 pr-3 py-2 bg-brand-dark border border-white/15 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:border-gold transition-all cursor-pointer"
                        >
                          <option value="Kat Hizmetleri & Housekeeping Ekipleri">Kat Hizmetleri (Housekeeping)</option>
                          <option value="Restoran Servis & Ziyafet Ekipleri">Restoran & Ziyafet Servisi</option>
                          <option value="Otel Sahne Şovları & Canlı Müzik Ekipleri">Otel Sahne Şovları & Canlı Müzik</option>
                          <option value="Depo İçi Paketleme & Sevkiyat Ekipleri">Depo, Paketleme & Sevkiyat</option>
                          <option value="Kongre & Fuar Saha Ekipleri">Kongre, Fuar & Etkinlik</option>
                          <option value="Genel Başvuru (Açık Pozisyonlar)">Genel Başvuru (En Uygun Açık Pozisyon)</option>
                        </select>
                      </div>

                      {/* Optional Notes */}
                      <div className="relative">
                        <label htmlFor="cand-notes" className="sr-only">Deneyim / Not</label>
                        <div className="absolute left-3 top-2.5 text-white/30">
                          <MessageSquare size={14} />
                        </div>
                        <textarea
                          id="cand-notes"
                          name="notes"
                          value={candidateData.notes}
                          onChange={handleCandidateChange}
                          placeholder={language === "tr" ? "Daha önceki deneyimleriniz, hijyen belgesi vb. belirtmek istediğiniz notlar (Opsiyonel)..." : "Previous work experience or notes (Optional)..."}
                          rows={2}
                          className="w-full pl-9 pr-3 py-1.5 bg-white/5 border border-white/15 rounded-xl text-white text-xs sm:text-sm placeholder:text-white/30 focus:outline-none focus:border-gold focus:bg-white/[0.08] transition-all resize-none"
                        />
                      </div>

                      {/* 1. KVKK Çalışan Adayı Aydınlatma Onayı (Zorunlu) */}
                      <label className="flex items-start gap-2 text-[10px] text-white/70 cursor-pointer pt-0.5">
                        <input
                          type="checkbox"
                          name="candKvkkConsent"
                          checked={candidateData.candKvkkConsent}
                          onChange={handleCandidateChange}
                          className="mt-0.5 accent-gold cursor-pointer"
                        />
                        <span>
                          {language === "tr" ? (
                            <>
                              <strong className="text-white">Çalışan Adayı KVKK Aydınlatma Metni’ni</strong> okudum ve bilgilendirildim.
                            </>
                          ) : (
                            <>
                              I acknowledge and accept the <strong className="text-white">Candidate Privacy Notice</strong>.
                            </>
                          )}
                        </span>
                      </label>

                      {/* 2. WhatsApp Aktarım Onayı (Açık Rıza) */}
                      <label className="flex items-start gap-2 text-[10px] text-white/60 cursor-pointer">
                        <input
                          type="checkbox"
                          name="candWhatsAppConsent"
                          checked={candidateData.candWhatsAppConsent}
                          onChange={handleCandidateChange}
                          className="mt-0.5 accent-gold cursor-pointer"
                        />
                        <span>
                          {language === "tr"
                            ? "Başvuru özetimin İK değerlendirmesi amacıyla WhatsApp hattına aktarılmasını kabul ediyorum."
                            : "I consent to the transmission of my application details to the WhatsApp recruitment channel."}
                        </span>
                      </label>
                    </div>

                    {/* Submit Candidate CTA */}
                    <button
                      type="submit"
                      disabled={formState !== "idle"}
                      className="w-full mt-2 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-gold via-gold-bright to-gold text-brand-deeper font-extrabold text-xs sm:text-sm hover:shadow-xl hover:shadow-gold/30 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {formState === "idle" && (
                        <>
                          <Send size={14} />
                          <span>{language === "tr" ? "Kadro Başvurusunu WhatsApp'a İlet" : "Submit Application via WhatsApp"}</span>
                        </>
                      )}
                      {formState === "sending" && (
                        <>
                          <Loader2 size={14} className="animate-spin" />
                          <span>{language === "tr" ? "Başvuru İletiliyor..." : "Submitting..."}</span>
                        </>
                      )}
                      {formState === "sent" && (
                        <>
                          <CheckCircle2 size={14} className="text-emerald-800" />
                          <span>{language === "tr" ? "Başvurunuz Alındı & WhatsApp Açıldı!" : "Application Sent & WhatsApp Opened!"}</span>
                        </>
                      )}
                    </button>
                  </form>

                  {/* Candidate Informational Notice */}
                  <div className="mt-1.5 px-2.5 py-1 rounded-lg bg-white/[0.02] border border-gold/15 text-[10px] text-white/60 text-center leading-normal">
                    <span className="text-gold font-medium">Kariyer Notu:</span> Tüm başvurular doğrudan NOVA GLOBAL bordrolu kadrosu içindir. Adaylardan ücret veya komisyon talep edilmez.
                  </div>
                </div>
              )}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
