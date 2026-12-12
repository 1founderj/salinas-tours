import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { languages, type TourContent, type TourLanguage } from "@/content";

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

/** Stored choice first, then the browser language, then the default. */
function detectLanguage(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored && isRegistered(stored)) return stored;
  } catch {
    // Storage can be blocked (private mode); fall through to the browser language.
  }
  const preferred = window.navigator.language?.slice(0, 2).toLowerCase();
  return preferred && isRegistered(preferred) ? preferred : null;
}

/**
 * Minimal i18n provider. The whole copy lives in `src/content/<lang>.ts`,
 * so translating the site means adding one file and registering it in
 * `src/content/index.ts` — no component changes needed.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [code, setCodeState] = useState(languages[0]?.code ?? "en");
  const current = languages.find((language) => language.code === code) ?? languages[0];

  // Restore the visitor's preference after hydration: the server renders the default language.
  useEffect(() => {
    const detected = detectLanguage();
    if (!detected) return;
    setCodeState((value) => (value === detected ? value : detected));
  }, []);

  const setCode = useCallback((next: string) => {
    setCodeState(next);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // Ignore: the switch still applies to the current page view.
    }
  }, []);

  // Keep <html lang> in sync with the active language (SEO + screen readers).
  useEffect(() => {
    if (current && typeof document !== "undefined") {
      document.documentElement.lang = current.code;
    }
  }, [current]);

  if (!current) throw new Error("No language registered in src/content/index.ts");

  return (
    <I18nContext.Provider value={{ tour: current.tour, code: current.code, setCode, languages }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <LanguageProvider>");
  return ctx;
}

/** Renders a language switcher; hidden until 2+ languages are registered. */
export function LanguageSwitch({ className }: { className?: string }) {
  const { code, setCode, languages: langs } = useI18n();
  if (langs.length < 2) return null;
  return (
    <div className={className} role="group" aria-label="Language">
      {langs.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setCode(l.code)}
          aria-pressed={l.code === code}
          className={`px-2 py-1 text-xs font-semibold tracking-widest uppercase transition-colors ${
            l.code === code ? "opacity-100" : "opacity-50 hover:opacity-80"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
