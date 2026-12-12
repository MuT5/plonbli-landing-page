export type StoryStage = "discovery" | "offer" | "contact";

export interface SceneArtwork {
  readonly desktopSrc: string;
  readonly mobileSrc: string;
  readonly alt: string;
}

export interface SceneImage extends SceneArtwork {
  readonly label: string;
  readonly stepArtwork?: SceneArtwork;
}

/** The current edition of the atlas. Layout, navigation and contact steps stay the same across editions. */
export interface LaunchCategory {
  readonly hero: { readonly lead: string; readonly asset: string; readonly alt: string };
  readonly why: readonly string[];
  readonly storyImages: Readonly<Record<StoryStage, SceneImage>>;
  readonly whoCanJoin: string;
  readonly availableOffer: string;
  readonly searchTitle: string;
  readonly searchDescription: string;
}

export const launchCategory: LaunchCategory = {
  hero: {
    lead: "Tworzymy mapę lokalnych gospodarstw. Sprawdzisz, co jest dostępne w okolicy, i umówisz odbiór bezpośrednio z gospodarzem.",
    asset: "ogrod",
    alt: "Gospodyni i jej gościni rozmawiają przy skrzynce świeżo zebranych pomidorów i marchwi.",
  },
  why: [
    "W sadzie słyszysz, że do szarlotki najlepiej połączyć dwie odmiany. Jedna zachowa kształt, a druga rozpadnie się w mus. Sadowniczka zdradza, jak piecze swoją.",
    "Następnym razem jedziesz już do kogoś znajomego.",
  ],
  storyImages: {
    discovery: {
      desktopSrc: "koszyk-1440.webp", mobileSrc: "koszyk-640.webp",
      label: "W okolicy", alt: "Kosz warzyw i truskawek na stole w ogrodzie.",
      stepArtwork: {
        desktopSrc: "mapa-960.webp", mobileSrc: "mapa-640.webp",
        alt: "Mężczyzna sprawdza na telefonie położenie sadu zaznaczonego na mapie.",
      },
    },
    offer: {
      desktopSrc: "furtka-1440.webp", mobileSrc: "furtka-640.webp",
      label: "W sezonie", alt: "Przy ogrodowej furtce gospodarz podaje sąsiadce pomidora.",
      stepArtwork: {
        desktopSrc: "skrzynka-960.webp", mobileSrc: "skrzynka-640.webp",
        alt: "Dłonie wybierają dojrzałe jabłka z drewnianej skrzynki w sadzie.",
      },
    },
    contact: {
      desktopSrc: "chleb-1440.webp", mobileSrc: "chleb-640.webp",
      label: "Bez pośredników", alt: "Kobieta kroi chleb podczas rozmowy przy stole w wiejskiej kuchni.",
      stepArtwork: {
        desktopSrc: "sad-960.webp", mobileSrc: "sad-640.webp",
        alt: "Sadowniczka pokazuje jabłko mężczyźnie z wiklinowym koszem.",
      },
    },
  },
  whoCanJoin: "Na początek zapraszamy gospodarstwa, sady, pasieki, piekarnie i serowarnie. Zgłoszenia nie są jeszcze otwarte. Sposób dołączenia podamy na tej stronie.",
  availableOffer: "To zależy od miejsca i pory roku. Wiosną możesz trafić na pierwsze rzodkiewki, latem na truskawki i pomidory, a jesienią na jabłka prosto z sadu. W pasiece warto zapytać o miód z ostatniego miodobrania.",
  searchTitle: "Mapa lokalnych gospodarstw, sadów i pasiek",
  searchDescription: "Dobre jedzenie zbliża ludzi. Tworzymy mapę lokalnych gospodarstw. Sprawdzisz, gdzie kupić warzywa prosto od rolnika, owoce z sadu i miód z pasieki.",
};
