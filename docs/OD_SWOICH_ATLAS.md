# Od Swoich.pl | Branding v5.2

The public site explains a **planned** map of local farms and direct pickup. The headline is “Dobre jedzenie zbliża ludzi.” The brand name contains U+202F, while the domain remains `odswoich.pl`. Keep the beta app, pilot registration and mailing list off this page.

## Editing the page

- `src/config/siteMetadata.ts`: brand name, headline, canonical origin, social cards, sitemap, JSON-LD and confirmed profiles.
- `src/content/landing.pl.ts`: navigation, hero, principles, three discovery steps, the orchard story, farmers, print tools, FAQ and footer. Visible copy passes through the Polish typography helper.
- `src/content/launchCategory.ts`: hero lead, orchard scene data, food examples and search copy. `src/content/storyScenes.ts` separates foreground scenes from the background art.
- `src/content/heroArtwork.ts`: resolves bundled art via Vite so only the hashed output is referenced by the prerendered site.
- `src/index.css`, `src/atlas-sections.css` and `src/components/landing/atlas-story.css`: shared tokens, paper layout and scroll mechanics. Keep the hero on the garden illustration in portrait and landscape, with both faces visible. Reduced motion uses a separate still per step.
- `public/branding` and `public/site.webmanifest`: official assets from `08-web/public`. The header uses the full mark, the footer uses its on-dark version. Fonts are local WOFF2 subsets of Noto Sans and Noto Serif with Polish characters, under the OFL in `public/fonts/LICENSE-Noto.txt`.

## Artwork

Source: the local **OdSwoich-branding-v5.2.zip** kit. Retain the kit outside version control. Do not copy the full archive into `public` or `dist`. Only the reviewed assets from `scripts/public-assets.mjs` are copied alongside Vite output.

The illustrations in `src/assets/story/` are delivery derivatives: garden (`ogrod`), orchard detail (`skrzynka`), orchard meeting (`sad`), apiary (`pasieka`), ambient details (`koszyk`, `furtka`, `chleb`), the shared-table finale (`stol`), hand-painted produce and print previews. The closing invitation uses the confirmed Telegram group URL from site configuration. The approved art is illustrative and does not identify real partners. Foreground images use AVIF and WebP. Small cutouts and the print previews use WebP.

One additional illustration was created using built-in ImageGen, referencing the kit's `02-sad-jablkowy.png`. Its responsive files are `src/assets/story/mapa-{640,960}.{avif,webp}`. The phone is illustrative, not a screenshot of the beta. Original generation prompt:

> Use case: illustration-story. Image 1: the Od Swoich apple orchard painting, for the identity of the man on the right, his wardrobe, the orchard location and exact painting technique. Paint ONE new horizontal 3:2 full-bleed illustration: the previous moment that morning, the same young wavy-haired, short-bearded man in the same oatmeal linen shirt finds this orchard on his smartphone while still in town. An intimate over-the-shoulder view from behind his right shoulder, a little of his recognisable profile and tousled brown hair at right, his single relaxed hand holding a portrait smartphone at center, easy to see. On the phone a beautifully simple illustrated light sage countryside map with ONE olive green location pin, a few pale winding roads, and a small borderless inset picture of the reference white cottage, terracotta roof and apple trees at bottom. No text, letters, labels, brands, numbers, watermarks or other UI. A sunlit wooden kitchen table by an open window with a softly painted, slightly out-of-focus view over the rooftops of a small Polish town, some greenery, an empty wicker basket for his visit. Late summer morning, warm muted golden light. Match the reference’s detailed editorial watercolor and colored-pencil hatching on warm textured paper, expressive and naturalistic not a photograph or cartoon. No orchard woman yet, no extra people or hands, no apples on the table. Keep phone fully visible, profile and phone inside the central 75 percent, composition spacious, authentic. No frames or margins.

## Print tools

`public/na-targ/` is a standalone editor adapted from the kit. Use `/na-targ/` for an A4 sign, `?format=ulotka` for four A6 flyers on A4, `?format=cennik` for prices and `?format=cenowki` for six labels. Each format offers a read-only “Pokaż przykład” preview that preserves the draft. Return via “Wróć do projektu”, Escape or the mobile editing button. The editor has no network submission. Projects can be exported and restored as local JSON. The optional QR code points only to the public homepage.

The editor loads its own artwork, QR and vector PDF resources, not the landing bundle. The print previews on the homepage are static examples. Keep PDF/PNG generation local. Never replace the reviewed files with an unreviewed full-kit demo.

## Local checks

Use Node 22.12+ from the 22.x line and the commands in README. In addition to the automated checks, inspect both sides of the mobile menu breakpoint, verify the three story transitions in both directions, and try a real A4 export with Polish text. The print tests cover desktop Chromium and mobile WebKit, including downloads, editing, privacy and accessibility. Run `npm run build` and `npm run verify:dist` before any separately approved deployment.
