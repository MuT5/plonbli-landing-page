import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import App from "@/App";

describe("discovery CTA visibility", () => {
  it("makes the journey available immediately and never renders a subscription entry point", () => {
    const { container } = render(<App />);
    const heading = screen.getByRole("heading", { level: 1, name: "Dobre jedzenie zbliża ludzi." });
    expect(heading.querySelector("em")).toHaveTextContent("zbliża ludzi.");
    const cta = container.querySelector('[data-cta-id="hero-how-it-works"]');
    expect(cta).toBeVisible();
    expect(cta).toHaveAttribute("href", "#jak-to-dziala");
    expect(container.querySelector("form, input[type=email], #lista-oczekujacych")).toBeNull();

    const pageLinks = Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    expect(pageLinks.length).toBeGreaterThan(0);
    for (const link of pageLinks) {
      expect(container.querySelector(link.hash)).not.toBeNull();
    }
  });

  it("explains the prelaunch status to visitors and place owners without a signup or app link", () => {
    const { container } = render(<App />);
    const hero = container.querySelector(".atlas-intro");
    expect(hero).toHaveTextContent("Tworzymy mapę lokalnych gospodarstw");
    expect(hero?.querySelectorAll("a")).toHaveLength(1);
    expect(hero?.querySelector("a")).toHaveAccessibleName("Zobacz, jak to działa");
    expect(container.querySelector('[data-faq-answer="availability"]')).toHaveTextContent("Jeszcze nie.");
    expect(container.querySelector('[data-faq-answer="who-can-join"]')).toHaveTextContent("Zgłoszenia nie są jeszcze otwarte");
    expect(container.querySelector('[data-faq-answer="who-can-join"]')).toHaveTextContent("Sposób dołączenia podamy na tej stronie");
    expect(container.querySelector('a[href*="beta" i], a[href*="app.odswoich.pl" i], a[href*="plonbli" i]')).toBeNull();
  });

  it("takes farmers to the materials first and closes the story with the shared table", () => {
    const { container } = render(<App />);
    const actions = container.querySelectorAll("#dla-lokalnych-miejsc a");
    expect(actions[0]).toHaveAccessibleName("Przygotuj materiały na targ");
    expect(actions[0]).toHaveAttribute("href", "#materialy");
    expect(actions[1]).toHaveAttribute("href", "#faq");

    const finale = within(container.querySelector<HTMLElement>("#faq + .community")!);
    expect(finale.getByRole("heading")).toHaveAccessibleName("Przy stole jest miejsce.");
    expect(finale.getByRole("img")).toHaveAttribute("srcset", expect.stringContaining("stol-1440"));
    const group = finale.getByRole("link", { name: /Telegramie/ });
    expect(group).toHaveAttribute("href", "https://t.me/OdSwoich");
    expect(group).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("offers both print formats directly in the materials section", () => {
    const { container } = render(<App />);
    const materials = within(container.querySelector<HTMLElement>("#materialy")!);
    expect(materials.getByRole("link", { name: "Zrób tabliczkę" })).toHaveAttribute("href", "/na-targ/");
    expect(materials.getByRole("link", { name: "Przygotuj ulotki" })).toHaveAttribute("href", "/na-targ/?format=ulotka");
  });
});
