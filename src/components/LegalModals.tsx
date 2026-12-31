"use client";

import { useEffect, useRef } from "react";
import { X, ShieldCheck, FileText, Lock, Building } from "lucide-react";

export type LegalModalType = "kvkk" | "gizlilik" | "kullanim" | "kunye" | null;

interface LegalModalProps {
  type: LegalModalType;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!type) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      prevFocus?.focus?.();
    };
  }, [type, onClose]);

  if (!type) return null;

  const contentMap = {
    kvkk: {
      title: "6698 Sayılı KVKK Aydınlatma Metni",
      icon: ShieldCheck,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-neutral-700 leading-relaxed">
          <p>
            <strong>NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ</strong> (“NOVA Global”) olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca veri sorumlusu sıfatıyla kişisel verilerinizin güvenliğine özen göstermekteyiz.
          </p>
          <h4 className="text-[#4A0F1A] font-semibold text-sm">1. Kişisel Verilerin İşlenme Amacı</h4>
          <p>
            İletişim formu, telefon veya e-posta aracılığıyla paylaştığınız ad, soyad, işletme bilgisi ve telefon numaranız yalnızca talep ettiğiniz otel ve tesis operasyon hizmetleri, etkinlik organizasyonu ile çalışma izni, ikamet ve Türkiye özel üniversite öğrenci vizesi danışmanlığı tekliflerinin hazırlanması ve iletişiminin yürütülmesi amacıyla işlenir.
          </p>
          <h4 className="text-[#4A0F1A] font-semibold text-sm">2. Verilerin Aktarılması ve Saklanması</h4>
          <p>
            Kişisel verileriniz yasal zorunluluklar ve yetkili kamu kurumlarının talepleri dışında açık rızanız olmaksızın üçüncü kişilerle paylaşılmaz. WhatsApp bağlantısını kendi tercihinizle kullanmanız halinde ilgili platformun gizlilik koşulları geçerlidir.
          </p>
          <h4 className="text-[#4A0F1A] font-semibold text-sm">3. KVKK 11. Madde Haklarınız</h4>
          <p>
            KVKK 11. madde kapsamındaki bilgi edinme, düzeltme ve silme taleplerinizi <strong>iknovaofis@gmail.com</strong> adresine veya <strong>+90 507 087 17 89</strong> numaralı hattımıza iletebilirsiniz.
          </p>
        </div>
      ),
    },
    gizlilik: {
      title: "Gizlilik ve Çerez Politikası",
      icon: Lock,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-neutral-700 leading-relaxed">
          <p>
            <strong>www.novaorganizasyon7.com.tr</strong>, güvenli bağlantı sağlamak ve açık onayınız halinde anonim ziyaretçi istatistiklerini ölçmek amacıyla teknik ve analitik çerezler (Google Analytics 4 Consent Mode v2) kullanır.
          </p>
          <h4 className="text-[#4A0F1A] font-semibold text-sm">1. Veri Güvenliği</h4>
          <p>
            Sitemiz üzerinden ödeme veya kredi kartı bilgisi alınmaz; tüm bağlantılar SSL şifrelemesi ile korunur.
          </p>
          <h4 className="text-[#4A0F1A] font-semibold text-sm">2. Çerez Tercihleri</h4>
          <p>
            Analitik çerezler varsayılan olarak kapalıdır. Tarayıcı ayarlarınız üzerinden çerezleri dilediğiniz zaman silebilir veya engelleyebilirsiniz.
          </p>
        </div>
      ),
    },
    kullanim: {
      title: "Kullanım Şartları ve 4904 Sayılı Kanun Beyanı",
      icon: FileText,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-neutral-700 leading-relaxed">
          <h4 className="text-[#4A0F1A] font-semibold text-sm">1. 4904 Sayılı Kanun (İŞKUR) Uyum Beyanı</h4>
          <p>
            <strong>NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ</strong>, 4904 sayılı Türkiye İş Kurumu Kanunu kapsamında Özel İstihdam Bürosu değildir; iş arayanlara iş bulma, aday başvurusu toplayarak üçüncü kişilere yerleştirme veya işverenlere işçi/personel temini aracılığı faaliyeti yürütmez.
          </p>
          <h4 className="text-[#4A0F1A] font-semibold text-sm">2. Hizmet Modeli</h4>
          <p>
            Tüm otel ve tesis operasyon hizmetleri, kat hizmetleri, banket/kongre organizasyonu ve izin/vize/teşvik dosya danışmanlık faaliyetleri; bağımsız hizmet veya danışmanlık sözleşmeleri çerçevesinde, yazılı kapsam ve resmi fatura ile yürütülür.
          </p>
          <h4 className="text-[#4A0F1A] font-semibold text-sm">3. İkamet, Öğrenci Vizesi ve Çalışma İzni Danışmanlığı Sınırları</h4>
          <p>
            İkamet izni (e-İkamet), Türkiye&apos;deki özel üniversiteler için öğrenci vizesi ve mevcut çalışanlar için çalışma izni başvuru süreçlerinde sunulan hizmet yalnızca evrak kontrolü, dosya hazırlığı ve resmi süreç rehberliğidir. Kabul kararı ilgili üniversiteye, nihai onay yetkisi münhasıran ilgili konsolosluklara, Göç İdaresi Başkanlığı’na ve Çalışma ve Sosyal Güvenlik Bakanlığı’na aittir; onay garantisi verilmez ve 1136 sayılı Avukatlık Kanunu kapsamına giren hukuki temsil hizmeti sunulmaz.
          </p>
          <h4 className="text-[#4A0F1A] font-semibold text-sm">4. Bilgilendirme Niteliği</h4>
          <p>
            Web sitesindeki içerikler genel bilgilendirme amaçlıdır; kesin kapsam, süre ve bedel karşılıklı imzalanan yazılı sözleşme ile belirlenir.
          </p>
        </div>
      ),
    },
    kunye: {
      title: "Resmi Şirket Künyesi",
      icon: Building,
      body: (
        <div className="space-y-3 text-xs sm:text-sm text-neutral-700 leading-relaxed">
          <div className="p-4 rounded-xl bg-[#F8F5F0] border border-black/10 space-y-2">
            <p><strong>Ticaret Ünvanı:</strong> NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ</p>
            <p><strong>Merkez:</strong> Antalya / Türkiye</p>
            <p><strong>Telefon:</strong> +90 507 087 17 89</p>
            <p><strong>E-Posta:</strong> iknovaofis@gmail.com</p>
            <p><strong>Web:</strong> https://www.novaorganizasyon7.com.tr</p>
            <p><strong>Faaliyet Kapsamı:</strong> Otel ve fabrika operasyon hizmetleri, sahne/animasyon prodüksiyonu, kongre organizasyonu, çalışma izni / ikamet / Türkiye özel üniversite öğrenci vizesi dosya danışmanlığı ve devlet teşvik danışmanlığı (4904 sayılı Kanun kapsamında Özel İstihdam Bürosu değildir). Resmi fatura ve ticari künye bilgileri yazılı teklif/sözleşme aşamasında paylaşılır.</p>
          </div>
        </div>
      ),
    },
  };

  const current = contentMap[type];
  const Icon = current.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="nova-legal-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] bg-white border border-black/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-black/10 flex items-center justify-between bg-[#F8F5F0]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#5B0810]/10 text-[#5B0810]">
              <Icon size={18} />
            </div>
            <h3 id="nova-legal-modal-title" className="text-base font-bold text-[#280408]">
              {current.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="p-1.5 rounded-lg text-neutral-600 hover:text-black cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B0810]/50"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">{current.body}</div>

        <div className="px-6 py-3 border-t border-black/10 bg-[#F8F5F0] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#5B0810] hover:bg-[#3E060C] text-white text-xs font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B0810]/50"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
