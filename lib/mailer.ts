import nodemailer from "nodemailer";

export interface CustomTripSpec {
  regions: string[];
  durationDays: number;
  travelMonth?: string;
  pace: string;
  accommodation: string;
  adults: number;
  children: number;
  estimatedMinEur: number;
  estimatedMaxEur: number;
}

export interface InquiryEmailPayload {
  reference: string;
  fullName: string;
  email: string;
  phone: string;
  category: string;
  excursionTitle?: string;
  travelers: number;
  preferredDate: string;
  message: string;
  customTripSpec?: CustomTripSpec;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function isMailerConfigured(): boolean {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

export async function sendInquiryNotification(
  payload: InquiryEmailPayload
): Promise<boolean> {
  if (!isMailerConfigured()) {
    return false;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: (process.env.SMTP_PASS || "").replace(/\s+/g, ""),
    },
  });

  const rawRecipients = process.env.NOTIFY_EMAIL || process.env.SMTP_USER || "";
  const toAddresses = rawRecipients
    .split(",")
    .map((addr) => addr.trim())
    .filter(Boolean);

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #E9DEC8; border-radius: 12px; overflow: hidden;">
      <div style="background: #173D32; color: #FFFFFF; padding: 24px 28px;">
        <p style="margin: 0; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #D5B46D;">Zaki Tours &amp; Adventures</p>
        <h2 style="margin: 6px 0 0; font-size: 20px;">New Trip Inquiry · ${escapeHtml(payload.reference)}</h2>
      </div>
      <div style="padding: 24px 28px; background: #FFFFFF; color: #173D32;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; font-weight: 600; width: 150px;">Traveler:</td><td>${escapeHtml(payload.fullName)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 600;">Email:</td><td>${escapeHtml(payload.email)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 600;">Phone / WhatsApp:</td><td>${escapeHtml(payload.phone || "Not provided")}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 600;">Category:</td><td>${escapeHtml(payload.category)}</td></tr>
          ${
            payload.excursionTitle
              ? `<tr><td style="padding: 8px 0; font-weight: 600;">Selected Tour:</td><td>${escapeHtml(payload.excursionTitle)}</td></tr>`
              : ""
          }
          <tr><td style="padding: 8px 0; font-weight: 600;">Travelers:</td><td>${payload.travelers}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 600;">Preferred Date:</td><td>${escapeHtml(payload.preferredDate || "Flexible")}</td></tr>
        </table>
        ${
          payload.customTripSpec
            ? `<div style="margin-top: 16px; padding: 14px 16px; background: #102B23; color: #F5EFE3; border-radius: 8px; font-size: 13px;">
                <p style="margin: 0 0 8px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #D5B46D;">Custom Trip Builder Specification</p>
                <p style="margin: 4px 0;"><strong>Regions:</strong> ${escapeHtml(payload.customTripSpec.regions.join(", "))}</p>
                <p style="margin: 4px 0;"><strong>Duration:</strong> ${payload.customTripSpec.durationDays} days</p>
                <p style="margin: 4px 0;"><strong>Pace &amp; Altitude:</strong> ${escapeHtml(payload.customTripSpec.pace)}</p>
                <p style="margin: 4px 0;"><strong>Accommodation:</strong> ${escapeHtml(payload.customTripSpec.accommodation)}</p>
                <p style="margin: 4px 0;"><strong>Group:</strong> ${payload.customTripSpec.adults} adults, ${payload.customTripSpec.children} children</p>
                <p style="margin: 4px 0;"><strong>Estimated Range:</strong> &euro;${Math.round(payload.customTripSpec.estimatedMinEur)} &ndash; &euro;${Math.round(payload.customTripSpec.estimatedMaxEur)} EUR</p>
              </div>`
            : ""
        }
        <div style="margin-top: 16px; padding: 14px 16px; background: #F5EFE3; border-left: 3px solid #D5B46D; border-radius: 6px;">
          <p style="margin: 0 0 6px; font-weight: 600; font-size: 13px;">Message / Notes</p>
          <p style="margin: 0; white-space: pre-line; font-size: 14px;">${escapeHtml(payload.message || "No extra notes.")}</p>
        </div>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"Zaki Tours & Adventures" <${process.env.SMTP_USER}>`,
    to: toAddresses,
    replyTo: payload.email,
    subject: `[Zaki Tours] New Inquiry ${payload.reference} - ${payload.fullName}`,
    html,
  });

  return true;
}
