import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { LanguageSwitch, useI18n } from "@/i18n/LanguageProvider";
import { bookingLink } from "@/content/site";
import logoAsset from "@/assets/lonko-hostel-logo.png.asset.json";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "#journey", key: "journey" },
  { href: "#landscape", key: "landscape" },
  { href: "#price", key: "price" },
  { href: "#faq", key: "faq" },
] as const;

export function Header() {
  const { tour } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The mobile panel closes with Escape, as any disclosed navigation should.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const booking = bookingLink(tour.booking.whatsappMessage);
  const solid = scrolled || menuOpen;
  const bookHref = booking.enabled ? booking.href : "#booking";
  const bookTarget = booking.enabled
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "border-b border-border bg-saline/95 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto grid h-16 w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:flex sm:justify-between sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <img
            src={logoAsset.url}
            alt={tour.brand.logoAlt}
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 rounded-full ring-1 ring-volcanic/15"
          />
          <span className="min-w-0">
            <span className="block truncate text-[11px] font-extrabold tracking-[0.14em] text-volcanic sm:text-[13px] sm:tracking-[0.18em]">
              {tour.brand.name}
            </span>
            <span className="block text-[10px] font-medium tracking-wide text-stone sm:text-[11px]">
              {tour.brand.by}
            </span>
          </span>
        </a>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <nav aria-label={tour.nav.mainLabel} className="hidden items-center gap-6 md:flex">
            {NAV.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="text-sm font-semibold text-volcanic/80 transition-colors hover:text-terracotta"
              >
                {tour.nav[item.key]}
              </a>
            ))}
          </nav>
          <LanguageSwitch className="hidden md:flex" />
          <a
            href={bookHref}
            {...bookTarget}
            className="hidden h-11 items-center rounded-full bg-terracotta px-5 text-sm font-bold text-saline transition-colors hover:bg-terracotta/90 sm:inline-flex"
          >
            {tour.nav.book}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? tour.nav.closeMenu : tour.nav.openMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-saline/80 text-volcanic md:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav" className="border-t border-border bg-saline md:hidden">
          <nav aria-label={tour.nav.mobileLabel} className="mx-auto max-w-6xl px-4 py-4">
            <ul className="space-y-1">
              {NAV.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-xl px-3 py-3 text-base font-semibold text-volcanic transition-colors hover:bg-mineral/60"
                  >
                    {tour.nav[item.key]}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={bookHref}
                  {...bookTarget}
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 block rounded-xl bg-terracotta px-3 py-3 text-center text-base font-bold text-saline"
                >
                  {tour.nav.book}
                </a>
              </li>
            </ul>
            <LanguageSwitch className="mt-3 flex gap-2 px-3" />
          </nav>
        </div>
      )}
    </header>
  );
}
