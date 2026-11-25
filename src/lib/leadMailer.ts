import tls from 'tls';

export interface LeadMailPayload {
  site: string;
  subject: string;
  fields: Record<string, string | number | undefined | null>;
}

function sendViaGmailSmtp(user: string, pass: string, to: string, subject: string, bodyText: string): Promise<boolean> {
  return new Promise((resolve) => {
    const cleanPass = pass.replace(/\s+/g, '');
    const socket = tls.connect(465, 'smtp.gmail.com', { servername: 'smtp.gmail.com' });
    let buffer = '';
    let step = 0;
    const timer = setTimeout(() => {
      socket.destroy();
      resolve(false);
    }, 8000);

    const b64 = (s: string) => Buffer.from(s, 'utf8').toString('base64');
    const encodedSubject = `=?UTF-8?B?${b64(subject)}?=`;
    const msg = [
      `From: "Nova Lead Radar" <${user}>`,
      `To: ${to}`,
      `Subject: ${encodedSubject}`,
      `MIME-Version: 1.0`,
      `Content-Type: text/plain; charset=UTF-8`,
      `Content-Transfer-Encoding: 8bit`,
      ``,
      bodyText,
      `.`
    ].join('\r\n');

    const commands = [
      `EHLO novaglobal.local`,
      `AUTH LOGIN`,
      b64(user),
      b64(cleanPass),
      `MAIL FROM:<${user}>`,
      `RCPT TO:<${to}>`,
      `DATA`,
      msg,
      `QUIT`
    ];

    socket.on('data', (chunk) => {
      buffer += chunk.toString('utf8');
      const lines = buffer.split('\r\n');
      buffer = lines.pop() || '';
      for (const line of lines) {
        if (!/^\d{3} /.test(line)) continue;
        const code = parseInt(line.slice(0, 3), 10);
        if (code >= 400) {
          clearTimeout(timer);
          socket.destroy();
          resolve(false);
          return;
        }
        if (step < commands.length) {
          socket.write(commands[step++] + '\r\n');
        } else {
          clearTimeout(timer);
          socket.end();
          resolve(true);
        }
      }
    });

    socket.on('error', () => {
      clearTimeout(timer);
      resolve(false);
    });
  });
}

export async function dispatchLeadNotification({ site, subject, fields }: LeadMailPayload): Promise<boolean> {
  const to = process.env.LEAD_NOTIFY_TO || 'iknovaofis@gmail.com';
  const smtpUser = process.env.LEAD_SMTP_USER || 'iknovaofis@gmail.com';
  const smtpPass = process.env.LEAD_SMTP_PASS || '';

  const lines = [
    `=== YENİ WEB SİTESİ FORM TALEBİ (${site}) ===`,
    `Tarih/Saat: ${new Date().toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' })}`,
    ``
  ];
  for (const [k, v] of Object.entries(fields)) {
    if (v !== undefined && v !== null && String(v).trim() !== '') {
      lines.push(`• ${k}: ${v}`);
    }
  }
  const bodyText = lines.join('\n');

  if (smtpPass) {
    const ok = await sendViaGmailSmtp(smtpUser, smtpPass, to, subject, bodyText);
    if (ok) return true;
  }

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${to}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: subject, _Site: site, ...fields }),
      signal: AbortSignal.timeout(6000)
    });
    return res.ok;
  } catch {
    return false;
  }
}
