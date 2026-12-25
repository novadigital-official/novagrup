"use client";

import { useState, useEffect } from "react";
import { Phone, Mail, MapPin, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/lib/LanguageContext";
import { LegalModal, LegalModalType } from "./LegalModals";
import { Reveal } from "./Reveal";

export default function ContactCTA() {
  const { language } = useLanguage();
  const [formState, setFormState] = useState<"idle" | "sending" | "sent">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeLegal, setActiveLegal] = useState<LegalModalType>(null);

  const [corpData, setCorpData] = useState({
    name: "",
    hotelName: "",
    phone: "",
    department: "Otel Restoran, Servis ve Banket Operasyonu",
    message: "",
    corpKvkkConsent: false,
    corpWhatsAppConsent: false,
  });

  useEffect(() => {
    const serviceKeyToOption: Record<string, string> = {
      fb_service: "Otel Restoran, Servis ve Banket Operasyonu",
      factory_ops: "Fabrika, Paketleme ve Depo Saha Operasyonu",
      housekeeping: "Otel Kat Hizmetleri ve Genel Alan Temizliği",
      animation_concert: "Otel Animasyon, Sahne Şovları ve Canlı Müzik",
      permit_visa_advisory: "Çalışma İzni, İkamet ve Öğrenci Vizesi Danışmanlığı",
      congress_events: "Kongre Organizasyonu, SGK ve KOSGEB Teşvikleri",
    };

    const handleServiceSelect = (evt: Event) => {
      const key = (evt as CustomEvent<string>).detail;
      const mapped = serviceKeyToOption[key];
      if (mapped) {
        setCorpData((prev) => ({ ...prev, department: mapped }));
      }
    };

    window.addEventListener("nova-select-service", handleServiceSelect);
    return () => {
      window.removeEventListener("nova-select-service", handleServiceSelect);
    };
  }, []);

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
        `NOVA GLOBAL İletişim Talebi\n` +
          `Yetkili / Ad Soyad: ${corpData.name}\n` +
          `İşletme / Kurum: ${corpData.hotelName}\n` +
          `Telefon: ${corpData.phone}\n` +
          `Konu: ${corpData.department}\n` +
          (corpData.message ? `Not: ${corpData.message}` : "")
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
        body: JSON.stringify(corpData),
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
          department: "Otel Restoran, Servis ve Banket Operasyonu",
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
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E8C9CE]">
                {language === "tr" ? "Merkez Ofis ve İletişim" : "Head Office & Contact"}
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
                {language === "tr" ? "Görüşme ve teklif talebi" : "Request a consultation"}
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                {language === "tr"
                  ? "Otel restoranı, kat hizmetleri, fabrika operasyonu veya çalışma izni, Antalya ikamet ve öğrenci vizesi danışmanlığı için bilgilerinizi iletin; aynı iş günü içinde dönüş yapalım."
                  : "Share your hotel, factory operations, or permit/visa advisory details for a same-day response."}
              </p>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-white/15 text-sm text-white/85">
              <a href="tel:+905070871789" className="flex items-center gap-3 min-h-[36px] hover:text-white transition-colors">
                <Phone size={15} className="text-[#E8C9CE] shrink-0" />
                <span className="font-semibold text-white">0507 087 17 89</span>
              </a>
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 min-h-[36px] hover:text-white transition-colors">
                <Mail size={15} className="text-[#E8C9CE] shrink-0" />
                <span className="break-all">{siteConfig.contact.email}</span>
              </a>
            </div>

            <div className="rounded-md border border-white/15 bg-[#3B060D] p-5 space-y-3">
              <div className="flex items-center justify-between text-xs text-[#E8C9CE] uppercase tracking-[0.14em] font-semibold">
                <span>{language === "tr" ? "Hizmet Bölgesi ve Görüşme" : "Service Area & Appointments"}</span>
                <span>Antalya · Ege</span>
              </div>
              <p className="text-sm text-white/85 leading-relaxed">
                {language === "tr"
                  ? "Antalya merkezli ekibimizle işletme yerinde keşif yapıyor veya randevulu yüz yüze/çevrimiçi görüşme sağlıyoruz."
                  : "Our Antalya-based team provides on-site briefings and scheduled in-person or online consultations."}
              </p>
              <p className="text-xs text-white/65">
                {language === "tr" ? "Çalışma Saatleri: Pazartesi - Cumartesi, 09:00 - 18:30" : "Hours: Monday - Saturday, 09:00 - 18:30"}
              </p>
              <a
                href={`https://wa.me/905070871789?text=${encodeURIComponent(
                  "Merhaba, NOVA Global ile görüşme ve randevu planlamak istiyorum."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-sm px-4 py-2.5 transition-colors"
              >
                <MapPin size={14} className="text-[#E8C9CE]" />
                <span>{language === "tr" ? "WhatsApp'tan Randevu Planla" : "Schedule via WhatsApp"}</span>
              </a>
            </div>

            <p className="text-xs text-white/65 leading-relaxed pt-2 border-t border-white/15">
              {language === "tr"
                ? "Şirketimiz 4904 sayılı Kanun kapsamında Özel İstihdam Bürosu değildir; iş bulma aracılığı yapmaz. Vize, ikamet ve çalışma izni süreçlerinde yalnızca dosya hazırlık rehberliği sunulur; nihai karar yetkisi ilgili resmi kurumlara aittir."
                : "NOVA Global is not a private employment agency under Turkish Law No. 4904. For visa and permit applications, we strictly provide document guidance; final decisions rest solely with official authorities."}
            </p>
          </Reveal>

          {/* Right: Warm Ivory Form Sheet (16px inputs prevent iOS auto-zoom) */}
          <Reveal delayMs={100} className="lg:col-span-7 bg-[#F7F3EE] text-[#1A1315] rounded-md shadow-xl shadow-black/25 p-6 sm:p-9 lg:p-11">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-[#5B0810]/15">
              <h3 className="text-base sm:text-lg font-semibold text-[#1A1315]">
                {language === "tr" ? "Hızlı Teklif ve Ön Değerlendirme" : "Quick Proposal Request"}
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
                      placeholder="05XX XXX XX XX"
                      className="w-full h-12 px-0 bg-transparent border-b border-[#5B0810]/25 text-base sm:text-sm text-[#1A1315] outline-none focus:border-[#5B0810] transition-colors rounded-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5B0810] mb-1.5" htmlFor="corpHotel">
                      {language === "tr" ? "Otel, Fabrika veya Başvuru Sahibi" : "Company or Applicant"}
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
                      name="department"
                      value={corpData.department}
                      onChange={handleChange}
                      className="w-full h-12 px-0 bg-transparent border-b border-[#5B0810]/25 text-base sm:text-sm text-[#1A1315] outline-none focus:border-[#5B0810] transition-colors rounded-none"
                    >
                      <option value="Otel Restoran, Servis ve Banket Operasyonu">
                        Otel Restoran, Servis ve Banket Operasyonu
                      </option>
                      <option value="Fabrika, Paketleme ve Depo Saha Operasyonu">
                        Fabrika, Paketleme ve Depo Saha Operasyonu
                      </option>
                      <option value="Otel Kat Hizmetleri ve Genel Alan Temizliği">
                        Otel Kat Hizmetleri ve Genel Alan Temizliği
                      </option>
                      <option value="Otel Animasyon, Sahne Şovları ve Canlı Müzik">
                        Otel Animasyon, Sahne Şovları ve Canlı Müzik
                      </option>
                      <option value="Çalışma İzni, İkamet ve Öğrenci Vizesi Danışmanlığı">
                        Çalışma İzni, İkamet ve Öğrenci Vizesi Danışmanlığı
                      </option>
                      <option value="Kongre Organizasyonu, SGK ve KOSGEB Teşvikleri">
                        Kongre Organizasyonu, SGK ve KOSGEB Teşvikleri
                      </option>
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
                        ? "Tesis kapsamı, sezon tarihleri veya izin/vize dosya talebinizi kısaca yazabilirsiniz."
                        : "Share venue scope, dates, or permit/visa advisory details."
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
                        6698 sayılı KVKK Aydınlatma Metni
                      </button>
                      {" "}kapsamında iletişim bilgilerimin yalnızca teklif ve danışmanlık iletişimi için işlenmesini onaylıyorum.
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
                      Gönderim sonrası WhatsApp iletişim penceresi açılsın (isteğe bağlı).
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
                      <span>Gönderiliyor...</span>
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
