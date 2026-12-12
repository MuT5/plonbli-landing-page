import { brandHeadline, brandHeadlineLines, siteMetadata } from "@/config/siteMetadata";
import { launchCategory, type LaunchCategory } from "@/content/launchCategory";
import { applyPolishTypography } from "@/lib/polishTypography";
import type { LandingContent } from "@/types/landing";

const brand = siteMetadata.name;

const rawLandingContent = (category: LaunchCategory) => ({
  navigation: {
    ariaLabel: "Główna nawigacja",
    items: [
      { label: "O projekcie", target: "forLocals" },
      { label: "Jak to działa", target: "howItWorks" },
      { label: "Dla gospodarstw", target: "forLocalPlaces" },
      { label: "FAQ", target: "faq" },
      { label: "Materiały do druku", target: "materials" },
    ],
  },
  hero: {
    eyebrow: "Łączymy miasto i wieś",
    title: brandHeadline,
    titleLines: brandHeadlineLines,
    description: category.hero.lead,
    primaryCta: {
      id: "hero-how-it-works",
      label: "Zobacz, jak to działa",
      ariaLabel: "Zobacz, jak to działa",
      target: "howItWorks",
      variant: "primary",
    },
    projectNote: "100% projekt społeczny",
    imageAlt: category.hero.alt,
  },
  forLocals: {
    eyebrow: "O projekcie",
    benefits: [
      { id: "nearby", art: "rzodkiewka", title: "Blisko Ciebie", description: "Na bezpłatnej mapie znajdziesz pobliskie sady i pasieki." },
      { id: "contact", art: "jablka", title: "Bez pośredników", description: "Zapytasz sadowniczkę, kiedy zaczyna zbiory." },
      { id: "free", art: "miod", title: "Bez prowizji", description: "Cała kwota za zakupy trafi do gospodarza." },
    ],
  },
  howItWorks: {
    eyebrow: "Jak to działa",
    title: "Od mapy do spotkania",
    description: "W sobotę pieczesz szarlotkę. Skąd wziąć jabłka prosto z sadu?",
    steps: [
      {
        id: "find-nearby", number: 1, icon: "map-pin",
        title: "Znajdź gospodarstwo w okolicy",
        description: "Na mapie wybierz sad blisko domu albo po drodze z pracy.",
      },
      {
        id: "check-offer", number: 2, icon: "search",
        title: "Sprawdź ofertę",
        description: "Zobacz, które odmiany jabłek są teraz dostępne i ile kosztuje kilogram.",
      },
      {
        id: "contact-directly", number: 3, icon: "message-circle",
        title: "Umów odbiór",
        description: "Zapytaj sadowniczkę, które jabłka poleca do ciasta. Ustalcie, gdzie i kiedy się spotkacie.",
      },
    ],
  },
  why: {
    eyebrow: "Po co to robimy",
    title: "Jedziesz po jabłka.",
    emphasis: "Wracasz z przepisem.",
    paragraphs: category.why,
  },
  forLocalPlaces: {
    eyebrow: "Dla gospodarstw",
    title: "Masz gospodarstwo? Daj się poznać.",
    description: "Sąsiedzi mijają Twoje gospodarstwo w drodze do pracy. Pokaż im, po co warto się zatrzymać.",
    benefits: [
      { id: "profile", icon: "map-pin", title: "Twoje miejsce na mapie", description: "Założysz bezpłatny profil gospodarstwa, sadu lub pasieki." },
      { id: "offer", icon: "sprout", title: "Co dziś w skrzynce?", description: "Dodasz zdjęcie, podasz cenę i zaznaczysz, co jest dostępne." },
      { id: "direct", icon: "message-circle", title: "Bezpośredni kontakt", description: "Ustalisz z klientem, kiedy i gdzie odbierze zakupy." },
    ],
    imageAlt: "Pszczelarz pokazuje gościowi ramkę z ula w kwitnącym sadzie.",
    availability: "Zanim ruszy mapa, daj się znaleźć na targu.",
    cta: { id: "for-local-places-print", label: "Przygotuj materiały na targ", ariaLabel: "Przygotuj materiały na targ", target: "materials", variant: "primary" },
    faqCta: { id: "for-local-places-faq", label: "Pytania o dołączenie", ariaLabel: "Pytania o dołączenie", target: "faq", variant: "text" },
  },
  materials: {
    eyebrow: "Materiały do druku",
    title: "Jak Cię znaleźć po targu?",
    description: "Wpisz nazwę gospodarstwa i numer telefonu. Tabliczkę, cennik lub ulotki pobierzesz jako PDF do wydruku na papierze A4.",
    sign: "Zrób tabliczkę",
    flyer: "Przygotuj ulotki",
    privacy: "Bez opłat i bez konta. Twoje dane zostają na urządzeniu.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Warto wiedzieć",
    description: "O starcie mapy, zakupach i zgłaszaniu gospodarstw.",
    items: [
      {
        id: "availability", question: "Czy mapa jest już dostępna?",
        answer: "Jeszcze nie. Przygotowujemy mapę i pierwsze oferty. O starcie poinformujemy na tej stronie.",
      },
      {
        id: "who-can-join", question: "Kto może dodać gospodarstwo?",
        answer: category.whoCanJoin,
      },
      {
        id: "free-access", question: `Czy korzystanie z ${brand} będzie bezpłatne?`,
        answer: "Tak. Korzystanie z mapy, założenie profilu gospodarstwa i dodawanie ofert będą bezpłatne. Nie pobieramy prowizji od sprzedaży.",
      },
      {
        id: "direct-purchase", question: "Czy w aplikacji zrobię zakupy?",
        answer: "Nie. W aplikacji znajdziesz gospodarstwo, sprawdzisz ofertę i skontaktujesz się z gospodarzem. Zakup, odbiór i płatność ustalicie bezpośrednio między sobą.",
      },
      { id: "available-products", question: "Jakie produkty znajdę na mapie?", answer: category.availableOffer },
    ],
  },
  community: {
    title: "Przy stole jest",
    emphasis: "miejsce.",
    description: "A skąd są jabłka w Twojej szarlotce? Poleć nam ulubiony sad lub gospodarstwo z okolicy.",
    linkLabel: "Dołącz do rozmowy na Telegramie",
    imageAlt: "Cztery osoby śmieją się i rozmawiają przy wspólnym posiłku pod jabłonią.",
  },
  footer: {
    description: "Dobre jedzenie zbliża ludzi.",
    navigationLabel: "Na tej stronie",
    socialLabel: "Znajdź nas",
  },
} as const satisfies LandingContent);

const nonVisualContentKeys = new Set([
  "id",
  "ariaLabel",
  "imageAlt",
  "target",
  "variant",
  "icon",
  "art",
]);

export function createLandingContent(category: LaunchCategory): LandingContent {
  return applyPolishTypography(rawLandingContent(category), nonVisualContentKeys);
}

export const landingContent = createLandingContent(launchCategory);
