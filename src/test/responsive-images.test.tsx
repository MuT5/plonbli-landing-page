import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ForLocalPlacesSection } from "@/components/landing/AudienceSections";
import HeroSection from "@/components/landing/HeroSection";
import SiteFooter from "@/components/landing/SiteFooter";
import SiteHeader from "@/components/landing/SiteHeader";
import { siteConfig } from "@/config/site";
import { landingContent } from "@/content/landing.pl";
import { storyUrl } from "@/content/heroArtwork";

describe("responsive landing images", () => {
  it("prioritizes the hero and offers mobile and desktop AVIF/WebP variants", () => {
    const { container } = render(<HeroSection />);
    const image = screen.getByAltText(landingContent.hero.imageAlt);
    const sources = Array.from(container.querySelectorAll("picture source"));
    expect(container.querySelector(".atlas-cover-image")).toContainElement(image);
    expect(image).toHaveAttribute("loading", "eager");
    expect(image).toHaveAttribute("fetchpriority", "high");
    expect(image).toHaveAttribute("decoding", "async");
    expect(image).toHaveAttribute("width", "1055");
    expect(image).toHaveAttribute("height", "1491");
    expect(image).toHaveAttribute("src", storyUrl("ogrod-1055.webp"));
    expect(image).toHaveAttribute("srcset", `${storyUrl("ogrod-640.webp")} 640w, ${storyUrl("ogrod-1055.webp")} 1055w`);

    expect(sources).toHaveLength(1);
    expect(sources[0]).toHaveAttribute("type", "image/avif");
    expect(sources[0]).toHaveAttribute("srcset", `${storyUrl("ogrod-640.avif")} 640w, ${storyUrl("ogrod-1055.avif")} 1055w`);
    expect(image).toHaveAttribute("sizes");
    expect(sources[0].getAttribute("sizes")).toBe(image.getAttribute("sizes"));
  });

  it("loads the apiary illustration lazily in both formats", () => {
    const { container } = render(<ForLocalPlacesSection />);
    const image = screen.getByRole("img", { name: landingContent.forLocalPlaces.imageAlt });
    expect(image).toHaveAttribute("loading", "lazy");
    expect(image).toHaveAttribute("src", storyUrl("pasieka-640.webp"));
    expect(image).toHaveAttribute("srcset", `${storyUrl("pasieka-640.webp")} 640w, ${storyUrl("pasieka-1280.webp")} 1280w`);
    expect(container.querySelector('source[type="image/avif"]')).toHaveAttribute(
      "srcset", `${storyUrl("pasieka-640.avif")} 640w, ${storyUrl("pasieka-1280.avif")} 1280w`,
    );
  });

  it("uses the full SVG mark on light and dark surfaces with accessible text", () => {
    const { container, unmount } = render(<SiteHeader />);
    const headerLogo = container.querySelector<HTMLImageElement>("header img");

    expect(headerLogo).not.toBeNull();
    expect(headerLogo).toHaveAttribute("alt", siteConfig.name);
    expect(headerLogo).toHaveAttribute("src", "/branding/odswoich-logo-poziome-color.svg");
    expect(headerLogo).not.toHaveAttribute("loading", "lazy");

    unmount();
    const { container: footerContainer } = render(<SiteFooter />);
    const footerLogo = footerContainer.querySelector<HTMLImageElement>("footer img");

    expect(footerLogo).not.toBeNull();
    expect(footerLogo).toHaveAttribute("alt", siteConfig.name);
    expect(footerLogo).toHaveAttribute("loading", "lazy");
    expect(footerLogo).toHaveAttribute("src", "/branding/odswoich-logo-poziome-on-dark.svg");
  });
});
