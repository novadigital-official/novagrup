import { NextRequest, NextResponse } from 'next/server';
import { dispatchLeadNotification } from '@/lib/leadMailer';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, hotel, hotelName, email, department, message } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { error: 'Lütfen ad soyad ve telefon numaranızı girin.' },
        { status: 400 }
      );
    }

    const resolvedHotel = hotel || hotelName || 'Belirtilmedi';

    await dispatchLeadNotification({
      site: 'novaorganizasyon7.com.tr',
      subject: `[NOVA KURUMSAL TEKLİF] ${resolvedHotel} - ${name} (${phone})`,
      fields: {
        'Talep Tipi': 'Kurumsal Hizmet Teklif Talebi',
        'İşletme / Otel / Tesis': resolvedHotel,
        'Yetkili Ad Soyad': name,
        'Telefon': phone,
        'E-Posta': email || 'Belirtilmedi',
        'Hizmet Alanı': department || 'Kurumsal Hizmetler',
        'Kapsam / Not': message || '-',
      },
    });

    return NextResponse.json(
      { success: true, message: 'Teklif talebiniz başarıyla alındı.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Sunucu hatası. Lütfen tekrar deneyin.' },
      { status: 500 }
    );
  }
}
