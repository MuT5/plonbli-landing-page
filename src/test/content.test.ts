import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";
import { createLandingContent, landingContent } from "@/content/landing.pl";
import type { LaunchCategory } from "@/content/launchCategory";
import { createStoryScenes, storyScenes } from "@/content/storyScenes";
import type { CtaContent } from "@/types/landing";

const ctas: readonly CtaContent[] = [
  landingContent.hero.primaryCta,
  landingContent.forLocalPlaces.cta,
  landingContent.forLocalPlaces.faqCta,
];

describe("landing content contract", () => {
  it("guides visitors to the map explanation without inviting them to subscribe", () => {
    expect(siteConfig.links.howItWorks).toBe("#jak-to-dziala");
    expect(siteConfig.links.materials).toBe("#materialy");
    expect(landingContent.hero.title).toBe("Dobre jedzenie zbliża ludzi.");
    expect(landingContent.hero.titleLines).toEqual(["Dobre jedzenie", "zbliża ludzi."]);
    expect(landingContent.hero.primaryCta.target).toBe("howItWorks");
    expect(landingContent.forLocalPlaces.cta.target).toBe("materials");
    expect(landingContent.forLocalPlaces.faqCta.target).toBe("faq");
    expect(JSON.stringify(landingContent)).not.toMatch(/newsletter|lista-oczekujacych|powiadom mnie|zostaw.{0,12}e-mail/i);
  });

  it("resolves every CTA through the central site configuration", () => {
    for (const cta of ctas) {
      expect(Object.prototype.hasOwnProperty.call(siteConfig.links, cta.target)).toBe(true);
    }
  });

  it("can change the featured orchard without changing the brand or journey", () => {
    const orchard = (stem: string, label: string) => ({
      desktopSrc: `${stem}-960.webp`, mobileSrc: `${stem}-640.webp`, label, alt: label,
    });
    const edition: LaunchCategory = {
      hero: { lead: "Poznaj rodzinny sad.", asset: "sad", alt: "Wejście do sadu." },
      why: ["Za zakrętem rosną stare jabłonie."],
      storyImages: {
        discovery: orchard("drzewa", "Jabłonie"), offer: orchard("owoce", "Szare renety"), contact: orchard("spotkanie", "Odbiór jabłek"),
      },
      whoCanJoin: "Sadownicy.",
      availableOffer: "Jabłka i soki.",
      searchTitle: "Mapa lokalnych sadów",
      searchDescription: "Znajdź sad blisko domu.",
    };
    const content = createLandingContent(edition);

    expect(content.hero.title).toBe(landingContent.hero.title);
    expect(content.hero.titleLines.join(" ")).toBe(content.hero.title);
    expect(content.navigation).toEqual(landingContent.navigation);
    expect(content.howItWorks).toEqual(landingContent.howItWorks);
    expect(content.hero.description).toBe(edition.hero.lead);
    expect(content.hero.imageAlt).toBe(edition.hero.alt);
    expect(content.hero.primaryCta).toEqual(landingContent.hero.primaryCta);
    expect(content.why.paragraphs).toEqual(edition.why);
    expect(content.faq.items.find(({ id }) => id === "who-can-join")?.answer).toBe(edition.whoCanJoin);
    expect(content.faq.items.find(({ id }) => id === "available-products")?.answer).toBe("Jabłka i\u00A0soki.");
    expect(createStoryScenes(edition).map(({ desktopSrc, alt }) => ({ desktopSrc, alt }))).toEqual(
      Object.values(edition.storyImages).map(({ desktopSrc, alt }) => ({ desktopSrc, alt })),
    );
    // Decorative artwork filenames are independent of the edition's visible copy.
    const copy = JSON.stringify(content, (key, value) => key === "art" ? undefined : value);
    expect(copy).not.toMatch(/piekar|miód|march|rzodkiew|pomidor|warzyw|truskawk/i);
  });

  it("does not expose a test application URL or an appUrl setting", () => {
    const serializedConfig = JSON.stringify(siteConfig).toLowerCase();

    expect(serializedConfig).not.toMatch(/plonbliapp\.vercel\.app|beta\.|app\.odswoich\.pl/);
    expect(Object.prototype.hasOwnProperty.call(siteConfig, "appUrl")).toBe(false);
  });

  it("keeps public copy clear of transactional and disallowed wording", () => {
    const publicCopy = JSON.stringify(landingContent).toLowerCase().replace(/\s+/gu, " ");
    const disallowedPhrases = [
      "producent",
      "pracowni",
      "rzemios",
      "ceramik",
      "kupuj",
      "kup teraz",
      "koszyk",
      "checkout",
      "marketplace",
      "sprzedawaj",
      "od swoich.pl nie jest sklepem",
      "nie obsługuje płatności",
      "nie przejmuje płatności",
    ];

    for (const phrase of disallowedPhrases) {
      expect(publicCopy).not.toContain(phrase);
    }
  });

  it("keeps the contact email private and excludes legacy branding and links", () => {
    const serializedPublicContent = JSON.stringify({ siteConfig, landingContent });

    expect(serializedPublicContent).not.toContain("plonbli@gmail.com");
    expect(Object.prototype.hasOwnProperty.call(siteConfig, "contact")).toBe(false);
    expect(serializedPublicContent).not.toMatch(/plonbli|1YkUnnggkF/i);
  });

  it("keeps the journey at exactly three ordered steps", () => {
    const steps = landingContent.howItWorks.steps;

    expect(steps).toHaveLength(3);
    expect(steps.map((step) => step.number)).toEqual([1, 2, 3]);
    expect(steps.map((step) => step.id)).toEqual(["find-nearby", "check-offer", "contact-directly"]);
    expect(new Set(steps.map((step) => step.id)).size).toBe(3);
  });

  it("states that the map, farm profiles and offers will be free beyond launch", () => {
    const freeAccess = landingContent.faq.items.find((item) => item.id === "free-access");

    expect(freeAccess?.answer).toContain("Korzystanie z\u00A0mapy, założenie profilu gospodarstwa i\u00A0dodawanie ofert będą bezpłatne");
    expect(freeAccess?.answer).toContain("Nie pobieramy prowizji");
    expect(freeAccess?.answer.toLowerCase()).not.toContain("na start");
  });

  it("keeps one responsive asset pair for every story scene", () => {
    expect(storyScenes.map((scene) => scene.id)).toEqual(["discovery", "offer", "contact"]);
    expect(new Set(storyScenes.map((scene) => scene.desktopSrc)).size).toBe(3);
    expect(new Set(storyScenes.map((scene) => scene.mobileSrc)).size).toBe(3);

    for (const scene of storyScenes) {
      expect(scene.desktopSrc).toMatch(/\.webp$/);
      expect(scene.mobileSrc).toMatch(/-640\.webp$/);
      expect(scene.alt.trim()).not.toBe("");
    }
  });
});
