import { env } from "@/lib/env";

export async function sendTelegramMessage(text: string): Promise<void> {
  if (!env.TELEGRAM_BOT_TOKEN || env.TELEGRAM_BOT_TOKEN.startsWith("dev_")) {
    console.info("[telegram] Dev placeholder active; skipping Telegram alert.");
    return;
  }

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: env.TELEGRAM_CHAT_ID,
          text,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      }
    );

    if (!res.ok) {
      const body = await res.text();
      console.error("Telegram API error:", res.status, body);
    }
  } catch (error) {
    console.error("Failed to send Telegram alert:", error);
  }
}

export function formatEnquiryTelegramText(params: {
  name: string;
  phone: string;
  serviceName?: string | null;
  message: string;
  sourcePage: string;
}): string {
  const escape = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  return [
    "<b>New Plusova Media Solution Enquiry</b>",
    `<b>Name:</b> ${escape(params.name)}`,
    `<b>Phone:</b> ${escape(params.phone)}`,
    `<b>Service:</b> ${escape(params.serviceName ?? "General")}`,
    `<b>Page:</b> ${escape(params.sourcePage)}`,
    `<b>Message:</b> ${escape(params.message)}`,
  ].join("\n");
}
