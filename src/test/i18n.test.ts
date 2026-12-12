import { describe, expect, it } from "vitest";

import { languages, type TourContent } from "@/content";
import { en } from "@/content/en";
import { es } from "@/content/es";
import { fr } from "@/content/fr";
import { de } from "@/content/de";

/** Normalises the tree to its key/type shape so translations can be compared. */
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

describe("i18n", () => {
  it("registers Spanish as the default language", () => {
    expect(languages.map((language) => language.code)).toEqual(["es", "en", "fr", "de"]);
    expect(languages[0]?.tour).toBe(es);
  });

  it("mirrors the English structure in every translation", () => {
    for (const tour of [es, fr, de]) {
      expect(shape(tour)).toEqual(shape(en));
    }
  });

  it("has no empty strings in any translation", () => {
    for (const tour of [es, fr, de]) {
      const texts = strings(tour);
      expect(texts.length).toBeGreaterThan(0);
      for (const text of texts) expect(text.trim().length).toBeGreaterThan(0);
    }
  });

  it("keeps the official tour facts in every language", () => {
    for (const tour of [es, fr, de]) {
      expect(tour.pricing.price).toBe("S/ 90");
      expect(tour.hero.price).toContain("90");
      expect(tour.pricing.notIncluded.some((item) => item.note.includes("S/ 6"))).toBe(true);

      expect(tour.journey.steps[0]?.time).toMatch(/5\s*(?:h|:)\s*30/);
      expect(tour.journey.steps.at(-1)?.time).toMatch(/(1:00\s*p\.m\.|13\s*[:h]\s*00)/i);

      expect(tour.booking.policy).toMatch(/24/);
      expect(tour.booking.steps[1]?.text).toMatch(/pago total|paiement intégral|Vorauszahlung/i);
      expect(tour.faq.items.find((item) => item.a.match(/4\s?[.,]?\s?300/))).toBeDefined();
    }
  });

  it("uses the same local photography in every language", () => {
    const photoUrls = (tour: TourContent) => [
      ...tour.hero.slides.map((slide) => slide.image),
      tour.intro.image,
      ...tour.highlights.items.map((item) => item.image),
      tour.journey.image,
      tour.landscape.image,
      tour.finalCta.image,
    ];

    const expected = photoUrls(en);
    for (const tour of [es, fr, de]) expect(photoUrls(tour)).toEqual(expected);
  });
});
