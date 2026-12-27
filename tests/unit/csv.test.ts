import { describe, it, expect } from "vitest";
import { enquiriesToCsv } from "@/lib/csv";

describe("enquiriesToCsv", () => {
  it("escapes commas, quotes, and newlines properly", () => {
    const csv = enquiriesToCsv([
      {
        id: "enq_1",
        name: 'Dawit "DM" Bekele',
        phone: "+251939052226",
        email: null,
        serviceName: "Paid ads",
        budgetRange: "25,000 - 50,000 ETB",
        message: "Hello,\nWe need \"Reels\" & ads.",
        sourcePage: "/contact",
        status: "NEW",
        notes: null,
        contactedAt: null,
        createdAt: new Date("2026-03-01T10:00:00.000Z"),
      },
    ]);

    const lines = csv.split("\r\n");
    expect(lines[0]).toBe(
      "id,name,phone,email,serviceName,budgetRange,message,sourcePage,status,notes,contactedAt,createdAt"
    );
    expect(csv).toContain('"Dawit ""DM"" Bekele"');
    expect(csv).toContain('"25,000 - 50,000 ETB"');
    expect(csv).toContain('"Hello,\nWe need ""Reels"" & ads."');
    expect(csv).toContain("2026-03-01T10:00:00.000Z");
    expect(csv).toContain(",+251939052226,");
  });

  it("neutralises cells that a spreadsheet would run as a formula", () => {
    const base = {
      id: "enq_2", phone: "+251939052226", email: null, serviceName: null, budgetRange: null,
      sourcePage: "/contact", status: "NEW", notes: null, contactedAt: null,
      createdAt: "2026-03-01",
    };
    const csv = enquiriesToCsv([{ ...base, name: "=1+1", message: "@SUM(A1)" }]);
    expect(csv).toContain(",'=1+1,");
    expect(csv).toContain(",'@SUM(A1),");
  });
});
