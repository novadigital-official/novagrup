import tls from "tls";

export interface LeadMailPayload {
  site: string;
  subject: string;
  fields: Record<string, string | number | undefined | null>;
}

export interface LeadDispatchResult {
  ok: boolean;
  channel?: "resend" | "smtp" | "formsubmit";
  reason?: string;
}

function sanitizeHeaderLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, 200);
}

function escapeSmtpBody(body: string): string {
  return body.replace(/\r?\n/g, "\r\n").replace(/^\./gm, "..");
}

function sendViaGmailSmtp(
  user: string,
  pass: string,
  to: string,
  subject: string,
  bodyText: string
): Promise<{ ok: boolean; error?: string }> {
  return new Promise((resolve) => {
    const cleanPass = pass.replace(/\s+/g, "");
    const cleanUser = sanitizeHeaderLine(user);
    const cleanTo = sanitizeHeaderLine(to);
    const socket = tls.connect(465, "smtp.gmail.com", { servername: "smtp.gmail.com" });
    let buffer = "";
    let step = 0;
    let settled = false;

    const finish = (result: { ok: boolean; error?: string }) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (result.ok) socket.end();
      else socket.destroy();
      resolve(result);
    };

    const timer = setTimeout(() => {
      finish({ ok: false, error: "SMTP_TIMEOUT" });
    }, 9000);

    const b64 = (s: string) => Buffer.from(s, "utf8").toString("base64");
    const encodedSubject = `=?UTF-8?B?${b64(sanitizeHeaderLine(subject))}?=`;
    const msg = [
      `From: "NOVA Global Form" <${cleanUser}>`,
      `To: ${cleanTo}`,
      `Subject: ${encodedSubject}`,
      `MIME-Version: 1.0`,
      `Content-Type: text/plain; charset=UTF-8`,
      `Content-Transfer-Encoding: 8bit`,
      ``,
      escapeSmtpBody(bodyText),
      `.`,
    ].join("\r\n");

    const commands = [
      `EHLO novaorganizasyon7.com.tr`,
      `AUTH LOGIN`,
      b64(cleanUser),
      b64(cleanPass),
      `MAIL FROM:<${cleanUser}>`,
      `RCPT TO:<${cleanTo}>`,
      `DATA`,
      msg,
      `QUIT`,
    ];

    socket.on("data", (chunk) => {
      buffer += chunk.toString("utf8");
      const lines = buffer.split("\r\n");
      buffer = lines.pop() || "";
      for (const line of lines) {
        if (!/^\d{3} /.test(line)) continue;
        const code = parseInt(line.slice(0, 3), 10);
        if (code >= 400) {
          finish({ ok: false, error: `SMTP_${code}` });
          return;
        }
        if (step < commands.length) {
          socket.write(commands[step++] + "\r\n");
        } else {
          finish({ ok: true });
          return;
        }
      }
    });

    socket.on("error", () => {
      finish({ ok: false, error: "SMTP_SOCKET_ERROR" });
    });
  });
}

async function sendViaResend(
  apiKey: string,
  from: string,
  to: string,
  subject: string,
  bodyText: string
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: sanitizeHeaderLine(subject),
        text: bodyText,
      }),
      signal: AbortSignal.timeout(7000),
    });
    if (!res.ok) return { ok: false, error: `RESEND_${res.status}` };
    return { ok: true };
  } catch {
    return { ok: false, error: "RESEND_FETCH_ERROR" };
  }
}

async function sendViaFormSubmit(
  to: string,
  site: string,
  subject: string,
  fields: Record<string, string | number | undefined | null>
): Promise<{ ok: boolean; error?: string }> {
  try {
    const cleanFields: Record<string, string> = {};
    for (const [k, v] of Object.entries(fields)) {
      if (v !== undefined && v !== null && String(v).trim() !== "") {
        cleanFields[k] = String(v).trim();
      }
    }

    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: `https://www.${site}`,
        Referer: `https://www.${site}/`,
        "User-Agent": "NOVA-Global-ContactForm/1.0",
      },
      body: JSON.stringify({
        _subject: sanitizeHeaderLine(subject),
        _captcha: "false",
        _template: "table",
        _Site: site,
        ...cleanFields,
      }),
      signal: AbortSignal.timeout(7000),
    });

    if (!res.ok) {
      return { ok: false, error: `FORMSUBMIT_HTTP_${res.status}` };
    }

    const data = (await res.json().catch(() => null)) as {
      success?: boolean | string;
      message?: string;
    } | null;

    if (data?.success === true || data?.success === "true") {
      return { ok: true };
    }

    if (typeof data?.message === "string" && data.message.toLowerCase().includes("activation")) {
      return { ok: false, error: "FORMSUBMIT_ACTIVATION_REQUIRED" };
    }

    return { ok: false, error: "FORMSUBMIT_REJECTED" };
  } catch {
    return { ok: false, error: "FORMSUBMIT_FETCH_ERROR" };
  }
}

export async function dispatchLeadNotification({
  site,
  subject,
  fields,
}: LeadMailPayload): Promise<LeadDispatchResult> {
  const to = (process.env.LEAD_NOTIFY_TO || "iknovaofis@gmail.com").trim();
  const smtpUser = (process.env.LEAD_SMTP_USER || to).trim();
  const smtpPass = process.env.LEAD_SMTP_PASS || "";
  const resendApiKey = process.env.RESEND_API_KEY || "";
  const resendFrom = process.env.RESEND_FROM || "NOVA Global <onboarding@resend.dev>";

  const lines = [
    `=== YENİ WEB SİTESİ FORM TALEBİ (${site}) ===`,
    `Tarih/Saat: ${new Date().toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" })}`,
    ``,
  ];
  for (const [k, v] of Object.entries(fields)) {
    if (v !== undefined && v !== null && String(v).trim() !== "") {
      lines.push(`• ${k}: ${String(v).replace(/[\r\n]+/g, " ").trim()}`);
    }
  }
  const bodyText = lines.join("\n");

  const errors: string[] = [];

  if (resendApiKey) {
    const r = await sendViaResend(resendApiKey, resendFrom, to, subject, bodyText);
    if (r.ok) return { ok: true, channel: "resend" };
    if (r.error) errors.push(r.error);
  }

  if (smtpPass) {
    const r = await sendViaGmailSmtp(smtpUser, smtpPass, to, subject, bodyText);
    if (r.ok) return { ok: true, channel: "smtp" };
    if (r.error) errors.push(r.error);
  }

  const fsResult = await sendViaFormSubmit(to, site, subject, fields);
  if (fsResult.ok) return { ok: true, channel: "formsubmit" };
  if (fsResult.error) errors.push(fsResult.error);

  const reason = errors.join(",") || "NO_CHANNEL_CONFIGURED";
  console.error(`[leadMailer] delivery failed for ${site}: ${reason}`);
  return { ok: false, reason };
}
