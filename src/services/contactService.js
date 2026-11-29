/**
 * Contact form delivery.
 *
 * A static site (e.g. GitHub Pages) cannot send email by itself. To make the
 * form deliver messages, connect a form backend and set its endpoint at build time:
 *
 *   VITE_CONTACT_ENDPOINT     URL that accepts a JSON POST, e.g.
 *                             Formspree:  https://formspree.io/f/<your-form-id>
 *                             Web3Forms:  https://api.web3forms.com/submit
 *   VITE_CONTACT_ACCESS_KEY   (optional) sent as `access_key` — required by Web3Forms
 *
 * Locally: put them in a `.env.local` file (see `.env.example`).
 * GitHub Pages: add them as repository Variables (Settings → Secrets and variables
 * → Actions → Variables); the deploy workflow passes them to the build.
 *
 * If no endpoint is set, the form never claims a message was sent.
 */
const ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT ?? "").trim();
const ACCESS_KEY = (import.meta.env.VITE_CONTACT_ACCESS_KEY ?? "").trim();
const TIMEOUT_MS = 15000;

export const isContactServiceConfigured = Boolean(ENDPOINT);

/**
 * Error with a machine-readable `code` ("notConfigured" | "delivery" | "timeout" | "network")
 * so the UI can show a translated message (see contact.reasons.* in the locale files).
 */
export class ContactError extends Error {
  constructor(code, { status } = {}) {
    super(code);
    this.name = "ContactError";
    this.code = code;
    this.status = status;
  }
}

/**
 * Sends the message. Resolves only when the service confirms delivery (HTTP 2xx);
 * otherwise throws a ContactError.
 */
export async function sendContactMessage({ name, email, subject, message }) {
  if (!isContactServiceConfigured) {
    throw new ContactError("notConfigured");
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name,
        email,
        subject,
        message,
        ...(ACCESS_KEY && { access_key: ACCESS_KEY }),
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new ContactError("delivery", { status: response.status });
    }
  } catch (error) {
    if (error instanceof ContactError) throw error;
    if (error.name === "AbortError") throw new ContactError("timeout");
    if (error instanceof TypeError) throw new ContactError("network");
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Builds a Gmail web "compose" link (opens in the browser, no email app needed).
 * Subject and message are optional and pre-filled when given.
 */
export function buildComposeLink(to, { name, email, subject, message } = {}) {
  const params = new URLSearchParams({ view: "cm", fs: "1", to });
  if (subject) params.set("su", subject);
  if (message) params.set("body", `${message}\n\n— ${name} (${email})`);
  return `https://mail.google.com/mail/?${params}`;
}
