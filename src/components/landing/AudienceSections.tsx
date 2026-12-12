import CtaLink from "@/components/landing/CtaLink";
import LandingIcon from "@/components/landing/LandingIcon";
import Reveal from "@/components/landing/Reveal";
import { imageSet, storyUrl } from "@/content/heroArtwork";
import { landingContent } from "@/content/landing.pl";

export function ForLocalsSection() {
  const local = landingContent.forLocals;

  return (
    <section id="dla-szukajacych-lokalnie" className="principles" tabIndex={-1} aria-labelledby="for-locals-heading">
      <h2 className="sr-only" id="for-locals-heading">{local.eyebrow}</h2>
      <div className="site-container">
        {local.benefits.map((benefit) => (
          <article className="benefit-card" key={benefit.id}>
            <img src={storyUrl(benefit.art + "-256.webp")} width="104" height="104" alt="" decoding="async" />
            <div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ForLocalPlacesSection() {
  const places = landingContent.forLocalPlaces;
  const sizes = "(min-width: 900px) 42vw, 92vw";
  return (
    <section id="dla-lokalnych-miejsc" className="section-space relative" tabIndex={-1} aria-labelledby="for-places-heading">
      <span id="dla-gospodarstw" aria-hidden="true" className="absolute top-0" />
      <div className="site-container local-places-section-shell">
        <Reveal>
          <p className="eyebrow">{places.eyebrow}</p>
          <h2 id="for-places-heading" className="section-title mt-5">{places.title}</h2>
          <p className="section-lead mt-5">{places.description}</p>
          <div className="places-list">
            {places.benefits.map((benefit) => (
              <article key={benefit.id} className="local-places-benefit-card">
                <LandingIcon name={benefit.icon} className="size-6" />
                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="places-availability">{places.availability}</p>
          <div className="places-actions">
            <CtaLink content={places.cta} />
            <CtaLink content={places.faqCta} />
          </div>
        </Reveal>
        <Reveal className="places-picture watercolor">
          <picture>
            <source type="image/avif" srcSet={imageSet("pasieka", [640, 1280], "avif")} sizes={sizes} />
            <img src={storyUrl("pasieka-640.webp")} srcSet={imageSet("pasieka", [640, 1280], "webp")} sizes={sizes}
              alt={places.imageAlt} loading="lazy" decoding="async" width="1280" height="905" />
          </picture>
        </Reveal>
      </div>
    </section>
  );
}
