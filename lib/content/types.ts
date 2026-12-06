/*
 * Content types. Each one is shaped like the Sanity document or object it
 * will become, so that moving to the CMS means swapping the functions in
 * lib/content/index.ts for GROQ queries, with no change to the components.
 */

/** Sanity: `link` object */
export type Link = {
  label: string;
  /** Leave out for a heading that only groups its children ("Meet Our Directors"). */
  href?: string;
  children?: Link[];
};

/** Sanity: `navGroup` object. A small heading over a list of links. */
export type NavGroup = {
  heading?: string;
  headingHref?: string;
  links: Link[];
};

/** Sanity: `navLocations` object. Countries with their city pages. */
export type NavLocations = {
  heading: string;
  regions: { label: string; href?: string; cities: Link[] }[];
};

export type NavColumn =
  | { _type: "groups"; groups: NavGroup[] }
  | { _type: "locations"; locations: NavLocations };

/** Sanity: `navItem` object, inside the `navigation` singleton. */
export type NavItem = {
  label: string;
  /** "sm" hangs a short list under its button; "wide" spans the header. */
  panel: "sm" | "wide";
  columns: NavColumn[];
  /** A highlighted card at the end of a wide panel. */
  feature?: { number: string; text: string; cta: string; href: string };
};

/** Sanity: `siteSettings` singleton */
export type SiteSettings = {
  name: string;
  phone: { display: string; tel: string };
  primaryCta: Link & { href: string };
  googleRating: { score: string; label: string; href: string };
};

/** Sanity: `clientResult` document. One doctor or clinic and the result we got them. */
export type ClientResult = {
  _id: string;
  doctor: string;
  clinic: string;
  city: string;
  country: string;
  /** Where the pin goes. The map works out its position from these. */
  location: { lat: number; lng: number };
  headshot: string;
  /** A headline number with a line under it, or a short quote when no result is published. */
  highlight: { _type: "stat"; value: string; label: string } | { _type: "quote"; text: string };
  /** Content that still needs confirming before launch. */
  placeholder?: boolean;
};

/** A city with a client but no card on the map. Sanity: `mapPin` object. */
export type MapPin = { city: string; location: { lat: number; lng: number } };

/** Where a card sits on the world map, as a percentage of the map (can run past 0 to 100). */
export type MapCard = {
  client: ClientResult;
  x: number;
  y: number;
  /** Headshot on the right of the card, nearest a city to its right. */
  avatarRight?: boolean;
  /** Small idle drift: tilt in degrees, loop length and offset in seconds. */
  rot: number;
  dur: number;
  delay: number;
};

/** Sanity: `homePage` singleton, hero fields. */
export type HomeHero = {
  heading: string;
  subheading: string;
  /** A short line that leads into the buttons. */
  ctaLead: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  cards: MapCard[];
  extraPins: MapPin[];
  showreel: { preview: string; film: string; poster: string; title: string; caption: string };
};
