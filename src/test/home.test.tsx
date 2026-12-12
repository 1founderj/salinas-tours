import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { beforeEach, describe, expect, it } from "vitest";

import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { LanguageProvider } from "@/i18n/LanguageProvider";

function renderWithI18n(ui: ReactElement) {
  return render(<LanguageProvider>{ui}</LanguageProvider>);
}

beforeEach(() => {
  window.localStorage?.clear();
  document.documentElement.lang = "en";
});

describe("home page smoke tests", () => {
  it("renders the brand and a booking entry point in the header", () => {
    renderWithI18n(<Header />);

    expect(screen.getByText("SALINAS 4x4 EXPERIENCE")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /book now/i }).length).toBeGreaterThan(0);
  });

  it("opens and closes the mobile navigation panel", async () => {
    renderWithI18n(<Header />);

    const toggle = screen.getByRole("button", { name: /open menu/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);

    expect(await screen.findByRole("button", { name: /close menu/i })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(document.getElementById("mobile-nav")).not.toBeNull();
  });

  it("renders the hero headline and an accessible slide control", () => {
    renderWithI18n(<Hero />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "A Morning Beyond the Ordinary",
    );
    expect(screen.getByRole("button", { name: /show slide 1 of 2/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByAltText(/4x4 vehicle on a rocky Andean track/i)).toBeInTheDocument();
  });

  it("switches the interface to Spanish and updates the document language", async () => {
    renderWithI18n(<Header />);

    fireEvent.click(screen.getByRole("button", { name: "Español" }));

    expect(await screen.findByText("El recorrido")).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("es");
    expect(screen.getByRole("link", { name: "Reservar ahora" })).toBeInTheDocument();
  });
});
