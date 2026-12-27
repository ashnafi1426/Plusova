import { describe, it, expect } from "vitest";
import { enquiryCreateSchema } from "@/validation/enquiry";

const baseValidPayload = {
  name: "Selamawit Tadesse",
  phone: "0939 05 22 26",
  email: "selam@example.com",
  budgetRange: "25,000 - 50,000 ETB" as const,
  message: "We would like vertical videos for our salon launch next month.",
  sourcePage: "/contact",
  turnstileToken: "test-token",
  website: "",
};

describe("enquiryCreateSchema", () => {
  it("normalizes valid Ethiopian phone numbers (09, 07, +251)", () => {
    const res09 = enquiryCreateSchema.safeParse({
      ...baseValidPayload,
      phone: "0939 05 22 26",
    });
    expect(res09.success).toBe(true);
    if (res09.success) expect(res09.data.phone).toBe("+251939052226");

    const res07 = enquiryCreateSchema.safeParse({
      ...baseValidPayload,
      phone: "0712345678",
    });
    expect(res07.success).toBe(true);
    if (res07.success) expect(res07.data.phone).toBe("+251712345678");

    const res251 = enquiryCreateSchema.safeParse({
      ...baseValidPayload,
      phone: "+251 906 45 15 06",
    });
    expect(res251.success).toBe(true);
    if (res251.success) expect(res251.data.phone).toBe("+251906451506");
  });

  it("rejects invalid phone numbers", () => {
    const res = enquiryCreateSchema.safeParse({
      ...baseValidPayload,
      phone: "0112345678",
    });
    expect(res.success).toBe(false);
  });

  it("rejects non-empty honeypot field", () => {
    const res = enquiryCreateSchema.safeParse({
      ...baseValidPayload,
      website: "https://spam.example.com",
    });
    expect(res.success).toBe(false);
  });

  it("enforces message length boundaries (10 to 1500 chars)", () => {
    const tooShort = enquiryCreateSchema.safeParse({
      ...baseValidPayload,
      message: "Too short",
    });
    expect(tooShort.success).toBe(false);

    const tooLong = enquiryCreateSchema.safeParse({
      ...baseValidPayload,
      message: "a".repeat(1501),
    });
    expect(tooLong.success).toBe(false);
  });
});
