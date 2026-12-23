import { NextResponse } from "next/server";
import { company, quoteEmail } from "@/content/site";
import { quoteLimits } from "@/lib/quoteLimits";

const ALLOWED_TOPICS = {
  kozmu: "Közműépítés, kivitelezés vagy hibajavítás",
  "fagymentes-kerti-csap": "Fagymentes kerti csap (Clayton Mark)",
  "kezi-szivattyu": "Manuális kézi szivattyú",
  egyeb: "Egyéb szakmai megkeresés",
} as const;

type TopicKey = keyof typeof ALLOWED_TOPICS;

type ContactPayload = Readonly<{
  name?: unknown;
  organization?: unknown;
  email?: unknown;
  phone?: unknown;
  topic?: unknown;
  details?: unknown;
  message?: unknown;
  consent?: unknown;
  website?: unknown;
}>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT = 5;

const submissionsByIp = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();

  // Forget expired timestamps of every address, so the map does not grow for as long as the instance lives.
  for (const [address, timestamps] of submissionsByIp) {
    const recent = timestamps.filter((timestamp) => now - timestamp < RATE_WINDOW_MS);
    if (recent.length > 0) submissionsByIp.set(address, recent);
    else submissionsByIp.delete(address);
  }

  const recent = submissionsByIp.get(ip) ?? [];
  if (recent.length >= RATE_LIMIT) return true;

  submissionsByIp.set(ip, [...recent, now]);
  return false;
}

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isTopicKey(value: string): value is TopicKey {
  return Object.prototype.hasOwnProperty.call(ALLOWED_TOPICS, value);
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ ok: false, error: "Érvénytelen kérésformátum." }, { status: 400 });
  }

  const payload: ContactPayload = body;

  // Honeypot trap: silently accept bot submissions without sending mail.
  if (cleanString(payload.website, 100).length > 0) {
    return NextResponse.json({ ok: true, mode: "sent" });
  }

  const name = cleanString(payload.name, quoteLimits.name.max);
  const organization = cleanString(payload.organization, quoteLimits.organization.max);
  const email = cleanString(payload.email, quoteLimits.email.max);
  const phone = cleanString(payload.phone, quoteLimits.phone.max);
  const rawTopic = cleanString(payload.topic, 40);
  const topic: TopicKey = isTopicKey(rawTopic) ? rawTopic : "kozmu";
  const details = cleanString(payload.details, quoteLimits.details.max);
  const message = cleanString(payload.message, quoteLimits.message.max);
  const consent = payload.consent === true;

  if (name.length < quoteLimits.name.min) {
    return NextResponse.json({ ok: false, error: "Kérjük, adja meg a nevét." }, { status: 400 });
  }
  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ ok: false, error: "Kérjük, adjon meg egy érvényes e-mail-címet." }, { status: 400 });
  }
  if (message.length < quoteLimits.message.min) {
    return NextResponse.json(
      { ok: false, error: `Kérjük, írjon legalább ${quoteLimits.message.min} karakteres leírást a kéréséről.` },
      { status: 400 },
    );
  }
  if (!consent) {
    return NextResponse.json(
      { ok: false, error: "Az ajánlatkérés elküldéséhez el kell fogadnia az adatkezelési tájékoztatót." },
      { status: 400 },
    );
  }

  // Counted only once the request is valid, so correcting a mistake in the form cannot lock a visitor out.
  const forwardedFor = request.headers.get("x-forwarded-for") ?? "";
  const clientIp = forwardedFor.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { ok: false, error: "Túl sok megkeresés rövid időn belül. Kérjük, próbálja meg pár perc múlva, vagy hívjon minket telefonon." },
      { status: 429 },
    );
  }

  const topicLabel = ALLOWED_TOPICS[topic];
  const subject = `Ajánlatkérés (hajdu.hu): ${topicLabel} (${name})`;

  const textLines = [
    `Új ajánlatkérés érkezett a ${company.name} weboldaláról:`,
    "",
    `Téma: ${topicLabel}`,
    `Név: ${name}`,
    ...(organization ? [`Cég / szervezet: ${organization}`] : []),
    `E-mail: ${email}`,
    ...(phone ? [`Telefonszám: ${phone}`] : []),
    ...(details ? [`Helyszín / mennyiség: ${details}`] : []),
    "",
    "Üzenet:",
    message,
  ];
  const textBody = textLines.join("\n");

  const recipient = process.env.CONTACT_TO_EMAIL?.trim() || quoteEmail;
  const resendApiKey = process.env.RESEND_API_KEY?.trim();

  if (!resendApiKey) {
    const mailtoHref = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(textBody)}`;
    return NextResponse.json({
      ok: true,
      mode: "mailto_fallback",
      recipient,
      mailtoHref,
      summaryText: textBody,
    });
  }

  const fromAddress = process.env.CONTACT_FROM_EMAIL?.trim() || "Hajdú Közmű Weboldal <onboarding@resend.dev>";

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #0f172b; line-height: 1.6; max-width: 640px;">
      <h2 style="color: #0001f9; margin-bottom: 16px;">Új ajánlatkérés (hajdu.hu)</h2>
      <table style="border-collapse: collapse; width: 100%; margin-bottom: 20px;">
        <tr><td style="padding: 6px 12px 6px 0; font-weight: bold;">Téma:</td><td style="padding: 6px 0;">${escapeHtml(topicLabel)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: bold;">Név:</td><td style="padding: 6px 0;">${escapeHtml(name)}</td></tr>
        ${organization ? `<tr><td style="padding: 6px 12px 6px 0; font-weight: bold;">Cég / szervezet:</td><td style="padding: 6px 0;">${escapeHtml(organization)}</td></tr>` : ""}
        <tr><td style="padding: 6px 12px 6px 0; font-weight: bold;">E-mail:</td><td style="padding: 6px 0;">${escapeHtml(email)}</td></tr>
        ${phone ? `<tr><td style="padding: 6px 12px 6px 0; font-weight: bold;">Telefonszám:</td><td style="padding: 6px 0;">${escapeHtml(phone)}</td></tr>` : ""}
        ${details ? `<tr><td style="padding: 6px 12px 6px 0; font-weight: bold;">Helyszín / mennyiség:</td><td style="padding: 6px 0;">${escapeHtml(details)}</td></tr>` : ""}
      </table>
      <p style="font-weight: bold; margin-bottom: 6px;">Üzenet:</p>
      <div style="white-space: pre-wrap; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px;">${escapeHtml(message)}</div>
    </div>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [recipient],
        reply_to: email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        { ok: false, error: "Az e-mail küldése átmenetileg sikertelen volt. Kérjük, próbálja újra vagy hívjon minket telefonon." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, mode: "sent" });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Hálózati hiba történt a küldés közben. Kérjük, próbálja újra vagy írjon közvetlenül e-mailt." },
      { status: 502 },
    );
  }
}
