import { describe, expect, it } from "vitest";
import { projects, contact } from "@/data/content";

describe("content rules", () => {
  it("has exactly 3 featured projects", () => {
    expect(projects.filter((p) => p.tier === "featured")).toHaveLength(3);
  });
  it("text-only project shows no image", () => {
    expect(projects.find((p) => p.tier === "text")?.hasImage).toBe(false);
  });
  it("uses the placeholder email and no phone", () => {
    expect(contact.email).toBe("hello@example.com");
    expect(JSON.stringify(contact)).not.toMatch(/phone|\+63/i);
  });
});
