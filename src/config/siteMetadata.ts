import { launchCategory } from "../content/launchCategory.ts";
import type { SocialLinkConfig } from "../types/landing.ts";

const siteUrl = "https://odswoich.pl" as const;
const canonicalUrl = `${siteUrl}/` as const;
const name = "Od Swoich.pl";
export const brandHeadlineLines = ["Dobre jedzenie", "zbliża ludzi."] as const;
export const brandHeadline = brandHeadlineLines.join(" ");
const title = `${name} | ${launchCategory.searchTitle}`;
const socialTitle = `${name} | ${brandHeadline}`;
const description = launchCategory.searchDescription;
const socialImageAlt = `Dwie kobiety rozmawiają w ogrodzie warzywnym. ${name}. ${brandHeadline} Łączymy miasto i wieś.`;

// Only owner-confirmed destinations belong here. Identity metadata excludes community groups.
const socialProfiles: readonly SocialLinkConfig[] = [
  { channel: "x", label: "@odswoich", ariaLabel: `${name} w serwisie X (@odswoich)`, href: "https://x.com/odswoich" },
  { channel: "telegramGroup", label: "Grupa na Telegramie", ariaLabel: `Grupa na Telegramie (${name})`, href: "https://t.me/OdSwoich" },
];

export const siteMetadata = {
  name,
  author: name,
  copyrightYear: 2026,
  language: "pl",
  locale: "pl-PL",
  openGraphLocale: "pl_PL",
  siteUrl,
  canonicalUrl,
  title,
  description,
  socialProfiles,
  icons: {
    favicon: "/branding/favicon.ico",
    vector: "/branding/favicon.svg",
    pngSizes: [16, 32, 48],
    appleTouchIcon: "/branding/apple-touch-icon-180.png",
  },
  openGraph: {
    title: socialTitle,
    description,
    type: "website",
    image: {
      url: `${siteUrl}/branding/og-odswoich-v5.jpg`,
      type: "image/jpeg",
      width: 1200,
      height: 630,
      alt: socialImageAlt,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description,
    image: {
      url: `${siteUrl}/branding/twitter-odswoich-v5.jpg`,
      alt: socialImageAlt,
    },
  },
  organizationLogoUrl: `${siteUrl}/branding/icon-512.png`,
} as const;

export function createRobotsTxt() {
  return [
    "User-agent: Googlebot",
    "Allow: /",
    "",
    "User-agent: Bingbot",
    "Allow: /",
    "",
    "User-agent: Twitterbot",
    "Allow: /",
    "",
    "User-agent: facebookexternalhit",
    "Allow: /",
    "",
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${siteMetadata.siteUrl}/sitemap.xml`,
    "",
  ].join("\n");
}

export function createSitemapXml() {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    "  <url>",
    `    <loc>${siteMetadata.canonicalUrl}</loc>`,
    "  </url>",
    "  <url>",
    `    <loc>${siteMetadata.canonicalUrl}na-targ/</loc>`,
    "  </url>",
    "</urlset>",
    "",
  ].join("\n");
}

export function createStructuredData() {
  const profileUrls = socialProfiles.filter(({ channel }) => channel !== "telegramGroup").map(({ href }) => href);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteMetadata.canonicalUrl}#organization`,
        name: siteMetadata.name,
        url: siteMetadata.canonicalUrl,
        slogan: brandHeadline,
        logo: siteMetadata.organizationLogoUrl,
        ...(profileUrls.length ? { sameAs: profileUrls } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${siteMetadata.canonicalUrl}#website`,
        url: siteMetadata.canonicalUrl,
        name: siteMetadata.name,
        description: siteMetadata.description,
        inLanguage: siteMetadata.locale,
        publisher: { "@id": `${siteMetadata.canonicalUrl}#organization` },
      },
    ],
  } as const;
}
