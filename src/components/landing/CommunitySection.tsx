import { Send } from "lucide-react";

import Reveal from "@/components/landing/Reveal";
import { siteConfig } from "@/config/site";
import { imageSet, storyUrl } from "@/content/heroArtwork";
import { landingContent } from "@/content/landing.pl";

export default function CommunitySection() {
  const community = landingContent.community;
  const group = siteConfig.social.find(({ channel }) => channel === "telegramGroup");

  return (
    <section className="community" aria-labelledby="community-heading">
      <Reveal className="site-container community-copy">
        <h2 id="community-heading" className="section-title">
          {community.title} <em>{community.emphasis}</em>
        </h2>
        <p className="section-lead">{community.description}</p>
        {group && (
          <a className="community-link" href={group.href} target="_blank" rel="noopener noreferrer">
            <Send size={19} aria-hidden="true" />
            <span>{community.linkLabel}</span>
          </a>
        )}
      </Reveal>
      <Reveal className="community-scene watercolor">
        <picture>
          <source type="image/avif" srcSet={imageSet("stol", [640, 1440], "avif")} sizes="100vw" />
          <img
            alt={community.imageAlt}
            src={storyUrl("stol-1440.webp")}
            srcSet={imageSet("stol", [640, 1440], "webp")}
            sizes="100vw"
            width="1440"
            height="960"
            loading="lazy"
            decoding="async"
          />
        </picture>
      </Reveal>
    </section>
  );
}
