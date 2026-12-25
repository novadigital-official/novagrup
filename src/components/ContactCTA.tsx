"use client";

import { useState, useEffect } from "react";
import { Phone, Mail, MapPin, CheckCircle2, Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/lib/LanguageContext";
import { LegalModal, LegalModalType } from "./LegalModals";

export default function ContactCTA() {
  const { language } = useLanguage();
  const [formState, setFormState] = useState<"idle" | "sending" | "sent">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeLegal, setActiveLegal] = useState<LegalModalType>(null);

  const [corpData, setCorpData] = useState({
    name: "",
    hotelName: "",
    phone: "",
    department: "Kat Hizmetleri ve Tesis Temizlik Operasyonu",
    message: "",
    corpKvkkConsent: false,
    corpWhatsAppConsent: false,
  });

  useEffect(() => {
    const serviceKeyToOption: Record<string, string> = {
      housekeeping: "Kat Hizmetleri ve Tesis Temizlik Operasyonu",
      fb_service: "Banket, Gala ve Salon Servis Operasyonu",
      work_permit: "Çalışma İzni Dosya Hazırlık Danışmanlığı",
      permit_visa_advisory: "İkamet İzni (Oturma İzni) Dosya Danışmanlığı",
      congress_events: "Kongre, Fuar ve Kurumsal Etkinlik Yönetimi",
      government_incentives: "SGK Teşvikleri ve KOSGEB Danışmanlığı",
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
      setErrorMsg(
        language === "tr"
          ? "Devam etmek için KVKK Aydınlatma Metni onay kutusunu işaretlemelisiniz."
          : "Please check the KVKK privacy notice confirmation box to proceed."
      );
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
      setTimeout(() => {
        setFormState("idle");
        setCorpData({
          name: "",
          hotelName: "",
          phone: "",
          department: "Kat Hizmetleri ve Tesis Temizlik Operasyonu",
          message: "",
          corpKvkkConsent: false,
          corpWhatsAppConsent: false,
        });
      }, 4500);
    } catch {
      setFormState("idle");
    }
  };

  return (
    <section id="iletisim" className="py-24 sm:py-28 bg-white scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left: Direct Office Info & Interactive Google Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#5B0810]">
                {language === "tr" ? "Merkez Ofis ve İletişim" : "Head Office & Contact"}
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#181516] tracking-[-0.025em]">
                {language === "tr" ? "Görüşme ve teklif talebi" : "Request a consultation"}
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {language === "tr"
                  ? "Otel operasyon hizmetleri, tesis temizliği, çalışma izni, ikamet veya öğrenci vizesi danışmanlığı için bilgilerinizi iletin; aynı iş günü içinde dönüş yapalım."
                  : "Share your hotel operations, work permit, residence, or student visa advisory details for a same-day response."}
              </p>
            </div>

            <div className="space-y-3.5 pt-4 border-t border-black/10 text-sm text-neutral-700">
              <a href="tel:05070871789" className="flex items-center gap-3 hover:text-[#5B0810] transition-colors">
                <Phone size={15} className="text-[#5B0810] shrink-0" />
                <span className="font-semibold text-[#181516]">0507 087 17 89</span>
              </a>
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 hover:text-[#5B0810] transition-colors">
                <Mail size={15} className="text-[#5B0810] shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={15} className="text-[#5B0810] shrink-0 mt-0.5" />
                <span>{siteConfig.company.address}</span>
              </div>
              <p className="text-xs text-neutral-500 pt-1">
                Pazartesi - Cumartesi, 09:00 - 18:30 | MERSİS: {siteConfig.company.mersis}
              </p>
            </div>

            <div className="rounded-md overflow-hidden border border-black/10 bg-[#F5F2ED]">
              <iframe
                title="NOVA Global Antalya Merkez Ofis Konumu"
                src="https://maps.google.com/maps?q=K%C3%BClt%C3%BCr%20Mahallesi%203856%20Sokak%20Kepez%20Antalya&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="200"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full"
              />
            </div>

            <p className="text-xs text-neutral-500 leading-relaxed pt-2 border-t border-black/10">
              {language === "tr"
                ? "Şirketimiz 4904 sayılı Kanun kapsamında Özel İstihdam Bürosu değildir; iş bulma aracılığı yapmaz. Vize, ikamet ve çalışma izni süreçlerinde yalnızca dosya hazırlık rehberliği sunulur; nihai karar yetkisi ilgili resmi kurumlara aittir."
                : "NOVA Global is not a private employment agency under Turkish Law No. 4904. For visa and permit applications, we strictly provide document guidance; final decisions rest solely with official authorities."}
            </p>
          </div>

          {/* Right: Clean Architectural Borderless Form */}
          <div className="lg:col-span-7 pt-2">
            {formState === "sent" ? (
              <div className="py-16 text-center space-y-3 border border-black/10 rounded-md p-8">
                <CheckCircle2 size={34} className="text-[#5B0810] mx-auto" />
                <h3 className="text-xl font-semibold text-[#181516]">
                  {language === "tr" ? "Talebiniz alındı" : "Request received"}
                </h3>
                <p className="text-sm text-neutral-600 max-w-md mx-auto">
                  {language === "tr"
                    ? "Ekibimiz verdiğiniz iletişim bilgileri üzerinden en kısa sürede dönüş yapacaktır."
                    : "Our team will respond to your inquiry shortly."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2" htmlFor="corpName">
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
                      className="w-full h-12 px-0 bg-transparent border-b border-black/25 text-sm text-[#181516] outline-none focus:border-[#5B0810] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2" htmlFor="corpPhone">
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
                      className="w-full h-12 px-0 bg-transparent border-b border-black/25 text-sm text-[#181516] outline-none focus:border-[#5B0810] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2" htmlFor="corpHotel">
                      {language === "tr" ? "Otel / Firma veya Başvuru Sahibi" : "Company or Applicant"}
                    </label>
                    <input
                      id="corpHotel"
                      type="text"
                      name="hotelName"
                      value={corpData.hotelName}
                      onChange={handleChange}
                      required
                      placeholder={language === "tr" ? "İşletme adı veya bireysel başvuru" : "Company or individual"}
                      className="w-full h-12 px-0 bg-transparent border-b border-black/25 text-sm text-[#181516] outline-none focus:border-[#5B0810] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2" htmlFor="corpDept">
                      {language === "tr" ? "Hizmet Konusu" : "Service Area"}
                    </label>
                    <select
                      id="corpDept"
                      name="department"
                      value={corpData.department}
                      onChange={handleChange}
                      className="w-full h-12 px-0 bg-transparent border-b border-black/25 text-sm text-[#181516] outline-none focus:border-[#5B0810] transition-colors"
                    >
                      <option value="Kat Hizmetleri ve Tesis Temizlik Operasyonu">
                        Kat Hizmetleri ve Tesis Temizlik Operasyonu
                      </option>
                      <option value="Banket, Gala ve Salon Servis Operasyonu">
                        Banket, Gala ve Salon Servis Operasyonu
                      </option>
                      <option value="Çalışma İzni Dosya Hazırlık Danışmanlığı">
                        Çalışma İzni Dosya Hazırlık Danışmanlığı
                      </option>
                      <option value="İkamet İzni (Oturma İzni) Dosya Danışmanlığı">
                        İkamet İzni (Oturma İzni) Dosya Danışmanlığı
                      </option>
                      <option value="Öğrenci Vizesi Başvuru Dosyası Danışmanlığı">
                        Öğrenci Vizesi Başvuru Dosyası Danışmanlığı
                      </option>
                      <option value="Kongre, Fuar ve Kurumsal Etkinlik Yönetimi">
                        Kongre, Fuar ve Kurumsal Etkinlik Yönetimi
                      </option>
                      <option value="SGK Teşvikleri ve KOSGEB Danışmanlığı">
                        SGK Teşvikleri ve KOSGEB Danışmanlığı
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2" htmlFor="corpMessage">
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
                    className="w-full py-3 px-0 bg-transparent border-b border-black/25 text-sm text-[#181516] outline-none focus:border-[#5B0810] transition-colors resize-none"
                  />
                </div>

                <div className="space-y-3 pt-2 text-xs text-neutral-600">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      name="corpKvkkConsent"
                      checked={corpData.corpKvkkConsent}
                      onChange={handleChange}
                      className="mt-0.5 accent-[#5B0810]"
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

                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      name="corpWhatsAppConsent"
                      checked={corpData.corpWhatsAppConsent}
                      onChange={handleChange}
                      className="mt-0.5 accent-[#5B0810]"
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
                  className="px-8 h-12 rounded-md bg-[#5B0810] hover:bg-[#3E060C] text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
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
          </div>
        </div>
      </div>

      <LegalModal type={activeLegal} onClose={() => setActiveLegal(null)} />
    </section>
  );
}
