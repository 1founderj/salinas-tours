// ============================================================
// SITE CONFIG — contact & booking details
//
// TODO: fill these in as soon as you have the real values.
// Every field left as "" is shown on the site as "coming soon"
// and never invented.
// ============================================================

export const siteConfig = {
  // Public domain, no trailing slash. Drives canonical URLs, og:url and the sitemap.
  siteUrl: "https://www.tourlagunadesalinas.com",

  // WhatsApp booking number, international format, digits only.
  whatsappNumber: "51967747733",

  // Human-readable number for the footer contact block.
  whatsappDisplay: "+51 967 747 733",

  // Prefilled message when the WhatsApp chat opens (English default).
  whatsappMessage:
    "Hello! I'd like to book the SALINAS 4x4 EXPERIENCE tour (Salinas — Breakfast with Llamas and Alpacas).",

  // TODO: not provided yet — leave empty until confirmed.
  email: "",

  // TODO: not provided yet — leave empty until confirmed.
  phone: "",

  // TODO: social profiles, full URLs — leave empty until confirmed.
  social: {
    instagram: "",
    facebook: "",
  },
} as const;

/** Canonical base URL without a trailing slash. */
export function siteBaseUrl(): string {
  return siteConfig.siteUrl.replace(/\/+$/, "");
}

/**
 * Turns a path into an absolute URL when the domain is known.
 * Falls back to the path itself so metadata never crashes in local development.
 */
export function absoluteUrl(path: string): string {
  const base = siteBaseUrl();
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return base ? `${base}${normalized}` : normalized;
}

/**
 * Booking channel for every "Book" button.
 * Until `whatsappNumber` is set, the link is disabled and the UI
 * shows an honest "coming soon" state instead of a fake button.
 */
export function bookingLink(message: string = siteConfig.whatsappMessage): {
  href: string;
  enabled: boolean;
} {
  if (!siteConfig.whatsappNumber) {
    return { href: "#booking", enabled: false };
  }
  const text = encodeURIComponent(message);
  return { href: `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`, enabled: true };
}
