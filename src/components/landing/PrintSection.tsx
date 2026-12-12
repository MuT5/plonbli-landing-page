import { ArrowRight, Printer } from "lucide-react";

import Reveal from "@/components/landing/Reveal";
import { landingContent } from "@/content/landing.pl";
import { storyUrl } from "@/content/heroArtwork";

export default function PrintSection() {
  const content = landingContent.materials;
  return (
    <section id="materialy" className="section-space" tabIndex={-1} aria-labelledby="print-heading">
      <div className="site-container print-layout">
        <Reveal>
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 id="print-heading" className="section-title mt-5">{content.title}</h2>
          <p className="section-lead mt-5">{content.description}</p>
          <div className="print-actions">
            <a className="button-primary" href="/na-targ/"><Printer size={19} aria-hidden="true" />{content.sign}</a>
            <a className="button-text" href="/na-targ/?format=ulotka">{content.flyer} <ArrowRight size={18} aria-hidden="true" /></a>
          </div>
          <p className="print-privacy">{content.privacy}</p>
        </Reveal>
        <div className="print-preview" aria-hidden="true">
          <img src={storyUrl("cennik-512.webp")} alt="" loading="lazy" width="512" height="724" />
          <img src={storyUrl("tabliczka-512.webp")} alt="" loading="lazy" width="512" height="724" />
          <img src={storyUrl("pomidory-512.webp")} alt="" loading="lazy" width="512" height="512" />
        </div>
      </div>
    </section>
  );
}
