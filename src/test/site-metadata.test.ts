import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";
import { launchCategory } from "@/content/launchCategory";
import {
  createRobotsTxt,
  createSitemapXml,
  createStructuredData,
  siteMetadata,
} from "@/config/siteMetadata";

describe("site metadata contract", () => {
  it("uses one identity and URL source for metadata and visible links", () => {
    expect(siteMetadata.name).toBe("Od\u202fSwoich.pl");
    expect(siteConfig.name).toBe(siteMetadata.name);
    expect(siteConfig.locale).toBe(siteMetadata.locale);
    expect(siteMetadata.canonicalUrl).toBe("https://odswoich.pl/");
    expect(siteConfig.siteUrl).toBe(siteMetadata.siteUrl);
    expect(siteConfig.links.home).toBe("#start");
    expect(siteConfig.social).toEqual(siteMetadata.socialProfiles);
    expect(siteMetadata.socialProfiles.map(({ href }) => href)).toEqual([
      "https://x.com/odswoich",
      "https://t.me/OdSwoich",
    ]);
  });

  it("describes the launch category in search metadata without changing the social headline", () => {
    expect(siteMetadata.title).toBe(`${siteMetadata.name} | ${launchCategory.searchTitle}`);
    expect(siteMetadata.description).toBe(launchCategory.searchDescription);
    expect(siteMetadata.openGraph.title).toBe("Od\u202fSwoich.pl | Dobre jedzenie zbliża ludzi.");
    expect(siteMetadata.twitter.title).toBe(siteMetadata.openGraph.title);
  });

  it("publishes separate Open Graph and X crops with accessible descriptions", () => {
    expect(siteMetadata.openGraph.image.url).toBe(`${siteMetadata.siteUrl}/branding/og-odswoich-v5.jpg`);
    expect(siteMetadata.twitter.image.url).toBe(`${siteMetadata.siteUrl}/branding/twitter-odswoich-v5.jpg`);
    expect(siteMetadata.openGraph.image.width).toBe(1200);
    expect(siteMetadata.openGraph.image.height).toBe(630);
    expect(siteMetadata.openGraph.image.alt).toContain("Dwie kobiety");
    expect(siteMetadata.twitter.image.alt).toBe(siteMetadata.openGraph.image.alt);
    expect(siteMetadata.openGraph.description).toBe(launchCategory.searchDescription);
    expect(siteMetadata.twitter.card).toBe("summary_large_image");
  });

  it("derives robots and sitemap URLs from the canonical site metadata", () => {
    expect(createRobotsTxt()).toContain(`Sitemap: ${siteMetadata.siteUrl}/sitemap.xml`);
    expect(createSitemapXml()).toContain(`<loc>${siteMetadata.canonicalUrl}</loc>`);
    expect(createSitemapXml()).toContain(`<loc>${siteMetadata.canonicalUrl}na-targ/</loc>`);
  });

  it("derives valid Organization and WebSite structured data", () => {
    const structuredData = createStructuredData();
    const [organization, website] = structuredData["@graph"];

    expect(structuredData["@context"]).toBe("https://schema.org");
    expect(organization.url).toBe(siteMetadata.canonicalUrl);
    expect(organization.logo).toBe(`${siteMetadata.siteUrl}/branding/icon-512.png`);
    expect(organization.slogan).toBe("Dobre jedzenie zbliża ludzi.");
    expect(organization).toHaveProperty("sameAs", ["https://x.com/odswoich"]);
    expect(website.url).toBe(siteMetadata.canonicalUrl);
    expect(website.inLanguage).toBe(siteMetadata.locale);
  });
});
