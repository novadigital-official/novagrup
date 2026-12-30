"use client";

import { useState, useEffect } from "react";
import { Phone, Mail, MapPin, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/lib/LanguageContext";
import { LegalModal, LegalModalType } from "./LegalModals";
import { Reveal } from "./Reveal";

const SERVICE_OPTIONS = [
  {
    key: "residence_permit",
    tr: "Antalya İkamet İzni (e-İkamet) Danışmanlığı",
    en: "Antalya Residence Permit (e-Ikamet) Advisory",
  },
  {
    key: "work_permit",
    tr: "İşveren Çalışma İzni (6735) Danışmanlığı",
    en: "Employer Work Permit (Law 6735) Advisory",
  },
  {
    key: "student_visa",
    tr: "Yurt Dışı Öğrenci Vizesi Danışmanlığı",
    en: "Abroad Student Visa Advisory",
  },
  {
    key: "fb_housekeeping",
    tr: "Otel Restoran, Banket ve Kat Hizmetleri",
    en: "Hotel Dining, Banquet & Housekeeping",
  },
  {
    key: "factory_ops",
    tr: "Fabrika, Paketleme ve Depo Operasyonu",
    en: "Factory, Packaging & Warehouse Operations",
  },
  {
    key: "animation_congress",
    tr: "Otel Animasyon, Sahne Şovları ve Kongre",
    en: "Hotel Animation, Stage Shows & Congress",
  },
];

export default function ContactCTA() {
  const { language } = useLanguage();
  const [formState, setFormState] = useState<"idle" | "sending" | "sent">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeLegal, setActiveLegal] = useState<LegalModalType>(null);

  const [corpData, setCorpData] = useState({
    name: "",
    hotelName: "",
    phone: "",
    departmentKey: "residence_permit",
    message: "",
    corpKvkkConsent: false,
    corpWhatsAppConsent: false,
  });

  useEffect(() => {
    const handleServiceSelect = (evt: Event) => {
      const key = (evt as CustomEvent<string>).detail;
      if (SERVICE_OPTIONS.some((opt) => opt.key === key)) {
        setCorpData((prev) => ({ ...prev, departmentKey: key }));
      }
    };

    window.addEventListener("nova-select-service", handleServiceSelect);
    return () => {
      window.removeEventListener("nova-select-service", handleServiceSelect);
    };
  }, []);

  const selectedOption =
    SERVICE_OPTIONS.find((opt) => opt.key === corpData.departmentKey) || SERVICE_OPTIONS[0];
  const departmentLabel = selectedOption[language];

  const handleChange = (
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!corpData.corpKvkkConsent) {
      const msg =
        language === "tr"
          ? "Devam etmek için KVKK Aydınlatma Metni onay kutusunu işaretlemelisiniz."
          : "Please check the KVKK privacy notice confirmation box to proceed.";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    setFormState("sending");

    if (corpData.corpWhatsAppConsent) {
      const waText = encodeURIComponent(
        language === "tr"
          ? `NOVA GLOBAL İletişim Talebi\nAd Soyad: ${corpData.name}\nİşletme / Başvuru Sahibi: ${corpData.hotelName}\nTelefon: ${corpData.phone}\nKonu: ${departmentLabel}\n${corpData.message ? `Not: ${corpData.message}` : ""}`
          : `NOVA GLOBAL Inquiry\nName: ${corpData.name}\nCompany / Applicant: ${corpData.hotelName}\nPhone: ${corpData.phone}\nTopic: ${departmentLabel}\n${corpData.message ? `Note: ${corpData.message}` : ""}`
      );
      window.open(`https://wa.me/905070871789?text=${waText}`, "_blank");
    }

    const w = window as Window & { gtag?: (...args: unknown[]) => void };
    w.gtag?.("event", "generate_lead", {
      event_category: "Lead_Form",
      department: departmentLabel,
    });

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...corpData,
          department: departmentLabel,
        }),
      });

      setFormState("sent");
      toast.success(
        language === "tr"
          ? "Talebiniz alındı. Aynı iş günü içinde dönüş yapacağız."
          : "Request received. We will respond within the same business day."
      );
      setTimeout(() => {
        setFormState("idle");
        setCorpData({
          name: "",
          hotelName: "",
          phone: "",
          departmentKey: "residence_permit",
          message: "",
          corpKvkkConsent: false,
          corpWhatsAppConsent: false,
        });
      }, 4500);
    } catch {
      setFormState("idle");
      toast.error(
        language === "tr"
          ? "Gönderim sırasında bir hata oluştu, lütfen telefon veya WhatsApp ile ulaşın."
          : "Submission failed. Please reach us directly by phone or WhatsApp."
      );
    }
  };

  return (
    <section
      id="iletisim"
      className="py-16 sm:py-24 lg:py-28 bg-wine-deep text-white border-b border-white/10 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Direct Office Info & Appointments */}
          <Reveal className="lg:col-span-5 space-y-5 sm:space-y-6">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
                {language === "tr" ? "Görüşme ve teklif talebi" : "Request a consultation"}
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                {language === "tr"
                  ? "Saha operasyonları veya ikamet, çalışma izni ve öğrenci vizesi dosya danışmanlığı için bilgilerinizi iletin; aynı iş günü içinde dönüş yapalım."
                  : "Share your field operations or residence, work permit, and student visa advisory details for a same-day response."}
              </p>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-white/15 text-sm text-white/85">
              <a href="tel:+905070871789" className="flex items-center gap-3 min-h-[36px] hover:text-white transition-colors">
                <Phone size={15} className="text-[#E8C9CE] shrink-0" />
                <span className="font-semibold text-white">+90 507 087 17 89</span>
              </a>
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 min-h-[36px] hover:text-white transition-colors">
                <Mail size={15} className="text-[#E8C9CE] shrink-0" />
                <span className="break-all">{siteConfig.contact.email}</span>
              </a>
            </div>

            <div className="rounded-md border border-white/15 bg-[#3B060D] p-5 space-y-3">
              <div className="flex items-center justify-between text-xs text-[#E8C9CE] uppercase tracking-[0.14em] font-semibold">
                <span>{language === "tr" ? "Hizmet Bölgesi ve Görüşme" : "Service Area & Appointments"}</span>
                <span>{language === "tr" ? "Antalya ve Ege" : "Antalya & Aegean"}</span>
              </div>
              <p className="text-sm text-white/85 leading-relaxed">
                {language === "tr"
                  ? "Antalya merkezli ekibimizle işletmelerde yerinde keşif yapıyor; izin ve vize başvuruları için randevulu yüz yüze veya çevrimiçi görüşme sağlıyoruz."
                  : "Our Antalya-based team provides on-site assessments and scheduled in-person or online consultations."}
              </p>
              <p className="text-xs text-white/65">
                {language === "tr" ? "Çalışma Saatleri: Pazartesi - Cumartesi, 09:00 - 18:30" : "Hours: Monday - Saturday, 09:00 - 18:30"}
              </p>
              <a
                href={`https://wa.me/905070871789?text=${encodeURIComponent(
                  language === "tr"
                    ? "Merhaba, NOVA Global ile görüşme ve randevu planlamak istiyorum."
                    : "Hello, I would like to schedule a consultation with NOVA Global."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-sm px-4 py-2.5 transition-colors"
              >
                <MapPin size={14} className="text-[#E8C9CE]" />
                <span>{language === "tr" ? "WhatsApp'tan Randevu Planla" : "Schedule via WhatsApp"}</span>
              </a>
            </div>
          </Reveal>

          {/* Right: Warm Ivory Form Sheet */}
          <Reveal delayMs={100} className="lg:col-span-7 bg-[#F7F3EE] text-[#1A1315] rounded-md shadow-xl shadow-black/25 p-6 sm:p-9 lg:p-11">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-[#5B0810]/15">
              <h3 className="text-base sm:text-lg font-semibold text-[#1A1315]">
                {language === "tr" ? "Teklif ve Ön Değerlendirme Formu" : "Proposal & Assessment Form"}
              </h3>
              <span className="text-xs font-medium text-[#5B0810]">
                {language === "tr" ? "Aynı iş günü içinde dönüş" : "Same-day response"}
              </span>
            </div>
            {formState === "sent" ? (
              <div className="py-14 text-center space-y-3">
                <CheckCircle2 size={34} className="text-[#5B0810] mx-auto" />
                <h3 className="text-xl font-semibold text-[#1A1315]">
                  {language === "tr" ? "Talebiniz alındı" : "Request received"}
                </h3>
                <p className="text-sm text-neutral-600 max-w-md mx-auto">
                  {language === "tr"
                    ? "Ekibimiz verdiğiniz iletişim bilgileri üzerinden en kısa sürede dönüş yapacaktır."
                    : "Our team will respond to your inquiry shortly."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5B0810] mb-1.5" htmlFor="corpName">
                      {language === "tr" ? "Ad Soyad" : "Full Name"}
                    </label>
                    <input
                      id="corpName"
                      type="text"
                      name="name"
                      value={corpData.name}
                      onChange={handleChange}
                      required
                      placeholder={language === "tr" ? "Adınız soyadınız" : "Your name"}
                      className="w-full h-12 px-0 bg-transparent border-b border-[#5B0810]/25 text-base sm:text-sm text-[#1A1315] outline-none focus:border-[#5B0810] transition-colors rounded-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5B0810] mb-1.5" htmlFor="corpPhone">
                      {language === "tr" ? "Telefon" : "Phone"}
                    </label>
                    <input
                      id="corpPhone"
                      type="tel"
                      name="phone"
                      value={corpData.phone}
                      onChange={handleChange}
                      required
                      placeholder={language === "tr" ? "+90 5XX XXX XX XX" : "+90 5XX XXX XX XX"}
                      className="w-full h-12 px-0 bg-transparent border-b border-[#5B0810]/25 text-base sm:text-sm text-[#1A1315] outline-none focus:border-[#5B0810] transition-colors rounded-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5B0810] mb-1.5" htmlFor="corpHotel">
                      {language === "tr" ? "İşletme veya Başvuru Sahibi" : "Company or Applicant"}
                    </label>
                    <input
                      id="corpHotel"
                      type="text"
                      name="hotelName"
                      value={corpData.hotelName}
                      onChange={handleChange}
                      required
                      placeholder={language === "tr" ? "İşletme adı veya bireysel başvuru" : "Company or individual"}
                      className="w-full h-12 px-0 bg-transparent border-b border-[#5B0810]/25 text-base sm:text-sm text-[#1A1315] outline-none focus:border-[#5B0810] transition-colors rounded-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5B0810] mb-1.5" htmlFor="corpDept">
                      {language === "tr" ? "Hizmet Konusu" : "Service Area"}
                    </label>
                    <select
                      id="corpDept"
                      name="departmentKey"
                      value={corpData.departmentKey}
                      onChange={handleChange}
                      className="w-full h-12 px-3 bg-white border border-[#5B0810]/20 rounded-sm text-base sm:text-sm text-[#1A1315] outline-none focus:border-[#5B0810] transition-colors"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt.key} value={opt.key}>
                          {opt[language]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5B0810] mb-1.5" htmlFor="corpMessage">
                    {language === "tr" ? "Kısa Özet" : "Brief Notes"}
                  </label>
                  <textarea
                    id="corpMessage"
                    name="message"
                    rows={3}
                    value={corpData.message}
                    onChange={handleChange}
                    placeholder={
                      language === "tr"
                        ? "İzin/vize başvuru durumunuzu veya tesis operasyon kapsamınızı kısaca yazabilirsiniz."
                        : "Share permit/visa details or venue operational scope."
                    }
                    className="w-full py-2.5 px-0 bg-transparent border-b border-[#5B0810]/25 text-base sm:text-sm text-[#1A1315] outline-none focus:border-[#5B0810] transition-colors resize-none rounded-none"
                  />
                </div>

                <div className="space-y-3 pt-1 text-xs text-neutral-700">
                  <label className="flex items-start gap-2.5 cursor-pointer leading-relaxed">
                    <input
                      type="checkbox"
                      name="corpKvkkConsent"
                      checked={corpData.corpKvkkConsent}
                      onChange={handleChange}
                      className="mt-1 w-4 h-4 accent-[#5B0810] shrink-0"
                      required
                    />
                    <span>
                      <button
                        type="button"
                        onClick={() => setActiveLegal("kvkk")}
                        className="font-semibold text-[#5B0810] underline cursor-pointer"
                      >
                        {language === "tr" ? "6698 sayılı KVKK Aydınlatma Metni" : "KVKK Privacy Notice (Law No. 6698)"}
                      </button>
                      {language === "tr"
                        ? " kapsamında iletişim bilgilerimin yalnızca teklif ve danışmanlık iletişimi için işlenmesini onaylıyorum."
                        : " — I consent to the processing of my contact details solely for proposal and advisory communication."}
                    </span>
                  </label>

                  <label className="flex items-start gap-2.5 cursor-pointer leading-relaxed">
                    <input
                      type="checkbox"
                      name="corpWhatsAppConsent"
                      checked={corpData.corpWhatsAppConsent}
                      onChange={handleChange}
                      className="mt-1 w-4 h-4 accent-[#5B0810] shrink-0"
                    />
                    <span>
                      {language === "tr"
                        ? "Gönderim sonrası WhatsApp iletişim penceresi açılsın (isteğe bağlı)."
                        : "Open WhatsApp chat window after submission (optional)."}
                    </span>
                  </label>
                </div>

                {errorMsg && <p className="text-xs text-red-700 font-medium">{errorMsg}</p>}

                <button
                  type="submit"
                  disabled={formState === "sending"}
                  className="btn-sheen w-full sm:w-auto min-h-[48px] px-9 rounded-sm bg-[#3B060D] hover:bg-[#5B0810] text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#5B0810]/25 inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {formState === "sending" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>{language === "tr" ? "Gönderiliyor..." : "Sending..."}</span>
                    </>
                  ) : (
                    <span>{language === "tr" ? "Talebi Gönder" : "Submit Inquiry"}</span>
                  )}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>

      <LegalModal type={activeLegal} onClose={() => setActiveLegal(null)} />
    </section>
  );
}
