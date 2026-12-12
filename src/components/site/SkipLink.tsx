import { useI18n } from "@/i18n/LanguageProvider";

/** Keyboard users can jump straight to the page content. */
export function SkipLink() {
  const { tour } = useI18n();

  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-saline focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-volcanic"
    >
      {tour.nav.skipToContent}
    </a>
  );
}
