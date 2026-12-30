import { Resend } from "resend";
import { env } from "@/lib/env";

export interface EnquiryEmailPayload {
  id: string;
  name: string;
  phone: string;
  email?: string | null;
  serviceName?: string | null;
  budgetRange?: string | null;
  message: string;
  sourcePage: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getResendClient(): Resend | null {
  if (!env.RESEND_API_KEY || env.RESEND_API_KEY === "re_dev_placeholder") {
    return null;
  }
  return new Resend(env.RESEND_API_KEY);
}

export async function sendEnquiryNotification(enquiry: EnquiryEmailPayload): Promise<void> {
  const resend = getResendClient();
  if (!resend) {
    console.info("[email] Resend placeholder active; skipping notification email for", enquiry.id);
    return;
  }

  const html = `
    <div style="font-family: Montserrat, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #063B47;">
      <div style="background: #0A5666; padding: 20px 24px; border-bottom: 4px solid #5CC6D6;">
        <h1 style="margin: 0; color: #F6F2E9; font-size: 20px;">New Website Enquiry</h1>
      </div>
      <div style="padding: 24px; background: #FFFFFF; border: 1px solid #D0E1E6;">
        <p style="margin: 0 0 12px;"><strong>Name:</strong> ${escapeHtml(enquiry.name)}</p>
        <p style="margin: 0 0 12px;"><strong>Phone:</strong> ${escapeHtml(enquiry.phone)}</p>
        <p style="margin: 0 0 12px;"><strong>Email:</strong> ${escapeHtml(enquiry.email ?? "Not provided")}</p>
        <p style="margin: 0 0 12px;"><strong>Service:</strong> ${escapeHtml(enquiry.serviceName ?? "General")}</p>
        <p style="margin: 0 0 12px;"><strong>Budget:</strong> ${escapeHtml(enquiry.budgetRange ?? "Not specified")}</p>
        <p style="margin: 0 0 12px;"><strong>Source page:</strong> ${escapeHtml(enquiry.sourcePage)}</p>
        <div style="margin-top: 16px; padding: 14px; background: #F6F2E9; border-left: 3px solid #0A5666;">
          <strong>Message:</strong><br/>
          <p style="margin: 8px 0 0; white-space: pre-wrap;">${escapeHtml(enquiry.message)}</p>
        </div>
      </div>
    </div>
  `;

  const recipients = env.MAIL_TO.split(",")
    .map((addr) => addr.trim())
    .filter(Boolean);

  try {
    const { error } = await resend.emails.send({
      from: env.MAIL_FROM,
      to: recipients,
      replyTo: enquiry.email ?? undefined,
      subject: `New Enquiry from ${enquiry.name} (${enquiry.phone})`,
      html,
    });
    if (error) throw new Error(error.message);
  } catch (error) {
    console.error("Failed to send enquiry notification email:", error);
  }
}

export async function sendEnquiryConfirmation(enquiry: EnquiryEmailPayload): Promise<void> {
  if (!enquiry.email) return;

  const resend = getResendClient();
  if (!resend) {
    console.info("[email] Resend placeholder active; skipping confirmation email for", enquiry.id);
    return;
  }

  const html = `
    <div style="font-family: Montserrat, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #063B47;">
      <div style="background: #0A5666; padding: 20px 24px; border-bottom: 4px solid #5CC6D6;">
        <h1 style="margin: 0; color: #F6F2E9; font-size: 20px;">Plusova <span style="color: #BFE3EA;">Media Solution</span></h1>
      </div>
      <div style="padding: 24px; background: #FFFFFF; border: 1px solid #D0E1E6;">
        <p style="margin: 0 0 12px;">Hi ${escapeHtml(enquiry.name)},</p>
        <p style="margin: 0 0 12px;">Thank you for contacting Plusova Media Solution. We received your message and our team will call or message you back shortly.</p>
        <p style="margin: 16px 0 0; color: #4A4A4A; font-size: 13px;">If your request is urgent, call us directly on 0969 90 90 69 or 0969 90 90 70.</p>
      </div>
    </div>
  `;

  try {
    const { error } = await resend.emails.send({
      from: env.MAIL_FROM,
      to: enquiry.email,
      subject: "We received your enquiry | Plusova Media Solution",
      html,
    });
    if (error) throw new Error(error.message);
  } catch (error) {
    console.error("Failed to send enquiry confirmation email:", error);
  }
}
