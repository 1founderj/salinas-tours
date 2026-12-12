import { en, type TourContent } from "./en";
import { es } from "./es";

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
 * The first language is the default (server-rendered) one. The switcher
 * appears automatically once two or more languages are registered, and the
 * visitor's choice is persisted in localStorage.
 */
export const languages: TourLanguage[] = [
  { code: "en", label: "English", tour: en },
  { code: "es", label: "Español", tour: es },
];
