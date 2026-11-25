import { NextRequest, NextResponse } from 'next/server';
import { dispatchLeadNotification } from '@/lib/leadMailer';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type = 'corporate', name, phone } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { error: 'Lütfen ad soyad ve telefon numaranızı girin.' },
        { status: 400 }
      );
    }

    if (type === 'candidate') {
      const { district, department, availability, notes } = body;
      await dispatchLeadNotification({
        site: 'novaorganizasyon7.com.tr',
        subject: `[NOVA ADAY BAŞVURUSU] ${name} - ${department || 'Genel'} (${phone})`,
        fields: {
          'Başvuru Tipi': 'Kadro / İş Başvurusu',
          'Ad Soyad': name,
          'Telefon': phone,
          'İlçe': district || 'Belirtilmedi',
          'Departman': department || 'Genel Başvuru',
          'Müsaitlik': availability || 'Hemen',
          'Not': notes || '-'
        }
      });

      return NextResponse.json(
        {
          success: true,
          message: 'Kadro başvurunuz başarıyla alındı. İK birimimiz en kısa sürede sizinle iletişime geçecektir.',
        },
        { status: 200 }
      );
    }

    const { hotel, hotelName, email, department, message } = body;
    const resolvedHotel = hotel || hotelName || 'Belirtilmedi';

    await dispatchLeadNotification({
      site: 'novaorganizasyon7.com.tr',
      subject: `🔥 [NOVA KURUMSAL TEKLİF] ${resolvedHotel} - ${name} (${phone})`,
      fields: {
        'Talep Tipi': 'Kurumsal İşveren / Tesis Teklif Talebi',
        'İşletme / Tesis / Fabrika': resolvedHotel,
        'Yetkili Ad Soyad': name,
        'Telefon': phone,
        'E-Posta': email || 'Belirtilmedi',
        'Hizmet Alanı': department || 'Tüm Operasyon Alanları',
        'Kapsam / Not': message || '-'
      }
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
