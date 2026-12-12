import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { beforeEach, describe, expect, it } from "vitest";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { LanguageProvider } from "@/i18n/LanguageProvider";

function renderWithI18n(ui: ReactElement) {
  return render(<LanguageProvider>{ui}</LanguageProvider>);
}

beforeEach(() => {
  window.localStorage?.clear();
  document.documentElement.lang = "es";
});

describe("home page smoke tests", () => {
  it("renders the brand and a working WhatsApp booking entry point", () => {
    renderWithI18n(<Header />);

    expect(screen.getByText("SALINAS 4x4 EXPERIENCE")).toBeInTheDocument();

    const bookLinks = screen.getAllByRole("link", { name: /reservar ahora/i });
    expect(bookLinks.length).toBeGreaterThan(0);
    for (const link of bookLinks) {
      expect(link.getAttribute("href")).toContain("https://wa.me/51967747733");
    }
  });

  it("shows the confirmed WhatsApp number in the footer", () => {
    renderWithI18n(<Footer />);

    const link = screen.getByRole("link", { name: /whatsapp/i });
    expect(link.getAttribute("href")).toContain("https://wa.me/51967747733");
    expect(link).toHaveTextContent("+51 967 747 733");
  });

  it("opens and closes the mobile navigation panel", async () => {
    renderWithI18n(<Header />);

    const toggle = screen.getByRole("button", { name: /abrir menú/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);

    expect(await screen.findByRole("button", { name: /cerrar menú/i })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(document.getElementById("mobile-nav")).not.toBeNull();
  });

  it("renders the hero headline and an accessible slide control", () => {
    renderWithI18n(<Hero />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Una mañana fuera de lo común",
    );
    expect(screen.getByRole("button", { name: /mostrar diapositiva 1 de 2/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByAltText(/laguna de salinas enmarcada por volcanes/i)).toBeInTheDocument();
  });

  it("offers all four languages with flags", () => {
    renderWithI18n(<Header />);

    for (const label of ["Español", "English", "Français", "Deutsch"]) {
      expect(screen.getByRole("button", { name: label })).toBeInTheDocument();
    }
  });

  it("switches the interface to English and updates the document language", async () => {
    renderWithI18n(<Header />);

    fireEvent.click(screen.getByRole("button", { name: "English" }));

    expect(await screen.findByText("The Journey")).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("en");
    expect(document.title).toContain("Salinas 4x4 Experience");
    expect(screen.getByRole("link", { name: "Book now" })).toBeInTheDocument();
  });
});
