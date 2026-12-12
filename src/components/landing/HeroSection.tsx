import { Heart, Sunrise } from "lucide-react";

import CtaLink from "@/components/landing/CtaLink";
import { imageSet, storyUrl } from "@/content/heroArtwork";
import { landingContent } from "@/content/landing.pl";
import { launchCategory } from "@/content/launchCategory";

const sizes = "(min-width: 1600px) 864px, (min-width: 900px) 54vw, 100vw";

export default function HeroSection() {
  const hero = landingContent.hero;
  const stem = launchCategory.hero.asset;

  return (
    <section aria-labelledby="atlas-title" className="atlas-intro">
      <div className="site-container atlas-spread">
        <div className="atlas-intro-copy">
          <p className="atlas-kicker"><Sunrise aria-hidden="true" />{hero.eyebrow}</p>
          <h1 id="atlas-title">
            <span>{hero.titleLines[0]}</span>{" "}
            <em>{hero.titleLines[1]}
              <svg aria-hidden="true" viewBox="0 0 220 14" fill="currentColor">
                <path d="M1 11C40 1 124-3 194 5Q231 11 213 12C139 5 78 5 1 13Z" />
                <path d="M58 10Q141 3 202 14Q133 7 58 11Z" />
              </svg>
            </em>
          </h1>
          <p className="atlas-deck">{hero.description}</p>
          <div className="atlas-actions">
            <CtaLink content={hero.primaryCta} />
            <span className="project-note"><Heart aria-hidden="true" />{hero.projectNote}</span>
          </div>
        </div>
      </div>
      <figure className="atlas-cover">
        <picture className="atlas-cover-image">
          <source type="image/avif" srcSet={imageSet(stem, [640, 1055], "avif")} sizes={sizes} />
          <img className="hero-image" src={storyUrl(stem + "-1055.webp")} srcSet={imageSet(stem, [640, 1055], "webp")}
            sizes={sizes} alt={hero.imageAlt} width="1055" height="1491" loading="eager" decoding="async" {...{ fetchpriority: "high" }} />
        </picture>
      </figure>
    </section>
  );
}
