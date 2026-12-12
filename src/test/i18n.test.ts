import { describe, expect, it } from "vitest";

import { en } from "@/content/en";
import { es } from "@/content/es";

/** Normalises the tree to its key/type shape so two translations can be compared. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.length === 0 ? [] : [shape(value[0])];
  if (value !== null && typeof value === "object") {
    const source = value as Record<string, unknown>;
    return Object.fromEntries(
      Object.keys(source)
        .sort()
        .map((key) => [key, shape(source[key])]),
    );
  }
  return typeof value;
}

function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value !== null && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

describe("Spanish translation", () => {
  it("mirrors the English structure exactly", () => {
    expect(shape(es)).toEqual(shape(en));
  });

  it("has no empty strings", () => {
    const texts = strings(es);
    expect(texts.length).toBeGreaterThan(0);
    for (const text of texts) expect(text.trim().length).toBeGreaterThan(0);
  });

  it("keeps the official tour facts", () => {
    expect(es.pricing.price).toBe("S/ 90");
    expect(es.pricing.priceUnit).toBe("por persona");

    const lagoon = es.pricing.notIncluded.find((item) => item.text === "Entrada a la laguna");
    expect(lagoon?.note).toContain("S/ 6");

    expect(es.journey.steps[0]?.time).toContain("5:30");
    expect(es.journey.steps[0]?.time).toContain("5:45");
    expect(es.journey.steps.at(-1)?.time).toContain("1:00 p.m.");

    expect(es.booking.policy).toMatch(/24 horas/);
    expect(es.booking.steps[1]?.text).toMatch(/pago total por adelantado/i);
    expect(es.faq.items.find((item) => item.q.includes("flamencos"))?.a).toMatch(
      /nunca está garantizado/i,
    );
  });
});
