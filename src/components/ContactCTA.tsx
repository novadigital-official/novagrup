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
    department: "Otel Sahne Şovları ve Canlı Müzik Prodüksiyonu",
    message: "",
    corpKvkkConsent: false,
    corpWhatsAppConsent: false,
  });

  useEffect(() => {
    const serviceKeyToOption: Record<string, string> = {
      animation_concert: "Otel Sahne Şovları ve Canlı Müzik Prodüksiyonu",
      congress_events: "Kongre, Fuar ve Kurumsal Etkinlik Yönetimi",
      fb_service: "Gala, Banket ve Ziyafet Organizasyonu",
      housekeeping: "Otel ve Tesis Temizlik Hizmetleri",
      government_incentives: "Devlet Destekleri ve Teşvik Danışmanlığı",
      corporate_advisory: "Kurumsal Süreç ve Mevzuat Danışmanlığı",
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
        `NOVA GLOBAL Kurumsal Teklif Talebi\n` +
          `Yetkili: ${corpData.name}\n` +
          `İşletme / Tesis: ${corpData.hotelName}\n` +
          `Telefon: ${corpData.phone}\n` +
          `Hizmet Alanı: ${corpData.department}\n` +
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
          department: "Otel Sahne Şovları ve Canlı Müzik Prodüksiyonu",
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
    <section id="iletisim" className="py-20 sm:py-24 bg-white scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#6B1525]">
                {language === "tr" ? "Kurumsal İletişim" : "Corporate Contact"}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#2B0910] tracking-tight">
                {language === "tr" ? "Kurumsal teklif alın" : "Request a corporate proposal"}
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed">
                {language === "tr"
                  ? "Etkinlik takviminiz, otel sahne programı, tesis temizliği veya teşvik danışmanlığı için bilgilerinizi iletin; 24 saat içinde yazılı teklif sunalım."
                  : "Share your event schedule, stage production, facility hygiene, or grant advisory requirements for a written proposal within 24 hours."}
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-black/10 text-sm text-neutral-700">
              <a href="tel:05070871789" className="flex items-center gap-3 hover:text-[#6B1525] transition-colors">
                <Phone size={16} className="text-[#6B1525] shrink-0" />
                <span className="font-semibold">0507 087 17 89</span>
              </a>
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 hover:text-[#6B1525] transition-colors">
                <Mail size={16} className="text-[#6B1525] shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-[#6B1525] shrink-0 mt-0.5" />
                <span>{siteConfig.company.address}</span>
              </div>
            </div>

            <p className="text-xs text-neutral-500 leading-relaxed bg-[#F8F5F0] p-4 rounded-xl border border-black/[0.07]">
              {language === "tr"
                ? "Not: Bu form yalnızca kurumsal hizmet ve danışmanlık teklif talepleri içindir. Şirketimiz 4904 sayılı Kanun kapsamında Özel İstihdam Bürosu değildir; iş başvurusu veya işçi temini aracılığı yapılmamaktadır."
                : "Note: This form is strictly for corporate service and advisory proposals. NOVA Global is not a private employment agency under Turkish Law No. 4904."}
            </p>
          </div>

          {/* Right: Clean Corporate Form */}
          <div className="lg:col-span-7 bg-[#F8F5F0] border border-black/10 rounded-2xl p-6 sm:p-8">
            {formState === "sent" ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 size={36} className="text-[#6B1525] mx-auto" />
                <h3 className="text-xl font-bold text-[#2B0910]">
                  {language === "tr" ? "Talebiniz alındı" : "Proposal request received"}
                </h3>
                <p className="text-sm text-neutral-600 max-w-md mx-auto">
                  {language === "tr"
                    ? "Proje sorumlularımız yazılı teklif ve ön görüşme için en kısa sürede dönüş yapacaktır."
                    : "Our project team will contact you shortly with a written proposal."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#2B0910] mb-1.5" htmlFor="corpName">
                      {language === "tr" ? "Yetkili Ad Soyad" : "Full Name"}
                    </label>
                    <input
                      id="corpName"
                      type="text"
                      name="name"
                      value={corpData.name}
                      onChange={handleChange}
                      required
                      placeholder={language === "tr" ? "Adınız soyadınız" : "Your name"}
                      className="w-full h-11 px-3.5 rounded-lg bg-white border border-black/15 text-sm text-[#2B0910] outline-none focus:border-[#6B1525]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#2B0910] mb-1.5" htmlFor="corpPhone">
                      {language === "tr" ? "Telefon Numarası" : "Phone Number"}
                    </label>
                    <input
                      id="corpPhone"
                      type="tel"
                      name="phone"
                      value={corpData.phone}
                      onChange={handleChange}
                      required
                      placeholder="05XX XXX XX XX"
                      className="w-full h-11 px-3.5 rounded-lg bg-white border border-black/15 text-sm text-[#2B0910] outline-none focus:border-[#6B1525]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#2B0910] mb-1.5" htmlFor="corpHotel">
                      {language === "tr" ? "Otel / Firma Adı" : "Hotel / Company Name"}
                    </label>
                    <input
                      id="corpHotel"
                      type="text"
                      name="hotelName"
                      value={corpData.hotelName}
                      onChange={handleChange}
                      required
                      placeholder={language === "tr" ? "İşletme veya tesis adı" : "Company name"}
                      className="w-full h-11 px-3.5 rounded-lg bg-white border border-black/15 text-sm text-[#2B0910] outline-none focus:border-[#6B1525]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#2B0910] mb-1.5" htmlFor="corpDept">
                      {language === "tr" ? "Hizmet Alanı" : "Service Area"}
                    </label>
                    <select
                      id="corpDept"
                      name="department"
                      value={corpData.department}
                      onChange={handleChange}
                      className="w-full h-11 px-3 rounded-lg bg-white border border-black/15 text-sm text-[#2B0910] outline-none focus:border-[#6B1525]"
                    >
                      <option value="Otel Sahne Şovları ve Canlı Müzik Prodüksiyonu">
                        Otel Sahne Şovları ve Canlı Müzik Prodüksiyonu
                      </option>
                      <option value="Kongre, Fuar ve Kurumsal Etkinlik Yönetimi">
                        Kongre, Fuar ve Kurumsal Etkinlik Yönetimi
                      </option>
                      <option value="Gala, Banket ve Ziyafet Organizasyonu">
                        Gala, Banket ve Ziyafet Organizasyonu
                      </option>
                      <option value="Otel ve Tesis Temizlik Hizmetleri">
                        Otel ve Tesis Temizlik Hizmetleri
                      </option>
                      <option value="Devlet Destekleri ve Teşvik Danışmanlığı">
                        Devlet Destekleri ve Teşvik Danışmanlığı
                      </option>
                      <option value="Kurumsal Süreç ve Mevzuat Danışmanlığı">
                        Kurumsal Süreç ve Mevzuat Danışmanlığı
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#2B0910] mb-1.5" htmlFor="corpMessage">
                    {language === "tr" ? "Proje / Talep Özeti" : "Project Scope"}
                  </label>
                  <textarea
                    id="corpMessage"
                    name="message"
                    rows={3}
                    value={corpData.message}
                    onChange={handleChange}
                    placeholder={
                      language === "tr"
                        ? "Etkinlik tarihi, sahne takvimi, tesis metrekaresi veya danışmanlık kapsamını kısaca yazabilirsiniz."
                        : "Event dates, venue scope, or advisory requirements."
                    }
                    className="w-full p-3.5 rounded-lg bg-white border border-black/15 text-sm text-[#2B0910] outline-none focus:border-[#6B1525]"
                  />
                </div>

                {/* EXPLICIT UNCHECKED KVKK & WHATSAPP CONSENTS */}
                <div className="space-y-2.5 pt-1 text-xs text-neutral-700">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      name="corpKvkkConsent"
                      checked={corpData.corpKvkkConsent}
                      onChange={handleChange}
                      className="mt-0.5 accent-[#6B1525]"
                      required
                    />
                    <span>
                      <button
                        type="button"
                        onClick={() => setActiveLegal("kvkk")}
                        className="font-semibold text-[#6B1525] underline cursor-pointer"
                      >
                        6698 sayılı KVKK Aydınlatma Metni
                      </button>
                      {" "}kapsamında iletişim bilgilerimin yalnızca teklif ve kurumsal iletişim amacıyla işlenmesini onaylıyorum.
                    </span>
                  </label>

                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      name="corpWhatsAppConsent"
                      checked={corpData.corpWhatsAppConsent}
                      onChange={handleChange}
                      className="mt-0.5 accent-[#6B1525]"
                    />
                    <span>
                      Talebi gönderdikten sonra WhatsApp üzerinden hızlı iletişim penceresi açılsın (isteğe bağlı).
                    </span>
                  </label>
                </div>

                {errorMsg && <p className="text-xs text-red-700 font-medium">{errorMsg}</p>}

                <button
                  type="submit"
                  disabled={formState === "sending"}
                  className="w-full h-12 rounded-xl bg-[#6B1525] hover:bg-[#4A0F1A] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {formState === "sending" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Gönderiliyor...</span>
                    </>
                  ) : (
                    <span>{language === "tr" ? "Kurumsal Teklif İste" : "Send Proposal Request"}</span>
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
