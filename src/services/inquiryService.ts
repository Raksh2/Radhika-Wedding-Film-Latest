/**
 * Inquiry delivery service (no backend needed).
 *
 * Sends the enquiry with EmailJS (https://www.emailjs.com), which delivers it through the
 * website owner's own Gmail account (radhikaweddingfilms@gmail.com). Because Google itself sends
 * and signs the message, no DNS / SPF / DKIM setup is required and the mail is not "spoofed".
 *
 * What lives where:
 *  - In this file (public, safe in the browser): the EmailJS Service ID, Template ID and
 *    Public Key. They are read from environment variables (see .env.example). The Public Key
 *    is designed by EmailJS to be visible in a website; it cannot read mail or change settings.
 *  - In the EmailJS dashboard (never in the website code): the Gmail connection, the
 *    RECIPIENT (radhikaweddingfilms@gmail.com), the subject line, the sender name,
 *    the Reply-To rule and the email layout. The website cannot change any of these, so nobody
 *    can use the public key to send mail to a different address.
 *
 * Full setup steps: docs/EMAIL_SETUP.md
 */
export interface InquiryPayload {
  fullName: string;
  email: string;
  mobile: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  message: string;
}

export type InquiryErrorCode =
  | "not-configured"
  | "too-soon"
  | "too-many"
  | "setup-problem"
  | "network"
  | "timeout"
  | "service";

/** Error with a visitor-friendly message that the form can show as it is. */
export class InquiryError extends Error {
  code: InquiryErrorCode;
  constructor(code: InquiryErrorCode, message: string) {
    super(message);
    this.name = "InquiryError";
    this.code = code;
  }
}

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
const ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";
const TIMEOUT_MS = 20000;

/** The online chat preview cannot reach EmailJS, so it only simulates sending. */
const SIMULATE = import.meta.env.VITE_ROUTER === "memory";

// ---- Gentle limits per visitor (stops accidental repeats and simple abuse) ---------------------
const LOG_KEY = "rwf-inquiry-sent";
const MIN_GAP_MS = 30_000; // at least 30 seconds between two enquiries
const MAX_PER_HOUR = 3; // at most 3 enquiries per hour

function readLog(): number[] {
  try {
    const list = JSON.parse(localStorage.getItem(LOG_KEY) || "[]") as number[];
    const hourAgo = Date.now() - 3_600_000;
    return list.filter((t) => typeof t === "number" && t > hourAgo);
  } catch {
    return [];
  }
}
function recordSend() {
  try {
    localStorage.setItem(LOG_KEY, JSON.stringify([...readLog(), Date.now()]));
  } catch {
    /* storage unavailable: ignore */
  }
}
function checkLimits() {
  const log = readLog();
  if (log.length && Date.now() - Math.max(...log) < MIN_GAP_MS) {
    throw new InquiryError("too-soon", "Your enquiry was just sent. Please wait a little before sending another.");
  }
  if (log.length >= MAX_PER_HOUR) {
    throw new InquiryError("too-many", "Several enquiries were sent from this device recently. Please try again later, or contact us directly.");
  }
}

// ---- Helpers --------------------------------------------------------------------------------
const clip = (s: string, max: number) => s.trim().slice(0, max);

function prettyDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

/** The values the EmailJS template uses (see docs/emailjs-email-template.html). */
function buildTemplateParams(p: InquiryPayload) {
  return {
    full_name: clip(p.fullName, 100),
    email: clip(p.email, 254),
    reply_to: clip(p.email, 254), // used for the template's "Reply To" field
    mobile: clip(p.mobile, 25),
    event_type: clip(p.eventType, 60),
    event_date: prettyDate(clip(p.eventDate, 20)),
    event_location: clip(p.eventLocation, 200),
    message: clip(p.message, 2000),
    submitted_at: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " (IST)",
  };
}

/**
 * Sends the enquiry. Resolves only after EmailJS confirms it accepted the message
 * (HTTP 200). Otherwise throws an InquiryError whose message is safe to show to the visitor.
 */
export async function submitInquiry(payload: InquiryPayload): Promise<{ ok: true }> {
  if (SIMULATE) {
    await new Promise((resolve) => setTimeout(resolve, 1100));
    return { ok: true };
  }

  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    console.error("[inquiry] EmailJS is not configured. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID and VITE_EMAILJS_PUBLIC_KEY (see docs/EMAIL_SETUP.md).");
    throw new InquiryError("not-configured", "Our enquiry form is not connected yet. Please contact us directly using the details on this page.");
  }

  checkLimits();

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);
  let response: Response;
  try {
    response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: SERVICE_ID,
        template_id: TEMPLATE_ID,
        user_id: PUBLIC_KEY,
        template_params: buildTemplateParams(payload),
      }),
      signal: controller.signal,
    });
  } catch (err) {
    if ((err as Error)?.name === "AbortError") {
      throw new InquiryError("timeout", "Sending took too long. Please check your connection and try again.");
    }
    throw new InquiryError("network", "We could not reach the sending service. Please check your internet connection and try again.");
  } finally {
    window.clearTimeout(timer);
  }

  if (response.status === 200) {
    recordSend();
    return { ok: true };
  }

  // Details for the website owner (visible in the browser console, never shown to visitors)
  const detail = await response.text().catch(() => "");
  console.error(`[inquiry] EmailJS answered ${response.status}: ${detail}`);

  if (response.status === 429) {
    throw new InquiryError("too-many", "Too many enquiries were sent in a short time. Please wait a minute and try again.");
  }
  if (response.status >= 400 && response.status < 500) {
    // wrong ids/keys, Gmail needs to be reconnected, domain blocked, template problem ...
    throw new InquiryError("setup-problem", "We could not send your enquiry because of a setup problem on our side. Please contact us directly using the details on this page, or try again later.");
  }
  throw new InquiryError("service", "The sending service had a problem. Please try again in a few minutes.");
}
