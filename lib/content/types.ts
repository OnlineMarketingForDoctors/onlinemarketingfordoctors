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
  cards: MapCard[];
  extraPins: MapPin[];
  showreel: { preview: string; film: string; poster: string; title: string; caption: string };
};

/* --------------------------------------------------------------------------
 * Homepage sections. Each is an object on the `homePage` singleton.
 * Body copy is a list of paragraphs; a paragraph may hold [label](href)
 * links and **bold** runs, which components/RichText.tsx renders (with
 * Sanity these become Portable Text blocks).
 * ------------------------------------------------------------------------ */

/** Sanity: `image` with alt text. Paths are under /public. */
export type Img = { src: string; alt: string; width: number; height: number };

export type Cta = { label: string; href: string };

export type LogoItem = { name: string; src: string; width: number; height: number };

export type HomeFeatured = { heading: string; logos: LogoItem[] };

export type HomeGlobal = {
  heading: string;
  subheading: string;
  points: string[];
  stat: { value: string; label: string };
  image: Img;
  clientsLabel: string;
  clientLogos: LogoItem[];
};

export type HomeLetter = {
  heading: string;
  salutation: string;
  /** Before the photo stack's midpoint */
  intro: string[];
  pullQuote: string;
  body: string[];
  /** "More security. More money. …" */
  wants: string[];
  outro: string[];
  photos: Img[];
  mood: Img;
  next: { heading: string; body: string[] };
};

export type HomePath = { title: string; titleBreak: string; body: string; cta: Cta; image: Img; tag: string };

export type HomePaths = { heading: string; intro: string[]; paths: HomePath[] };

export type HomeFramework = {
  heading: string;
  body: string;
  /** Words set beside the big outlined 7. */
  numeralLabel: string;
  ask: string;
  cta: Cta;
  image: Img;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  link?: Cta;
  photo?: Img;
};

export type HomeTestimonial = { heading: string; testimonial: Testimonial; image: Img };

export type Faq = { q: string; a: string[]; list?: string[]; after?: string[] };

export type HomeFaq = { kicker: string; heading: string; headingBreak: string; items: Faq[]; image: Img; aside: { text: string; cta: Cta } };

export type Resource = { title: string; cta: Cta; image: Img; kind: string };

export type HomeResources = { kicker: string; heading: string; intro: string; items: Resource[] };

export type HomeFounders = {
  kicker: string;
  hello: string;
  heading: string;
  body: string;
  cta: Cta;
  image: Img;
  portrait: Img;
  signatures: Img[];
  stat: { value: string; label: string };
};

export type HomePodcast = { kicker: string; heading: string; body: string; cta: Cta; guests: Img[]; phone: Img; studio: Img };

export type HomeStart = { heading: string; subheading: string; body: string; cta: Cta; images: Img[] };

export type Office = { city: string; country: string; lines: string[]; phone?: { display: string; tel: string }; image: Img; href?: string };

export type HomeLocations = { heading: string; body: string; email: string; offices: Office[] };

export type InstaPost = { href: string; kind: "post" | "reel"; clinic: string; logo?: LogoItem; image: Img; caption: string[] };

export type HomeInstagram = { kicker: string; heading: string; profile: Cta; posts: InstaPost[] };

export type HomeWhy = {
  kicker: string;
  heading: string;
  body: string[];
  more: { label: string; heading: string; body: string[]; cta: Cta };
  image: Img;
  fact: { value: string; label: string };
};

export type HomeQuiz = { heading: string; body: string[]; cta: Cta; image: Img };

export type HomeStrategy = {
  /** "{month}" is replaced with the current month in the visitor's browser. */
  scarcity: string;
  heading: string;
  body: string;
  cta: Cta;
  testimonial: Testimonial;
  expectHeading: string;
  expect: { label: string; icon: "audit" | "blueprint" | "competitors" | "pricing" }[];
  image: Img;
};

export type HomePage = {
  featured: HomeFeatured;
  global: HomeGlobal;
  letter: HomeLetter;
  paths: HomePaths;
  framework: HomeFramework;
  testimonial: HomeTestimonial;
  faq: HomeFaq;
  resources: HomeResources;
  founders: HomeFounders;
  podcast: HomePodcast;
  start: HomeStart;
  locations: HomeLocations;
  instagram: HomeInstagram;
  why: HomeWhy;
  quiz: HomeQuiz;
  strategy: HomeStrategy;
};

/** Sanity: `footer` singleton */
export type Footer = {
  blurb: string;
  columns: { heading: string; links: Cta[] }[];
  social: Cta[];
  legal: Cta[];
  email: string;
};
