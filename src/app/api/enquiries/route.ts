import type { NextRequest } from "next/server";
import { ok, fail, zodFail } from "@/lib/api-response";
import { checkRateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import {
  sendEnquiryConfirmation,
  sendEnquiryNotification,
} from "@/lib/email";
import { formatEnquiryTelegramText, sendTelegramMessage } from "@/lib/telegram";
import { createEnquiry } from "@/server/enquiries";
import { enquiryCreateSchema } from "@/validation/enquiry";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "127.0.0.1";
  }
  return req.headers.get("x-real-ip") ?? "127.0.0.1";
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rl = await checkRateLimit("enquiry", ip);
  if (!rl.success) {
    return fail(
      "Too many enquiries submitted. Please try again later.",
      429,
      undefined,
      { "Retry-After": String(rl.retryAfterSeconds) }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return fail("Invalid JSON request body", 400);
  }

  const parsed = enquiryCreateSchema.safeParse(rawBody);
  if (!parsed.success) {
    return zodFail(parsed.error);
  }

  const turnstileOk = await verifyTurnstile(parsed.data.turnstileToken, ip);
  if (!turnstileOk) {
    return fail("Spam verification failed. Please try again.", 400, {
      turnstileToken: ["Verification failed"],
    });
  }

  const userAgent = req.headers.get("user-agent");
  const saved = await createEnquiry(parsed.data, ip, userAgent);

  const emailPayload = {
    id: saved.id,
    name: saved.name,
    phone: saved.phone,
    email: saved.email,
    serviceName: saved.service?.name ?? null,
    budgetRange: saved.budgetRange,
    message: saved.message,
    sourcePage: saved.sourcePage,
  };

  await Promise.allSettled([
    sendEnquiryNotification(emailPayload),
    sendEnquiryConfirmation(emailPayload),
    sendTelegramMessage(formatEnquiryTelegramText(emailPayload)),
  ]);

  return ok(
    {
      id: saved.id,
      message: "Thank you! We received your enquiry and will contact you shortly.",
    },
    201
  );
}
