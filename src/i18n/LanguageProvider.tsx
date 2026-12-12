import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { languages, type TourContent, type TourLanguage } from "@/content";
import { Flag } from "@/components/site/Flag";
import { cn } from "@/lib/utils";

type I18nValue = {
  /** Copy of the active language. */
  tour: TourContent;
  code: string;
  setCode: (code: string) => void;
  languages: TourLanguage[];
};

const I18nContext = createContext<I18nValue | null>(null);

const LANGUAGE_STORAGE_KEY = "salinas-language";

function isRegistered(code: string): boolean {
  return languages.some((language) => language.code === code);
}

/** Only a previously chosen language is restored; the default is Spanish. */
function storedLanguage(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return stored && isRegistered(stored) ? stored : null;
  } catch {
    // Storage can be blocked (private mode); keep the default language.
    return null;
  }
}

/**
 * Minimal i18n provider: Spanish is the default language, the visitor's choice
 * is persisted, and `<html lang>` plus the document metadata follow it.
 * Copy lives in `src/content/<lang>.ts` and is registered in `src/content/index.ts`.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [code, setCodeState] = useState(languages[0]?.code ?? "es");
  const current = languages.find((language) => language.code === code) ?? languages[0];

  // Restore the visitor's saved choice after hydration; SSR always renders Spanish.
  useEffect(() => {
    const stored = storedLanguage();
    if (!stored) return;
    setCodeState((value) => (value === stored ? value : stored));
  }, []);

  const setCode = useCallback((next: string) => {
    setCodeState(next);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // Ignore: the switch still applies to the current page view.
    }
  }, []);

  // Keep the document in sync with the active language (SEO + screen readers).
  useEffect(() => {
    if (!current || typeof document === "undefined") return;
    document.documentElement.lang = current.code;
    document.title = current.tour.meta.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = current.tour.meta.description;
    const ogLocale = document.querySelector<HTMLMetaElement>('meta[property="og:locale"]');
    if (ogLocale) ogLocale.content = localeTag(current.code);
  }, [current]);

  if (!current) throw new Error("No language registered in src/content/index.ts");

  return (
    <I18nContext.Provider value={{ tour: current.tour, code: current.code, setCode, languages }}>
      {children}
    </I18nContext.Provider>
  );
}

function localeTag(code: string): string {
  switch (code) {
    case "en":
      return "en_US";
    case "fr":
      return "fr_FR";
    case "de":
      return "de_DE";
    default:
      return "es_PE";
  }
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <LanguageProvider>");
  return ctx;
}

/** Flag-based language switcher; hidden until 2+ languages are registered. */
export function LanguageSwitch({ className }: { className?: string }) {
  const { code, setCode, languages: langs, tour } = useI18n();
  if (langs.length < 2) return null;

  return (
    <div
      className={cn("flex items-center gap-1", className)}
      role="group"
      aria-label={tour.nav.languageLabel}
    >
      {langs.map((language) => (
        <button
          key={language.code}
          type="button"
          onClick={() => setCode(language.code)}
          aria-pressed={language.code === code}
          aria-label={language.label}
          title={language.label}
          className={cn(
            "flex items-center gap-1 rounded-full px-1.5 py-1 transition-all",
            language.code === code
              ? "opacity-100 ring-1 ring-current"
              : "opacity-55 hover:opacity-90",
          )}
        >
          <Flag code={language.code} className="h-3 w-[18px] rounded-[2px] ring-1 ring-black/10" />
          <span className="text-[10px] font-bold tracking-widest uppercase">{language.code}</span>
        </button>
      ))}
    </div>
  );
}
