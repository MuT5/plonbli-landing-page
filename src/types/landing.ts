export type HttpsUrl = `https://${string}`;
export type InternalAnchor = `#${string}`;
export type LinkHref = HttpsUrl | InternalAnchor;

export type SiteLinkKey =
  | "home"
  | "howItWorks"
  | "forLocals"
  | "forLocalPlaces"
  | "materials"
  | "faq";

export type SocialChannel = "telegramChannel" | "telegramGroup" | "instagram" | "facebook" | "x" | "youtube";

export type LandingCtaId = "hero-how-it-works" | "for-local-places-print" | "for-local-places-faq";

export type LandingIconName =
  | "map-pin"
  | "search"
  | "message-circle"
  | "calendar-check"
  | "sprout"
  | "leaf"
  | "heart-handshake"
  | "badge-info";

export interface SocialLinkConfig {
  readonly channel: SocialChannel;
  readonly label: string;
  readonly ariaLabel: string;
  readonly href: HttpsUrl;
}

export interface SiteConfig {
  readonly name: "Od Swoich.pl";
  readonly copyrightYear: number;
  readonly locale: "pl-PL";
  readonly language: "pl";
  readonly siteUrl: HttpsUrl;
  readonly links: Readonly<Record<SiteLinkKey, LinkHref>>;
  readonly social: readonly SocialLinkConfig[];
}

export interface CtaContent {
  readonly id: LandingCtaId;
  readonly label: string;
  readonly ariaLabel: string;
  readonly target: SiteLinkKey;
  readonly variant: "primary" | "secondary" | "text";
}

export interface NavigationItem {
  readonly label: string;
  readonly target: SiteLinkKey;
}

export interface BenefitItem {
  readonly id: string;
  readonly icon: LandingIconName;
  readonly title: string;
  readonly description: string;
}

export interface HowItWorksStep {
  readonly id: string;
  readonly number: 1 | 2 | 3;
  readonly icon: LandingIconName;
  readonly title: string;
  readonly description: string;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface LandingContent {
  readonly navigation: Readonly<{
    ariaLabel: string;
    items: readonly NavigationItem[];
  }>;
  readonly hero: Readonly<{
    eyebrow: string;
    title: string;
    titleLines: readonly [string, string];
    description: string;
    primaryCta: CtaContent;
    imageAlt: string;
    projectNote: string;
  }>;
  readonly why: Readonly<{
    eyebrow: string;
    title: string;
    emphasis: string;
    paragraphs: readonly string[];
  }>;
  readonly howItWorks: Readonly<{
    eyebrow: string;
    title: string;
    description: string;
    steps: readonly [HowItWorksStep, HowItWorksStep, HowItWorksStep];
  }>;
  readonly forLocals: Readonly<{
    eyebrow: string;
    benefits: readonly { readonly id: string; readonly art: string; readonly title: string; readonly description: string }[];
  }>;
  readonly forLocalPlaces: Readonly<{
    eyebrow: string;
    title: string;
    description: string;
    benefits: readonly BenefitItem[];
    availability: string;
    cta: CtaContent;
    faqCta: CtaContent;
    imageAlt: string;
  }>;
  readonly materials: Readonly<{
    eyebrow: string;
    title: string;
    description: string;
    sign: string;
    flyer: string;
    privacy: string;
  }>;
  readonly faq: Readonly<{
    eyebrow: string;
    title: string;
    description: string;
    items: readonly FaqItem[];
  }>;
  readonly community: Readonly<{
    title: string;
    emphasis: string;
    description: string;
    linkLabel: string;
    imageAlt: string;
  }>;
  readonly footer: Readonly<{
    description: string;
    navigationLabel: string;
    socialLabel: string;
  }>;
}
