export type ContactFormType = "employer-quick" | "employer-full" | "partner";

export interface EmployerQuickPayload {
  formType: "employer-quick";
  tradesNeeded: string;
  workerCount: string;
  contactDetails: string;
  website?: string;
}

export interface EmployerFullPayload {
  formType: "employer-full";
  companyName: string;
  tradesNeeded: string;
  workerCount: string;
  country: string;
  startDate: string;
  contactName: string;
  email: string;
  phone: string;
  notes?: string;
  website?: string;
}

export interface PartnerPayload {
  formType: "partner";
  agencyName: string;
  country: string;
  city: string;
  licenceNumber?: string;
  tradesSupplied?: string;
  yearsOperation?: string;
  contactName?: string;
  phone: string;
  email: string;
  website?: string;
}

export type ValidatedSubmission =
  | EmployerQuickPayload
  | EmployerFullPayload
  | PartnerPayload;

export interface EmailMessage {
  to: string;
  from: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}

export interface TransportResult {
  ok: boolean;
  id?: string;
  error?: string;
}

const TARGET_EMAIL = "info@alzahrahr.com";
const DEFAULT_FROM = "Al Zahra HR Website <website@alzahrahr.com>";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]+/g;
const MULTILINE_CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]+/g;
const SAFE_PHONE_CHARS_RE = /^[+\d\s().-]+$/;

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderHtmlEmail(
  heading: string,
  rows: readonly [string, string][],
  notes?: string
): string {
  const rowHtml = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #e2ddd3;font-weight:600;color:#1a1d1a;vertical-align:top;width:38%;">${escapeHtml(
          label
        )}</td><td style="padding:8px 12px;border-bottom:1px solid #e2ddd3;color:#1a1d1a;vertical-align:top;">${escapeHtml(
          value
        )}</td></tr>`
    )
    .join("");

  const notesHtml = notes
    ? `<div style="margin-top:16px;padding:12px 14px;background:#f7f5f0;border:1px solid #e2ddd3;border-radius:6px;"><p style="margin:0 0 6px;font-weight:600;color:#1a1d1a;">Additional Notes</p><p style="margin:0;color:#1a1d1a;line-height:1.5;">${escapeHtml(
        notes
      ).replace(/\r?\n/g, "<br />")}</p></div>`
    : "";

  return `<!DOCTYPE html><html lang="en"><body style="margin:0;padding:24px;background:#f7f5f0;font-family:Arial,Helvetica,sans-serif;color:#1a1d1a;"><div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e2ddd3;border-radius:8px;overflow:hidden;"><div style="background:#185d33;color:#ffffff;padding:16px 20px;"><p style="margin:0;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;opacity:0.9;">Al Zahra Human Resource Consultancy</p><h1 style="margin:6px 0 0;font-size:18px;line-height:1.3;">${escapeHtml(
    heading
  )}</h1></div><div style="padding:20px;"><table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">${rowHtml}</table>${notesHtml}<p style="margin:18px 0 0;font-size:12px;color:#4e544f;">Submitted via alzahrahr.com contact API. Recipient locked to ${TARGET_EMAIL}.</p></div></div></body></html>`;
}

function sanitizeFromAddress(rawFrom?: string): string {
  const cleaned = sanitizeSingleLine(rawFrom, 254);
  if (!cleaned) return DEFAULT_FROM;
  if (isValidEmail(cleaned)) return cleaned;

  const angleMatch = cleaned.match(/^([^<>]+)<([^\s<>]+)>$/);
  if (angleMatch) {
    const displayName = angleMatch[1].trim().replaceAll('"', "");
    const emailPart = angleMatch[2].trim();
    if (displayName && isValidEmail(emailPart)) {
      return `${displayName} <${emailPart}>`;
    }
  }
  return DEFAULT_FROM;
}

function sanitizeSingleLine(value: unknown, maxLen = 200): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\r\n]+/g, " ")
    .replace(CONTROL_CHARS_RE, " ")
    .trim()
    .slice(0, maxLen);
}

function sanitizeMultiline(value: unknown, maxLen = 2000): string {
  if (typeof value !== "string") return "";
  return value.replace(MULTILINE_CONTROL_CHARS_RE, "").trim().slice(0, maxLen);
}

export function isValidEmail(value: string): boolean {
  return value.length <= 254 && EMAIL_REGEX.test(value);
}

function parseOptionalSingleLine(
  value: unknown,
  label: string,
  maxLen: number
): { ok: true; value: string } | { ok: false; error: string } {
  if (value === undefined || value === null) {
    return { ok: true, value: "" };
  }
  if (typeof value !== "string") {
    return { ok: false, error: `${label} must be a text value.` };
  }
  const cleaned = value
    .replace(/[\r\n]+/g, " ")
    .replace(CONTROL_CHARS_RE, " ")
    .trim();
  if (cleaned.length > maxLen) {
    return {
      ok: false,
      error: `${label} must be ${maxLen} characters or fewer.`,
    };
  }
  return { ok: true, value: cleaned };
}

export function isValidPhone(value: string): boolean {
  if (value.length < 7 || value.length > 60) return false;
  if (!SAFE_PHONE_CHARS_RE.test(value)) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 18;
}

export function validateSubmission(
  raw: unknown
): { ok: true; data: ValidatedSubmission } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "Invalid request payload." };
  }

  const body = raw as Record<string, unknown>;
  const formType = body.formType;
  const website = sanitizeSingleLine(body.website, 200);

  if (formType === "employer-quick") {
    const tradesNeeded = sanitizeSingleLine(body.tradesNeeded, 200);
    const workerCount = sanitizeSingleLine(body.workerCount, 60);
    const contactDetails = sanitizeSingleLine(body.contactDetails, 200);

    if (!tradesNeeded || !workerCount || !contactDetails) {
      return {
        ok: false,
        error: "Please fill in trades needed, number of workers, and contact details.",
      };
    }

    if (!/\d/.test(workerCount)) {
      return {
        ok: false,
        error: "Please include the approximate number of workers.",
      };
    }

    if (!isValidEmail(contactDetails) && !isValidPhone(contactDetails)) {
      return {
        ok: false,
        error: "Please enter a valid work email address or phone number.",
      };
    }

    return {
      ok: true,
      data: { formType, tradesNeeded, workerCount, contactDetails, website },
    };
  }

  if (formType === "employer-full") {
    const companyName = sanitizeSingleLine(body.companyName, 160);
    const tradesNeeded = sanitizeSingleLine(body.tradesNeeded, 250);
    const workerCount = sanitizeSingleLine(body.workerCount, 60);
    const country = sanitizeSingleLine(body.country, 100);
    const startDate = sanitizeSingleLine(body.startDate, 80);
    const contactName = sanitizeSingleLine(body.contactName, 120);
    const email = sanitizeSingleLine(body.email, 254);
    const phone = sanitizeSingleLine(body.phone, 60);
    const notes = sanitizeMultiline(body.notes, 2000);

    if (
      !companyName ||
      !tradesNeeded ||
      !workerCount ||
      !country ||
      !startDate ||
      !contactName ||
      !email ||
      !phone
    ) {
      return { ok: false, error: "Please complete all required fields." };
    }

    if (!/\d/.test(workerCount)) {
      return { ok: false, error: "Please include the approximate number of workers." };
    }

    if (!isValidEmail(email)) {
      return { ok: false, error: "Please enter a valid email address." };
    }

    if (!isValidPhone(phone)) {
      return { ok: false, error: "Please enter a valid phone or WhatsApp number." };
    }

    return {
      ok: true,
      data: {
        formType,
        companyName,
        tradesNeeded,
        workerCount,
        country,
        startDate,
        contactName,
        email,
        phone,
        notes,
        website,
      },
    };
  }

  if (formType === "partner") {
    const agencyName = sanitizeSingleLine(body.agencyName, 160);
    const country = sanitizeSingleLine(body.country, 100);
    const city = sanitizeSingleLine(body.city, 100);
    const phone = sanitizeSingleLine(body.phone, 60);
    const email = sanitizeSingleLine(body.email, 254);

    if (!agencyName || !country || !city || !phone || !email) {
      return { ok: false, error: "Please complete all required partner fields." };
    }

    if (!isValidEmail(email)) {
      return { ok: false, error: "Please enter a valid email address." };
    }

    if (!isValidPhone(phone)) {
      return { ok: false, error: "Please enter a valid phone or WhatsApp number." };
    }

    const optLicence = parseOptionalSingleLine(
      body.licenceNumber,
      "Local licence / registration number",
      120
    );
    if (!optLicence.ok) return optLicence;

    const optTrades = parseOptionalSingleLine(
      body.tradesSupplied,
      "Trades or candidate pools supplied",
      300
    );
    if (!optTrades.ok) return optTrades;

    const optYears = parseOptionalSingleLine(
      body.yearsOperation,
      "Years of operation",
      40
    );
    if (!optYears.ok) return optYears;

    const optContact = parseOptionalSingleLine(
      body.contactName,
      "Contact person",
      120
    );
    if (!optContact.ok) return optContact;

    return {
      ok: true,
      data: {
        formType,
        agencyName,
        country,
        city,
        licenceNumber: optLicence.value || undefined,
        tradesSupplied: optTrades.value || undefined,
        yearsOperation: optYears.value || undefined,
        contactName: optContact.value || undefined,
        phone,
        email,
        website,
      },
    };
  }

  return { ok: false, error: "Unsupported form type." };
}

export function buildEmailPayload(
  data: ValidatedSubmission,
  fromAddress = process.env.EMAIL_FROM || DEFAULT_FROM
): EmailMessage {
  const safeFrom = sanitizeFromAddress(fromAddress);
  if (data.formType === "employer-quick") {
    const replyTo = isValidEmail(data.contactDetails)
      ? sanitizeSingleLine(data.contactDetails, 254)
      : undefined;
    const rows: [string, string][] = [
      ["Form", "Quick Manpower Request (Homepage)"],
      ["Trades Needed", data.tradesNeeded],
      ["Number of Workers", data.workerCount],
      ["Contact Details", data.contactDetails],
    ];
    return {
      to: TARGET_EMAIL,
      from: safeFrom,
      replyTo,
      subject: `[Employer Request] Quick Request - ${data.tradesNeeded}`,
      text: [
        "New Quick Manpower Request (Homepage)",
        "--------------------------------------",
        `Trades Needed: ${data.tradesNeeded}`,
        `Number of Workers: ${data.workerCount}`,
        `Contact Details: ${data.contactDetails}`,
      ].join("\n"),
      html: renderHtmlEmail("New Quick Manpower Request (Homepage)", rows),
    };
  }

  if (data.formType === "employer-full") {
    const rows: [string, string][] = [
      ["Form", "Employer Manpower Request (/contact)"],
      ["Company Name", data.companyName],
      ["Contact Person", data.contactName],
      ["Email", data.email],
      ["Phone / WhatsApp", data.phone],
      ["Destination Country", data.country],
      ["Trades Needed", data.tradesNeeded],
      ["Number of Workers", data.workerCount],
      ["Target Start Date", data.startDate],
    ];
    return {
      to: TARGET_EMAIL,
      from: safeFrom,
      replyTo: sanitizeSingleLine(data.email, 254),
      subject: `[Employer Request] ${data.companyName} - ${data.tradesNeeded}`,
      text: [
        "New Employer Manpower Request (/contact)",
        "----------------------------------------",
        `Company Name: ${data.companyName}`,
        `Contact Person: ${data.contactName}`,
        `Email: ${data.email}`,
        `Phone / WhatsApp: ${data.phone}`,
        `Destination Country: ${data.country}`,
        `Trades Needed: ${data.tradesNeeded}`,
        `Number of Workers: ${data.workerCount}`,
        `Target Start Date: ${data.startDate}`,
        data.notes ? `Additional Notes:\n${data.notes}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
      html: renderHtmlEmail(
        "New Employer Manpower Request (/contact)",
        rows,
        data.notes || undefined
      ),
    };
  }

  const rows: [string, string][] = [
    ["Form", "Partner Agency / Trade Center Enquiry (/partner)"],
    ["Agency / Trade Center Name", data.agencyName],
    ["Country", data.country],
    ["City", data.city],
    ["Local Licence / Registration No.", data.licenceNumber || "Not provided"],
    ["Trades / Candidate Pools", data.tradesSupplied || "Not provided"],
    ["Years of Operation", data.yearsOperation || "Not provided"],
    ["Contact Person", data.contactName || "Not provided"],
    ["Phone / WhatsApp", data.phone],
    ["Email", data.email],
  ];
  return {
    to: TARGET_EMAIL,
    from: safeFrom,
    replyTo: sanitizeSingleLine(data.email, 254),
    subject: `[Partner Enquiry] ${data.agencyName} - ${data.country}`,
    text: [
      "New Partner Agency / Trade Center Enquiry (/partner)",
      "--------------------------------------------------",
      `Agency / Trade Center Name: ${data.agencyName}`,
      `Country: ${data.country}`,
      `City: ${data.city}`,
      `Local Licence / Registration No.: ${data.licenceNumber || "Not provided"}`,
      `Trades / Candidate Pools: ${data.tradesSupplied || "Not provided"}`,
      `Years of Operation: ${data.yearsOperation || "Not provided"}`,
      `Contact Person: ${data.contactName || "Not provided"}`,
      `Phone / WhatsApp: ${data.phone}`,
      `Email: ${data.email}`,
    ].join("\n"),
    html: renderHtmlEmail(
      "New Partner Agency / Trade Center Enquiry (/partner)",
      rows
    ),
  };
}

export async function sendViaResend(
  message: EmailMessage,
  apiKey: string,
  idempotencyKey?: string
): Promise<TransportResult> {
  const cleanKey = apiKey.trim();
  if (!cleanKey) {
    return { ok: false, error: "RESEND_API_KEY is missing." };
  }

  try {
    const headers: Record<string, string> = {
      Authorization: `Bearer ${cleanKey}`,
      "Content-Type": "application/json",
    };
    if (idempotencyKey) {
      headers["Idempotency-Key"] = idempotencyKey;
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers,
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from: message.from,
        to: [message.to],
        reply_to: message.replyTo,
        subject: message.subject,
        text: message.text,
        html: message.html,
      }),
    });

    const data = (await response.json().catch(() => ({}))) as {
      id?: string;
      message?: string;
    };

    if (!response.ok || !data.id) {
      return {
        ok: false,
        error: data.message || `Email provider error (${response.status}).`,
      };
    }

    return { ok: true, id: data.id };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Network error sending email.",
    };
  }
}

export async function processContactSubmission(
  raw: unknown,
  options?: {
    mode?: "test" | "live";
    apiKey?: string;
    fromAddress?: string;
    idempotencyKey?: string;
    sendFn?: (message: EmailMessage) => Promise<TransportResult>;
  }
): Promise<{
  status: number;
  body: {
    ok: boolean;
    mode?: "test" | "live" | "filtered";
    referenceId?: string;
    preview?: {
      to: string;
      from: string;
      replyTo?: string;
      subject: string;
    };
    error?: string;
  };
}> {
  if (
    raw &&
    typeof raw === "object" &&
    typeof (raw as Record<string, unknown>).website === "string" &&
    ((raw as Record<string, unknown>).website as string).trim().length > 0
  ) {
    return { status: 200, body: { ok: true, mode: "filtered" } };
  }

  const validation = validateSubmission(raw);
  if (!validation.ok) {
    return { status: 400, body: { ok: false, error: validation.error } };
  }

  const email = buildEmailPayload(validation.data, options?.fromAddress);
  const referenceId = `AZ-${Date.now().toString(36).toUpperCase()}`;
  const idempotencyKey = options?.idempotencyKey ?? crypto.randomUUID();

  const apiKey = (options?.apiKey ?? process.env.RESEND_API_KEY ?? "").trim();
  const allowEnvTestMode =
    process.env.EMAIL_MODE === "test" && process.env.VERCEL_ENV !== "production";
  const resolvedMode =
    options?.mode ?? (allowEnvTestMode ? "test" : "live");

  if (resolvedMode === "test") {
    console.info("[Al Zahra Test Mode Email]", {
      referenceId,
      to: email.to,
      from: email.from,
      replyTo: email.replyTo,
      subject: email.subject,
    });
    return {
      status: 200,
      body: {
        ok: true,
        mode: "test",
        referenceId,
        preview: {
          to: email.to,
          from: email.from,
          replyTo: email.replyTo,
          subject: email.subject,
        },
      },
    };
  }

  const sender =
    options?.sendFn ??
    ((msg: EmailMessage) => sendViaResend(msg, apiKey, idempotencyKey));

  const sent = await sender(email);
  if (!sent.ok) {
    return {
      status: 502,
      body: {
        ok: false,
        error:
          "We could not send your request right now because our email service is not active or is unavailable. Please message us on WhatsApp (+971 55 999 6543) or email info@alzahrahr.com directly.",
      },
    };
  }

  return {
    status: 200,
    body: {
      ok: true,
      mode: "live",
      referenceId,
    },
  };
}
