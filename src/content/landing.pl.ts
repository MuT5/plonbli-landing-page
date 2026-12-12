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
      { id: "nearby", art: "rzodkiewka", title: "Blisko Ciebie", description: "Odkryjesz gospodarstwa w okolicy domu lub po drodze z pracy." },
      { id: "contact", art: "jablka", title: "Bez pośredników", description: "O smak jabłek zapytasz osobę, która je uprawia." },
      { id: "free", art: "miod", title: "Bez prowizji", description: "Mapa będzie bezpłatna. Cała zapłata trafi do gospodarza." },
    ],
  },
  howItWorks: {
    eyebrow: "Jak to działa",
    title: "Od mapy do spotkania",
    description: "Załóżmy, że szukasz jabłek na szarlotkę. Od czego zaczniesz?",
    steps: [
      {
        id: "find-nearby", number: 1, icon: "map-pin",
        title: "Znajdź gospodarstwo w okolicy",
        description: "Na mapie zobaczysz, które sady są blisko Ciebie. Wybierz ten, do którego masz po drodze.",
      },
      {
        id: "check-offer", number: 2, icon: "search",
        title: "Sprawdź ofertę",
        description: "Zobaczysz, jakie odmiany jabłek są teraz dostępne i ile kosztuje kilogram.",
      },
      {
        id: "contact-directly", number: 3, icon: "message-circle",
        title: "Umów odbiór",
        description: "Zapytaj, które jabłka sprawdzą się w cieście. Ustal bezpośrednio z sadowniczką, kiedy i gdzie się spotkacie.",
      },
    ],
  },
  why: {
    eyebrow: "Po co to robimy",
    title: "Jedziesz po jabłka. Wracasz z przepisem.",
    paragraphs: category.why,
  },
  forLocalPlaces: {
    eyebrow: "Dla gospodarstw",
    title: "Masz gospodarstwo? Daj się poznać.",
    description: "Pokaż sąsiadom, co u Ciebie rośnie, kiedy można przyjechać i jak się z Tobą skontaktować.",
    benefits: [
      { id: "profile", icon: "map-pin", title: "Twoje miejsce na mapie", description: "Założysz bezpłatny profil gospodarstwa, sadu lub pasieki." },
      { id: "offer", icon: "sprout", title: "Twoja oferta", description: "Dodasz zdjęcie, cenę i informację o tym, co jest dostępne w tym tygodniu." },
      { id: "direct", icon: "message-circle", title: "Bezpośredni kontakt", description: "Odpowiesz na pytania i umówisz się na odbiór. Bez prowizji." },
    ],
    imageAlt: "Pszczelarz pokazuje gościowi ramkę z ula w kwitnącym sadzie.",
    availability: "Mapę jeszcze tworzymy. Już dziś możesz przygotować tabliczkę lub ulotki na swoje stoisko.",
    cta: { id: "for-local-places-print", label: "Przygotuj materiały na targ", ariaLabel: "Przygotuj materiały na targ", target: "materials", variant: "primary" },
    faqCta: { id: "for-local-places-faq", label: "Pytania o dołączenie", ariaLabel: "Pytania o dołączenie", target: "faq", variant: "text" },
  },
  materials: {
    eyebrow: "Materiały do druku",
    title: "Co dziś na stoisku?",
    description: "Przygotuj tabliczkę z nazwą gospodarstwa, cennik lub ulotki z kontaktem do Ciebie. Pobierz PDF i wydrukuj na zwykłej kartce A4.",
    sign: "Zrób tabliczkę",
    flyer: "Przygotuj ulotki",
    privacy: "Bezpłatnie, bez konta. Wpisane dane zostają na Twoim urządzeniu.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Warto wiedzieć",
    description: "Najczęstsze pytania o mapę, zakupy i dodawanie gospodarstw.",
    items: [
      {
        id: "availability", question: "Czy mapa jest już dostępna?",
        answer: "Jeszcze nie. Przygotowujemy mapę i pierwsze oferty. O starcie poinformujemy na tej stronie. Już teraz możesz przygotować materiały do wydruku na targ.",
      },
      {
        id: "who-can-join", question: "Kto i jak może zgłosić gospodarstwo?",
        answer: category.whoCanJoin,
      },
      {
        id: "free-access", question: `Czy korzystanie z ${brand} będzie bezpłatne?`,
        answer: "Tak. Korzystanie z mapy, założenie profilu gospodarstwa i dodawanie ofert będą bezpłatne. Nie pobieramy prowizji od sprzedaży.",
      },
      {
        id: "direct-purchase", question: "Czy zakupy zrobię przez aplikację?",
        answer: "W aplikacji znajdziesz gospodarstwo, sprawdzisz ofertę i skontaktujesz się z osobą, która je prowadzi. Zakup, odbiór i płatność ustalicie bezpośrednio między sobą.",
      },
      { id: "available-products", question: "Jakie produkty znajdę na mapie?", answer: category.availableOffer },
    ],
  },
  community: {
    title: "Przy stole jest",
    emphasis: "miejsce.",
    description: "Znasz sad, pasiekę albo gospodarstwo, do którego lubisz wracać? Opowiedz nam o tym miejscu.",
    linkLabel: "Dołącz do rozmowy na Telegramie",
    imageAlt: "Cztery osoby śmieją się i rozmawiają przy wspólnym posiłku pod jabłonią.",
  },
  footer: {
    description: "Dobre jedzenie zbliża ludzi. Łączymy miasto i wieś.",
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
