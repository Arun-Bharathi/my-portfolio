"use server";

import { Resend } from "resend";
import { PROFILE } from "@/data/portfolio";

/*
 * Contact form -> email, via Resend (https://resend.com).
 *
 * Environment variables (put them in .env.local, and in your hosting provider):
 *   RESEND_API_KEY      required. API key from the Resend dashboard.
 *   CONTACT_TO_EMAIL    optional. Where messages go (defaults to PROFILE.email).
 *                       Without a verified domain, Resend only delivers to the
 *                       email address your Resend account was created with.
 *   CONTACT_FROM_EMAIL  optional. Sender, e.g. "Portfolio <hello@yourdomain.com>"
 *                       once you verify a domain (defaults to Resend's test sender).
 */

export type ContactField = "name" | "email" | "subject" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
};

/** Name of the hidden anti-spam input; must match the one rendered in Contact.tsx. */
const HONEYPOT_FIELD = "hp_x7q2";

const LIMITS = { name: 100, email: 200, subject: 150, message: 1000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * HTML email for a new contact message. Email clients ignore most modern CSS, so
 * this uses tables and inline styles; the gradient header falls back to solid blue.
 */
function renderEmail({ name, email, topic, message }: { name: string; email: string; topic: string; message: string }) {
  const n = escapeHtml(name);
  const e = escapeHtml(email);
  const t = escapeHtml(topic);
  const m = escapeHtml(message);
  const initial = escapeHtml(name.trim().charAt(0).toUpperCase() || "?");
  const firstName = escapeHtml(name.trim().split(/\s+/)[0]);
  const preview = escapeHtml(message.replace(/\s+/g, " ").slice(0, 110));
  const received = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${topic}`)}`;
  const font = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t}</title></head>
<body style="margin:0;padding:0;background:#eef2f7;">
  <!-- Inbox preview text -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${n}: ${preview}</div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef2f7;">
    <tr><td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 8px 24px rgba(15,23,42,0.08);font-family:${font};">

        <!-- Header -->
        <tr><td bgcolor="#2563eb" style="background:#2563eb;background-image:linear-gradient(135deg,#2563eb 0%,#06b6d4 100%);padding:28px 32px;">
          <p style="margin:0;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#dbeafe;">Portfolio · Contact form</p>
          <h1 style="margin:8px 0 0;font-size:24px;line-height:1.3;font-weight:800;color:#ffffff;">You have a new message ✉️</h1>
          <p style="margin:14px 0 0;">
            <span style="display:inline-block;padding:6px 14px;border-radius:999px;background:rgba(255,255,255,0.2);color:#ffffff;font-size:13px;font-weight:600;">${t}</span>
          </p>
        </td></tr>

        <!-- Sender -->
        <tr><td style="padding:28px 32px 8px;">
          <table role="presentation" cellpadding="0" cellspacing="0">
            <tr>
              <td width="52" valign="middle">
                <div style="width:44px;height:44px;line-height:44px;border-radius:50%;background:#dbeafe;color:#1d4ed8;font-size:18px;font-weight:800;text-align:center;">${initial}</div>
              </td>
              <td valign="middle">
                <p style="margin:0;font-size:17px;font-weight:700;color:#0f172a;">${n}</p>
                <a href="mailto:${e}" style="font-size:14px;color:#2563eb;text-decoration:none;">${e}</a>
              </td>
            </tr>
          </table>
        </td></tr>

        <!-- Details -->
        <tr><td style="padding:16px 32px 0;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:12px;">
            <tr>
              <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:13px;color:#64748b;width:110px;">Subject</td>
              <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:14px;font-weight:600;color:#0f172a;">${t}</td>
            </tr>
            <tr>
              <td style="padding:12px 16px;font-size:13px;color:#64748b;">Received</td>
              <td style="padding:12px 16px;font-size:14px;font-weight:600;color:#0f172a;">${received} IST</td>
            </tr>
          </table>
        </td></tr>

        <!-- Message -->
        <tr><td style="padding:24px 32px 0;">
          <p style="margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#64748b;">Message</p>
          <div style="padding:18px 20px;background:#f8fafc;border-left:4px solid #2563eb;border-radius:8px;font-size:15px;line-height:1.7;color:#1e293b;white-space:pre-wrap;">${m}</div>
        </td></tr>

        <!-- Reply button -->
        <tr><td align="center" style="padding:28px 32px 32px;">
          <a href="${replyHref}" style="display:inline-block;padding:14px 28px;border-radius:10px;background:#2563eb;background-image:linear-gradient(90deg,#2563eb,#06b6d4);color:#ffffff;font-size:15px;font-weight:700;text-decoration:none;">Reply to ${firstName} →</a>
          <p style="margin:12px 0 0;font-size:13px;color:#94a3b8;">Or just hit "Reply". It goes straight to ${e}.</p>
        </td></tr>

        <!-- Footer -->
        <tr><td style="padding:18px 32px;background:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;font-size:12px;color:#94a3b8;">
          Sent from the contact form on ${escapeHtml(PROFILE.fullName)}'s portfolio
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: a hidden field real visitors never fill in. Pretend it worked so bots move on.
  // Its name is deliberately meaningless so browser autofill (which fills "company",
  // "website", "phone"... even with autocomplete="off") never touches it.
  if (String(formData.get(HONEYPOT_FIELD) ?? "").trim()) {
    console.warn("[contact] Honeypot field was filled; treating as spam and not sending.");
    return { status: "success" };
  }

  // Treat everything from the form as untrusted
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (name.length < 2 || name.length > LIMITS.name) fieldErrors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email) || email.length > LIMITS.email) fieldErrors.email = "Please enter a valid email address.";
  if (subject.length > LIMITS.subject) fieldErrors.subject = `Keep the subject under ${LIMITS.subject} characters.`;
  if (message.length < 10) fieldErrors.message = "Your message is a little short. Tell me a bit more!";
  if (message.length > LIMITS.message) fieldErrors.message = `Keep the message under ${LIMITS.message} characters.`;
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set");
    return { status: "error", message: "The contact form isn't set up yet. Please email me directly." };
  }

  const topic = subject || "New message";
  const html = renderEmail({ name, email, topic, message });

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL || PROFILE.email,
      replyTo: email,
      subject: `Portfolio: ${topic} — from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${topic}\n\n${message}`,
      html,
    });

    if (error) {
      console.error("[contact] Resend error:", error);
      return { status: "error", message: "Something went wrong sending your message. Please try again." };
    }
    console.log(`[contact] Email accepted by Resend (id ${data?.id})`);
  } catch (err) {
    console.error("[contact] Failed to send:", err);
    return { status: "error", message: "Something went wrong sending your message. Please try again." };
  }

  return { status: "success" };
}
