"use client";

import { useState, useEffect } from "react";
import { Phone, Mail, MessageCircle, CheckCircle2, AlertCircle } from "lucide-react";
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
    tr: "Türkiye Öğrenci Vizesi ve Özel Üniversite Danışmanlığı",
    en: "Turkey Student Visa & Private University Advisory",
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
  const [submittedWaHref, setSubmittedWaHref] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeLegal, setActiveLegal] = useState<LegalModalType>(null);

  const [corpData, setCorpData] = useState({
    name: "",
    hotelName: "",
    phone: "",
    departmentKey: "residence_permit",
    message: "",
    corpKvkkConsent: false,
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

  const buildInquiryText = () =>
    language === "tr"
      ? `NOVA Global İletişim Talebi\n• Ad Soyad: ${corpData.name.trim()}\n• İşletme / Başvuru Sahibi: ${corpData.hotelName.trim()}\n• Telefon: ${corpData.phone.trim()}\n• Konu: ${departmentLabel}${corpData.message.trim() ? `\n• Not: ${corpData.message.trim()}` : ""}`
      : `NOVA Global Inquiry\n• Name: ${corpData.name.trim()}\n• Company / Applicant: ${corpData.hotelName.trim()}\n• Phone: ${corpData.phone.trim()}\n• Topic: ${departmentLabel}${corpData.message.trim() ? `\n• Note: ${corpData.message.trim()}` : ""}`;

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const digitsOnly = corpData.phone.replace(/\D/g, "");
    if (corpData.name.trim().length < 2 || digitsOnly.length < 9 || digitsOnly.length > 16) {
      const msg =
        language === "tr"
          ? "Lütfen geçerli bir ad soyad ve telefon numarası girin."
          : "Please enter a valid full name and phone number.";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    if (!corpData.corpKvkkConsent) {
      const msg =
        language === "tr"
          ? "Devam etmek için KVKK Aydınlatma Metni onay kutusunu işaretlemelisiniz."
          : "Please check the KVKK privacy notice confirmation box to proceed.";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    const waHref = `${siteConfig.social.whatsappUrl}?text=${encodeURIComponent(buildInquiryText())}`;

    const w = window as Window & { gtag?: (...args: unknown[]) => void };
    w.gtag?.("event", "generate_lead", {
      event_category: "Lead_Form",
      method: "whatsapp",
      department: departmentLabel,
    });

    window.open(waHref, "_blank", "noopener,noreferrer");
    setSubmittedWaHref(waHref);
    toast.success(
      language === "tr"
        ? "Mesajınız WhatsApp için hazırlandı. Açılmazsa aşağıdaki butona tıklayın."
        : "Your message is ready for WhatsApp. Click the button below if it didn't open."
    );
  };

  const handleReset = () => {
    setSubmittedWaHref(null);
    setErrorMsg(null);
    setCorpData({
      name: "",
      hotelName: "",
      phone: "",
      departmentKey: "residence_permit",
      message: "",
      corpKvkkConsent: false,
    });
  };

  return (
    <section
      id="iletisim"
      className="py-12 sm:py-16 lg:py-20 bg-wine-deep text-white border-b border-white/10 scroll-mt-16 sm:scroll-mt-20"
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
                  ? "Bilgilerinizi doldurduğunuzda hazır mesajınız doğrudan WhatsApp hattımıza aktarılır; aynı iş günü içinde dönüş yapalım."
                  : "Fill in your details to send a pre-filled inquiry directly to our WhatsApp line for a same-day response."}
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
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-[#E8C9CE] uppercase tracking-[0.12em] font-semibold">
                <span>{language === "tr" ? "Hizmet Bölgesi ve Görüşme" : "Service Area & Appointments"}</span>
                <span className="whitespace-nowrap">{language === "tr" ? "Antalya ve Ege" : "Antalya & Aegean"}</span>
              </div>
              <p className="text-sm text-white/85 leading-relaxed">
                {language === "tr"
                  ? "Antalya merkezli ekibimizle işletmelerde yerinde keşif yapıyor; izin, özel üniversite kabulü ve öğrenci vizesi başvuruları için randevulu yüz yüze veya çevrimiçi görüşme sağlıyoruz."
                  : "Our Antalya-based team provides on-site assessments and scheduled in-person or online consultations for permits, private university admissions, and student visas."}
              </p>
              <p className="text-xs text-white/75">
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
                <MessageCircle size={14} className="text-[#E8C9CE] shrink-0" />
                <span>{language === "tr" ? "WhatsApp'tan Randevu Planla" : "Schedule via WhatsApp"}</span>
              </a>
            </div>
          </Reveal>

          {/* Right: Warm Ivory Form Sheet (Direct WhatsApp Handoff) */}
          <Reveal delayMs={100} className="lg:col-span-7 bg-[#F7F3EE] text-[#1A1315] rounded-md shadow-xl shadow-black/25 p-6 sm:p-9 lg:p-11">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-[#5B0810]/15">
              <h3 className="text-base sm:text-lg font-semibold text-[#1A1315]">
                {language === "tr" ? "Teklif ve Ön Değerlendirme Formu" : "Proposal & Assessment Form"}
              </h3>
              <span className="text-xs font-medium text-[#5B0810]">
                {language === "tr" ? "Doğrudan WhatsApp'a aktarılır" : "Opens directly in WhatsApp"}
              </span>
            </div>

            {submittedWaHref ? (
              <div className="py-10 text-center space-y-5" role="status">
                <CheckCircle2 size={36} className="text-[#5B0810] mx-auto" />
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-[#1A1315]">
                    {language === "tr" ? "Mesajınız WhatsApp için hazır" : "Your message is ready for WhatsApp"}
                  </h3>
                  <p className="text-sm text-neutral-600 max-w-md mx-auto">
                    {language === "tr"
                      ? "WhatsApp penceresi otomatik açılmadıysa aşağıdaki butonla tek tıkla gönderebilirsiniz."
                      : "If WhatsApp didn't open automatically, click the button below to send your message."}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                  <a
                    href={submittedWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen w-full sm:w-auto min-h-[46px] px-7 rounded-sm bg-[#3B060D] hover:bg-[#5B0810] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle size={16} />
                    <span>{language === "tr" ? "WhatsApp'ta Gönder" : "Open in WhatsApp"}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full sm:w-auto min-h-[46px] px-6 rounded-sm border border-[#5B0810]/25 bg-white hover:bg-[#EFE9E1] text-[#2B0409] font-semibold text-sm cursor-pointer transition-colors"
                  >
                    {language === "tr" ? "Yeni Talep Yaz" : "New Inquiry"}
                  </button>
                </div>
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
                      minLength={2}
                      maxLength={100}
                      placeholder={language === "tr" ? "Adınız soyadınız" : "Your full name"}
                      className="w-full h-12 px-1 bg-transparent border-b border-[#5B0810]/25 text-base sm:text-sm text-[#1A1315] outline-none focus:border-[#5B0810] focus-visible:ring-2 focus-visible:ring-[#5B0810]/30 transition-colors rounded-none"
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
                      maxLength={32}
                      placeholder="+90 5XX XXX XX XX"
                      className="w-full h-12 px-1 bg-transparent border-b border-[#5B0810]/25 text-base sm:text-sm text-[#1A1315] outline-none focus:border-[#5B0810] focus-visible:ring-2 focus-visible:ring-[#5B0810]/30 transition-colors rounded-none"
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
                      maxLength={120}
                      placeholder={language === "tr" ? "İşletme adı veya bireysel başvuru" : "Company or individual"}
                      className="w-full h-12 px-1 bg-transparent border-b border-[#5B0810]/25 text-base sm:text-sm text-[#1A1315] outline-none focus:border-[#5B0810] focus-visible:ring-2 focus-visible:ring-[#5B0810]/30 transition-colors rounded-none"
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
                      className="w-full h-12 px-3 bg-white border border-[#5B0810]/20 rounded-sm text-base sm:text-sm text-[#1A1315] outline-none focus:border-[#5B0810] focus-visible:ring-2 focus-visible:ring-[#5B0810]/30 transition-colors"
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
                    maxLength={1500}
                    value={corpData.message}
                    onChange={handleChange}
                    placeholder={
                      language === "tr"
                        ? "İzin/vize başvuru durumunuzu, hedef özel üniversiteyi veya tesis operasyon kapsamınızı kısaca yazabilirsiniz."
                        : "Share permit/visa details, target private university, or venue operational scope."
                    }
                    className="w-full py-2.5 px-1 bg-transparent border-b border-[#5B0810]/25 text-base sm:text-sm text-[#1A1315] outline-none focus:border-[#5B0810] focus-visible:ring-2 focus-visible:ring-[#5B0810]/30 transition-colors resize-none rounded-none"
                  />
                </div>

                <div className="pt-1 text-xs text-neutral-700">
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
                        ? " kapsamında bilgilerimin WhatsApp üzerinden teklif ve danışmanlık iletişimi için paylaşılmasını onaylıyorum."
                        : " — I consent to sharing my inquiry details via WhatsApp solely for proposal and advisory communication."}
                    </span>
                  </label>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-900 flex items-start gap-2"
                  >
                    <AlertCircle size={16} className="text-red-700 shrink-0 mt-0.5" />
                    <p className="leading-relaxed font-medium">{errorMsg}</p>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-sheen w-full sm:w-auto min-h-[48px] px-9 rounded-sm bg-[#3B060D] hover:bg-[#5B0810] text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#5B0810]/25 inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle size={16} />
                  <span>{language === "tr" ? "WhatsApp'tan Gönder" : "Send via WhatsApp"}</span>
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
