import nodemailer from "nodemailer";
import { SITE } from "./site";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function cleanInput(value: unknown, maxLength = 500): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, maxLength);
}

export function cleanList(value: unknown, maxItems = 25): string[] {
  if (Array.isArray(value)) {
    return value
      .map((item) => cleanInput(item, 120))
      .filter(Boolean)
      .slice(0, maxItems);
  }
  if (typeof value === "string") {
    return value
      .split(",")
      .map((s) => cleanInput(s, 120))
      .filter(Boolean)
      .slice(0, maxItems);
  }
  return [];
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getSmtpConfig() {
  const host = process.env.ZOHO_SMTP_HOST || "smtp.zoho.com";
  const port = Number(process.env.ZOHO_SMTP_PORT || "465");
  const secure = process.env.ZOHO_SMTP_SECURE
    ? process.env.ZOHO_SMTP_SECURE === "true"
    : port === 465;
  const user = process.env.ZOHO_USER || "";
  const pass = process.env.ZOHO_PASSWORD || "";
  const receiver = process.env.NOTIFICATION_RECEIVER || user || SITE.email;

  return { host, port, secure, user, pass, receiver };
}

export function isSmtpConfigured(): boolean {
  const { user, pass } = getSmtpConfig();
  return Boolean(user && pass);
}

export function createTransporter() {
  const { host, port, secure, user, pass } = getSmtpConfig();
  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
  });
}

export async function sendBrandedEmails(options: {
  adminSubject: string;
  adminHeading: string;
  adminIntro: string;
  rows: Array<{ label: string; value: string }>;
  userEmail: string;
  userSubject: string;
  userHeading: string;
  userParagraphs: string[];
  userHighlights?: Array<{ label: string; value: string }>;
  replyTo?: string;
}): Promise<{ delivered: boolean; mode: "smtp" | "unconfigured" }> {
  const config = getSmtpConfig();

  if (!config.user || !config.pass) {
    console.warn(
      `[Atlanza Mail] Zoho SMTP credentials missing (ZOHO_USER / ZOHO_PASSWORD). Skipping live send for: ${options.adminSubject}`
    );
    return { delivered: false, mode: "unconfigured" };
  }

  const transporter = createTransporter();

  const adminHtml = buildEmailLayout({
    eyebrow: "INTERNAL DESK NOTIFICATION",
    heading: options.adminHeading,
    intro: options.adminIntro,
    rows: options.rows,
    footerNote: `Submitted via ${SITE.domain} · Reply directly to reach the contact.`,
  });

  const userHtml = buildEmailLayout({
    eyebrow: "ATLANZA RESEARCH & ANALYTICS",
    heading: options.userHeading,
    paragraphs: options.userParagraphs,
    rows: options.userHighlights,
    cta: {
      label: "Visit Atlanza Research",
      url: SITE.url,
    },
    footerNote: `${SITE.tagline} · Questions? Reply to ${SITE.email}`,
  });

  // Send admin notification FIRST so leads are never lost (no database)
  await transporter.sendMail({
    from: `"${SITE.name}" <${config.user}>`,
    to: config.receiver,
    replyTo: options.replyTo || options.userEmail,
    subject: options.adminSubject,
    html: adminHtml,
  });

  // Send user auto-reply independently so a bounced/invalid recipient never drops the lead
  try {
    await transporter.sendMail({
      from: `"${SITE.name}" <${config.user}>`,
      to: options.userEmail,
      replyTo: config.receiver,
      subject: options.userSubject,
      html: userHtml,
    });
  } catch (autoReplyError) {
    console.warn(
      `[Atlanza Mail] Admin email delivered, but auto-reply to ${options.userEmail} failed:`,
      autoReplyError
    );
  }

  return { delivered: true, mode: "smtp" };
}

function buildEmailLayout(params: {
  eyebrow: string;
  heading: string;
  intro?: string;
  paragraphs?: string[];
  rows?: Array<{ label: string; value: string }>;
  cta?: { label: string; url: string };
  footerNote: string;
}): string {
  const rowsHtml =
    params.rows && params.rows.length > 0
      ? `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:24px 0;border:1px solid #E2E8F0;border-radius:10px;overflow:hidden;border-collapse:separate;">
          ${params.rows
            .map(
              (row, i) => `
            <tr>
              <td style="padding:11px 16px;font-size:12px;font-weight:600;color:#475569;background-color:${i % 2 === 0 ? "#F8FAFC" : "#FFFFFF"};border-bottom:${i === params.rows!.length - 1 ? "none" : "1px solid #E2E8F0"};width:36%;vertical-align:top;">
                ${escapeHtml(row.label)}
              </td>
              <td style="padding:11px 16px;font-size:13px;color:#0B1C30;background-color:${i % 2 === 0 ? "#F8FAFC" : "#FFFFFF"};border-bottom:${i === params.rows!.length - 1 ? "none" : "1px solid #E2E8F0"};vertical-align:top;word-break:break-word;">
                ${escapeHtml(row.value || "—")}
              </td>
            </tr>`
            )
            .join("")}
        </table>`
      : "";

  const paragraphsHtml = (params.paragraphs || [])
    .map(
      (p) =>
        `<p style="margin:0 0 14px 0;font-size:14px;line-height:1.65;color:#334155;">${escapeHtml(p)}</p>`
    )
    .join("");

  const ctaHtml = params.cta
    ? `<div style="margin:24px 0 8px 0;">
        <a href="${escapeHtml(params.cta.url)}" style="display:inline-block;padding:12px 22px;background-color:#0D9488;color:#FFFFFF;font-size:13px;font-weight:600;text-decoration:none;border-radius:8px;">
          ${escapeHtml(params.cta.label)} →
        </a>
      </div>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>${escapeHtml(params.heading)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F1F5F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F1F5F9;padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#FFFFFF;border-radius:14px;overflow:hidden;border:1px solid #E2E8F0;">
          <tr>
            <td style="background:linear-gradient(135deg,#0B1C30 0%,#1A365D 100%);padding:26px 32px;border-bottom:3px solid #0D9488;">
              <table cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="padding-right:12px;vertical-align:middle;">
                    <div style="width:32px;height:32px;border-radius:8px;background-color:#0D9488;color:#FFFFFF;font-weight:800;font-size:18px;line-height:32px;text-align:center;">A</div>
                  </td>
                  <td style="vertical-align:middle;">
                    <div style="color:#FFFFFF;font-size:16px;font-weight:700;letter-spacing:0.14em;line-height:1.1;">ATLANZA</div>
                    <div style="color:#4FD1C5;font-size:9px;font-weight:600;letter-spacing:0.22em;margin-top:3px;">RESEARCH &amp; ANALYTICS</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <div style="font-size:11px;font-weight:700;letter-spacing:0.16em;color:#0D9488;margin-bottom:10px;">
                ${escapeHtml(params.eyebrow)}
              </div>
              <h1 style="margin:0 0 16px 0;font-size:22px;line-height:1.3;color:#0B1C30;font-weight:700;">
                ${escapeHtml(params.heading)}
              </h1>
              ${
                params.intro
                  ? `<p style="margin:0 0 16px 0;font-size:14px;line-height:1.65;color:#475569;">${escapeHtml(params.intro)}</p>`
                  : ""
              }
              ${paragraphsHtml}
              ${rowsHtml}
              ${ctaHtml}
            </td>
          </tr>
          <tr>
            <td style="background-color:#0B1C30;padding:20px 32px;color:#94A3B8;font-size:12px;line-height:1.5;">
              <div style="color:#4FD1C5;font-weight:600;margin-bottom:4px;">${escapeHtml(SITE.name)}</div>
              ${escapeHtml(params.footerNote)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
