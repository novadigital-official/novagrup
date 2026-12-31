import { NextRequest, NextResponse } from "next/server";
import { dispatchLeadNotification } from "@/lib/leadMailer";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: NextRequest): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim().slice(0, 64);
  return request.headers.get("x-real-ip")?.trim().slice(0, 64) || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 500) {
    for (const [k, v] of rateBuckets) {
      if (v.resetAt <= now) rateBuckets.delete(k);
    }
  }
  const existing = rateBuckets.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (existing.count >= RATE_LIMIT_MAX) return true;
  existing.count += 1;
  return false;
}

function asTrimmedString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          code: "RATE_LIMITED",
          error: "Çok fazla talep gönderildi. Lütfen birkaç dakika sonra tekrar deneyin veya WhatsApp'tan yazın.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, code: "INVALID_JSON", error: "Geçersiz form verisi." },
        { status: 400 }
      );
    }

    // Honeypot: bots fill the hidden "website" field
    const honeypot = asTrimmedString(body.website, 200);
    if (honeypot) {
      return NextResponse.json({ success: true, message: "Talebiniz alındı." }, { status: 200 });
    }

    const name = asTrimmedString(body.name, 100);
    const phone = asTrimmedString(body.phone, 32);
    const digitsOnly = phone.replace(/\D/g, "");
    const resolvedHotel = asTrimmedString(body.hotel || body.hotelName, 120) || "Belirtilmedi";
    const email = asTrimmedString(body.email, 120);
    const department = asTrimmedString(body.department, 120) || "Kurumsal Hizmetler";
    const message = asTrimmedString(body.message, 1500);
    const kvkkConsent = body.corpKvkkConsent === true;

    if (name.length < 2 || digitsOnly.length < 9 || digitsOnly.length > 16) {
      return NextResponse.json(
        {
          success: false,
          code: "VALIDATION_ERROR",
          error: "Lütfen geçerli bir ad soyad ve telefon numarası girin.",
        },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        {
          success: false,
          code: "VALIDATION_ERROR",
          error: "Lütfen geçerli bir e-posta adresi girin.",
        },
        { status: 400 }
      );
    }

    if (!kvkkConsent) {
      return NextResponse.json(
        {
          success: false,
          code: "KVKK_REQUIRED",
          error: "Devam etmek için KVKK Aydınlatma Metni onayını işaretleyin.",
        },
        { status: 400 }
      );
    }

    const delivery = await dispatchLeadNotification({
      site: "novaorganizasyon7.com.tr",
      subject: `[NOVA TALEP] ${resolvedHotel} - ${name} (${phone})`,
      fields: {
        "Talep Tipi": "Web Sitesi Teklif ve Ön Değerlendirme Talebi",
        "İşletme / Başvuru Sahibi": resolvedHotel,
        "Ad Soyad": name,
        Telefon: phone,
        "E-Posta": email || "Belirtilmedi",
        "Hizmet Konusu": department,
        "Kısa Özet": message || "-",
      },
    });

    if (!delivery.ok) {
      return NextResponse.json(
        {
          success: false,
          code: "DELIVERY_FAILED",
          error:
            "E-posta bildirimi şu an tamamlanamadı. Talebinizin kaybolmaması için aşağıdaki WhatsApp veya telefon bağlantısıyla doğrudan iletebilirsiniz.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Teklif talebiniz başarıyla alındı." },
      { status: 200 }
    );
  } catch (error) {
    console.error("[api/contact] unexpected error:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json(
      {
        success: false,
        code: "SERVER_ERROR",
        error: "Sunucu hatası oluştu. Lütfen WhatsApp veya telefon ile doğrudan ulaşın.",
      },
      { status: 500 }
    );
  }
}
