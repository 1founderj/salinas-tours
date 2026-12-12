import { en, type TourContent } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { de } from "./de";

export type { TourContent } from "./en";

export type TourLanguage = {
  /** ISO language code, also used as the switcher value. */
  code: string;
  /** Label shown in the language switcher. */
  label: string;
  tour: TourContent;
};

/**
 * REGISTER LANGUAGES HERE.
 *
 * Spanish is the default language (first entry): it is what the server renders
 * and what a first-time visitor sees. The visitor's choice is persisted in
 * localStorage. Add a language by creating `src/content/<code>.ts`, registering
 * it here and mirroring the keys — `src/test/i18n.test.ts` enforces parity.
 */
export const languages: TourLanguage[] = [
  { code: "es", label: "Español", tour: es },
  { code: "en", label: "English", tour: en },
  { code: "fr", label: "Français", tour: fr },
  { code: "de", label: "Deutsch", tour: de },
];
