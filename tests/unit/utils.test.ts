import { describe, it, expect } from "vitest";
import { cn } from "@/lib/utils";

describe("cn", () => {
  it("keeps the text colour next to a custom text size", () => {
    expect(cn("text-white", "text-body")).toBe("text-white text-body");
    expect(cn("text-ink-900 text-small", "text-white")).toBe("text-small text-white");
    expect(cn("text-small", "text-h1")).toBe("text-h1");
  });
});
