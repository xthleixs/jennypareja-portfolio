import { describe, expect, it } from "vitest";
import { projects, categoryOrder } from "@/data/content";

describe("portfolio content rules", () => {
  it("uses the four approved work categories", () => {
    expect(categoryOrder.map((item) => item.category)).toEqual([
      "live",
      "class",
      "mock",
      "subcontract",
    ]);
  });

  it("keeps Likha Attelier unpublished", () => {
    expect(projects.some((project) => project.title.toLowerCase().includes("likha"))).toBe(false);
  });

  it("keeps subcontract work text-only and without a case-study route", () => {
    const subcontract = projects.find((project) => project.category === "subcontract");
    expect(subcontract).toBeDefined();
    expect(subcontract?.sections).toBeUndefined();
    expect(subcontract?.externalLink).toBeUndefined();
  });

  it("does not publish placeholder contact details", () => {
    expect(JSON.stringify(projects)).not.toMatch(/example\.com|\[add/i);
  });

  it("does not include empty case-study sections", () => {
    for (const project of projects) {
      for (const section of project.sections ?? []) {
        expect((section.paragraphs?.length ?? 0) + (section.bullets?.length ?? 0)).toBeGreaterThan(
          0,
        );
      }
    }
  });
});
