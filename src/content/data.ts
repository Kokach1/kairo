import {
  Destination,
  FaqItem,
  Offer,
  ServiceLine,
  StatItem,
  Trip,
} from "./types";

/**
 * Approved client copy from Question 3 of the requirement sheet.
 * Kept verbatim including em-dashes and spelling.
 */
export const ABOUT_PARAGRAPH =
  "With two years of trusted service in cabs and travels, we specialise in getting you where you need to be—safely and right on schedule.\n\nFrom reliable door-to-door pick and drop—especially punctual airport transfers—to customised package tours and peaceful pilgrimage trips, we handle every detail of your journey. Backed by a clean, versatile fleet of cabs and experienced drivers, we ensure straightforward pricing and a comfortable ride every single time.";

export const ABOUT_PARAGRAPHS = ABOUT_PARAGRAPH.split("\n\n");

export const HOME_COPY = {
  hero: {
    eyebrow: "Trivandrum, Kerala",
    headline: "Cabs and tours from Trivandrum",
    lead: "Door-to-door cabs, punctual airport transfers, pilgrimage trips and package tours across Kerala and Tamil Nadu.",
  },
  statement: {
    eyebrow: "How we work",
    lineOne: "Clear pricing.",
    lineTwo: "On-schedule rides.",
    body: "With two years of trusted service in cabs and travels, we handle every detail of your journey—backed by a clean fleet of cabs, experienced drivers and straightforward pricing quoted before you commit.",
    ctaLabel: "About Kairo Tours",
    ctaHref: "/about",
  },
  destinationsHeading: {
    eyebrow: "Destinations",
    title: "Two states we travel across",
    viewAllLabel: "View all destinations",
  },
  servicesHeading: {
    eyebrow: "What we do",
    title: "Six ways to travel with us",
    viewAllLabel: "All services",
  },
  editorialSplit: {
    eyebrow: "About Kairo Tours",
    title: "Two years of steady service from Trivandrum",
    body: "From reliable door-to-door pick and drop—especially punctual airport transfers—to customized package tours and peaceful pilgrimage trips, we ensure straightforward pricing and a comfortable ride every single time.",
    linkLabel: "Read our story",
    linkHref: "/about",
    image: {
      basePath: "/images/about/kairo-hill-road-4x5",
      alt: "A tree-lined road curving through green hills in daylight",
      width: 1200,
      height: 1500,
      ratio: "4:5" as const,
      objectPosition: "center center",
    },
  },
  closing: {
    eyebrow: "Start your enquiry",
    title: "Tell us where you are heading",
    body: "Send your travel dates, destination and group size. No account needed, and no online payment.",
  },
};

export const HOME_MONTAGE_MEDIA = {
  primary: HOME_COPY.editorialSplit.image,
  secondary: {
    basePath: "/images/gallery/gallery-kodaikanal-lake-4x5",
    alt: "Kodaikanal lake framed by green hills and morning clouds in Tamil Nadu",
    width: 1200,
    height: 1500,
    ratio: "4:5" as const,
  },
  tertiary: {
    basePath: "/images/gallery/gallery-nilgiris-mist-3x2",
    alt: "Misty green Nilgiri hill slopes covered in clouds",
    width: 1440,
    height: 960,
    ratio: "3:2" as const,
  },
};

export const HERO_FLOATING_MEDIA = [
  {
    id: "panel-munnar",
    slotClass: "k-hero__panel--a",
    parallaxSpeed: 28,
    staggerIndex: 0,
    image: {
      basePath: "/images/about/kairo-hill-road-4x5",
      alt: "Curving road through green tea hills in Munnar, Kerala",
      width: 1200,
      height: 1500,
      ratio: "4:5" as const,
    },
  },
  {
    id: "panel-madurai",
    slotClass: "k-hero__panel--b",
    parallaxSpeed: -22,
    staggerIndex: 1,
    image: {
      basePath: "/images/destinations/dest-tamil-nadu-temple-4x5",
      alt: "Carved temple gopuram in Madurai, Tamil Nadu",
      width: 1200,
      height: 1500,
      ratio: "4:5" as const,
    },
  },
  {
    id: "panel-ooty",
    slotClass: "k-hero__panel--c",
    parallaxSpeed: 18,
    staggerIndex: 2,
    image: {
      basePath: "/images/gallery/gallery-ooty-lake-4x5",
      alt: "Quiet lake surrounded by tall trees in Ooty",
      width: 1200,
      height: 1500,
      ratio: "4:5" as const,
    },
  },
  {
    id: "panel-cab",
    slotClass: "k-hero__panel--d",
    parallaxSpeed: -14,
    staggerIndex: 3,
    image: {
      basePath: "/images/services/service-cab-services-3x2",
      alt: "View through a cab windscreen along a quiet tree-lined highway",
      width: 1440,
      height: 960,
      ratio: "3:2" as const,
    },
  },
];

export const SOUTH_INDIA_GALLERY = [
  {
    id: "slide-backwaters",
    region: "Kerala",
    title: "Backwaters & waterways",
    caption: "Relaxed coastal and canal transfers with door-to-door pickup.",
    image: {
      basePath: "/images/destinations/dest-kerala-backwaters-16x9",
      alt: "Traditional houseboat cruising across open backwaters in Kerala",
      width: 1440,
      height: 810,
      ratio: "16:9" as const,
    },
  },
  {
    id: "slide-munnar",
    region: "Kerala",
    title: "Hill country & tea slopes",
    caption: "Unhurried mountain drives with experienced hill-route drivers.",
    image: {
      basePath: "/images/services/service-tour-packages-3x2",
      alt: "Misty mountain road winding through green tea plantations in Munnar",
      width: 1440,
      height: 960,
      ratio: "3:2" as const,
    },
  },
  {
    id: "slide-trichy",
    region: "Tamil Nadu",
    title: "Pilgrimage corridors",
    caption: "Peaceful temple trips timed for morning darshan and family comfort.",
    image: {
      basePath: "/images/gallery/gallery-trichy-corridor-3x2",
      alt: "Carved granite stone temple corridor in Tiruchirappalli, Tamil Nadu",
      width: 1440,
      height: 960,
      ratio: "3:2" as const,
    },
  },
  {
    id: "slide-kanyakumari",
    region: "Tamil Nadu",
    title: "Southern coast drives",
    caption: "Easy day and multi-day road journeys departing from Trivandrum.",
    image: {
      basePath: "/images/gallery/gallery-kanyakumari-coast-4x5",
      alt: "Ocean waves breaking over dark coastal rocks at Kanyakumari",
      width: 1200,
      height: 1500,
      ratio: "4:5" as const,
    },
  },
  {
    id: "slide-kodaikanal",
    region: "Tamil Nadu",
    title: "Lakes & hill towns",
    caption: "Customised stays and return transfers tailored to your group.",
    image: {
      basePath: "/images/gallery/gallery-kodaikanal-hills-3x2",
      alt: "Terraced hillside village and green mountain valley in Kodaikanal",
      width: 1440,
      height: 960,
      ratio: "3:2" as const,
    },
  },
  {
    id: "slide-mahabalipuram",
    region: "Tamil Nadu",
    title: "Heritage stops",
    caption: "Flexible routes covering coastal shrines and historic towns.",
    image: {
      basePath: "/images/destinations/dest-tamil-nadu-temple-16x9",
      alt: "Ancient stone Shore Temple beside green lawns in Mahabalipuram",
      width: 1440,
      height: 810,
      ratio: "16:9" as const,
    },
  },
  {
    id: "slide-forest-road",
    region: "Kerala & Tamil Nadu",
    title: "Clean cabs on schedule",
    caption: "Quoted clearly upfront so nothing unexpected is added later.",
    image: {
      basePath: "/images/services/service-personalised-holidays-3x2",
      alt: "Silver car travelling along a quiet road surrounded by tall green forest trees",
      width: 1440,
      height: 960,
      ratio: "3:2" as const,
    },
  },
];

export const STATS: StatItem[] = [
  {
    value: 2,
    suffix: "",
    label: "Years in service",
    note: "Operating cabs and tours from Trivandrum.",
  },
  {
    value: 6,
    suffix: "",
    label: "Travel services",
    note: "From airport pick and drop to personalised holidays.",
  },
  {
    value: 2,
    suffix: "",
    label: "States covered",
    note: "Road journeys across Kerala and Tamil Nadu.",
  },
];

/**
 * Strictly ordered per Question 7: Kerala first, Tamil Nadu second.
 */
export const DESTINATIONS: Destination[] = [
  {
    slug: "kerala",
    name: "Kerala",
    order: 1,
    shortLine:
      "Door-to-door cab journeys, airport transfers, family holidays and tour packages across Kerala.",
    heroImage: {
      basePath: "/images/destinations/dest-kerala-backwaters-16x9",
      alt: "Palm trees along calm Kerala backwaters under daylight sky",
      width: 2400,
      height: 1350,
      ratio: "16:9",
      objectPosition: "center 40%",
    },
    cardImage: {
      basePath: "/images/destinations/dest-kerala-backwaters-4x5",
      alt: "Calm green canal framed by coconut palms in Kerala",
      width: 1200,
      height: 1500,
      ratio: "4:5",
      objectPosition: "center center",
    },
    intro:
      "We run cab services, airport pick and drop, pilgrimage trips, group tours and personalised holidays across Kerala from our base in Trivandrum.",
    seoTitle: "Kerala Tours & Cab Services | Kairo Tours",
    seoDescription:
      "Enquire for Kerala tour packages, cab services, pilgrimage trips and airport transfers from Trivandrum with Kairo Tours. Price on request.",
  },
  {
    slug: "tamil-nadu",
    name: "Tamil Nadu",
    order: 2,
    shortLine:
      "Pilgrimage trips, hill drives, group tours and custom packages across Tamil Nadu.",
    heroImage: {
      basePath: "/images/destinations/dest-tamil-nadu-temple-16x9",
      alt: "South Indian stone temple tower rising above palm trees in sunlight",
      width: 2400,
      height: 1350,
      ratio: "16:9",
      objectPosition: "center 40%",
    },
    cardImage: {
      basePath: "/images/destinations/dest-tamil-nadu-temple-4x5",
      alt: "Traditional carved stone temple gopuram in Tamil Nadu under clear daylight",
      width: 1200,
      height: 1500,
      ratio: "4:5",
      objectPosition: "center center",
    },
    intro:
      "From peaceful pilgrimage trips to family holidays and group tours, we plan road travel across Tamil Nadu with experienced drivers and straightforward quotes.",
    seoTitle: "Tamil Nadu Tours & Pilgrimage Trips | Kairo Tours",
    seoDescription:
      "Enquire for Tamil Nadu pilgrimage trips, group tours and personalised cab packages from Trivandrum with Kairo Tours. Price on request.",
  },
];

/**
 * Strictly ordered per Question 6:
 * Airport pick and drop, Full tour packages, Cab services, Pilgrimage trips, Group tours, Personalised holidays.
 */
export const SERVICES: ServiceLine[] = [
  {
    slug: "airport-pick-and-drop",
    name: "Airport pick and drop",
    order: 1,
    icon: "plane",
    oneLine:
      "Punctual door-to-door airport transfers with experienced drivers and clean cabs.",
    body: [
      "We provide reliable door-to-door pick and drop for arrivals and departures, keeping your schedule front and centre.",
      "Every quote is confirmed directly after your enquiry with straightforward pricing and no surprises later.",
    ],
    whoItIsFor:
      "Travellers and families needing timely pickup or drop-off without last-minute uncertainty.",
    image: {
      basePath: "/images/services/service-airport-transfer-3x2",
      alt: "Traveller walking with luggage outside an airport terminal in daylight",
      width: 1200,
      height: 800,
      ratio: "3:2",
    },
    seoTitle: "Airport Pick and Drop from Trivandrum | Kairo Tours",
    seoDescription:
      "Punctual door-to-door airport pick and drop with clean cabs and experienced drivers. Request a quote from Kairo Tours.",
  },
  {
    slug: "tour-packages",
    name: "Full tour packages",
    order: 2,
    icon: "compass",
    oneLine:
      "Customized tour packages across Kerala and Tamil Nadu planned around your dates.",
    body: [
      "From short breaks to multi-day holidays across Kerala and Tamil Nadu, we handle every detail of your journey.",
      "Share your preferred dates and group size, and Ashkar will call back within 3 hours during working hours with a clear quote.",
    ],
    whoItIsFor:
      "Families and travellers wanting a complete itinerary and cab arrangement in one straightforward quote.",
    image: {
      basePath: "/images/services/service-tour-packages-3x2",
      alt: "Green tea plantations covering hillside slopes in Kerala",
      width: 1200,
      height: 800,
      ratio: "3:2",
    },
    seoTitle: "Tour Packages from Trivandrum | Kairo Tours",
    seoDescription:
      "Full tour packages across Kerala and Tamil Nadu from Trivandrum. Clean cabs, experienced drivers, price on request.",
  },
  {
    slug: "cab-services",
    name: "Cab services",
    order: 3,
    icon: "car",
    oneLine:
      "Clean, versatile cabs with experienced drivers for local and outstation road travel.",
    body: [
      "With two years of service in cabs and travels, our clean fleet and experienced drivers get you where you need to be—safely and right on schedule.",
      "Tell us your pickup point, destination and dates for direct, straightforward pricing.",
    ],
    whoItIsFor:
      "Anyone in and around Trivandrum looking for reliable cab travel across Kerala or Tamil Nadu.",
    image: {
      basePath: "/images/services/service-cab-services-3x2",
      alt: "Clean car travelling along a quiet palm-lined South Indian road",
      width: 1200,
      height: 800,
      ratio: "3:2",
    },
    seoTitle: "Cab Services in Trivandrum | Kairo Tours",
    seoDescription:
      "Clean cabs and experienced drivers for local and outstation travel in Kerala and Tamil Nadu. Enquire with Kairo Tours.",
  },
  {
    slug: "pilgrimage-trips",
    name: "Pilgrimage trips",
    order: 4,
    icon: "landmark",
    oneLine:
      "Peaceful, unhurried temple and pilgrimage travel across Kerala and Tamil Nadu.",
    body: [
      "We arrange calm, punctual pilgrimage trips across Kerala and Tamil Nadu so families and elders can travel comfortably.",
      "Every detail of the route and schedule is agreed beforehand with clear pricing.",
    ],
    whoItIsFor:
      "Families, senior travellers and devotees planning peaceful temple journeys.",
    image: {
      basePath: "/images/services/service-pilgrimage-trips-3x2",
      alt: "Quiet stone temple courtyard in South India during morning daylight",
      width: 1200,
      height: 800,
      ratio: "3:2",
    },
    seoTitle: "Pilgrimage Trips across Kerala & Tamil Nadu | Kairo Tours",
    seoDescription:
      "Peaceful pilgrimage trips from Trivandrum across Kerala and Tamil Nadu with experienced drivers. Price on request.",
  },
  {
    slug: "group-tours",
    name: "Group tours",
    order: 5,
    icon: "users",
    oneLine:
      "Coordinated road travel for families, friends and larger travel groups.",
    body: [
      "Travel together without splitting up logistics. We coordinate routes, timings and vehicles from our versatile fleet to fit your group.",
      "Let us know the number of adults and children when you enquire so we can quote accurately.",
    ],
    whoItIsFor:
      "Extended families, college friends and community groups travelling together.",
    image: {
      basePath: "/images/services/service-group-tours-3x2",
      alt: "Small group of travellers walking together at a misty green hill viewpoint",
      width: 1200,
      height: 800,
      ratio: "3:2",
    },
    seoTitle: "Group Tours from Trivandrum | Kairo Tours",
    seoDescription:
      "Group tours across Kerala and Tamil Nadu with straightforward pricing and punctual service from Kairo Tours.",
  },
  {
    slug: "personalised-holidays",
    name: "Personalised holidays",
    order: 6,
    icon: "route",
    oneLine:
      "Customised itineraries shaped around your pace, dates and places you want to visit.",
    body: [
      "Prefer a slower schedule or specific stops along the way? Share what matters to your group and we will tailor the route around your dates.",
      "Dates and pricing are confirmed directly after your enquiry, with payment settled directly with Kairo Expedition.",
    ],
    whoItIsFor:
      "Travellers who want a custom route across Kerala or Tamil Nadu rather than a fixed schedule.",
    image: {
      basePath: "/images/services/service-personalised-holidays-3x2",
      alt: "Silver car travelling along a quiet road surrounded by tall green forest trees",
      width: 1200,
      height: 800,
      ratio: "3:2",
    },
    seoTitle: "Personalised Holidays in Kerala & Tamil Nadu | Kairo Tours",
    seoDescription:
      "Customised holidays in Kerala and Tamil Nadu planned around your dates and budget. Enquire with Kairo Tours.",
  },
];

/**
 * Question 26: No package details supplied yet. Schema is ready; ships empty.
 */
export const TRIPS: Trip[] = [];

/**
 * Question 10: Offers collection ships empty until Ashkar supplies an active offer.
 */
export const OFFERS: Offer[] = [];

/**
 * Question 17 / O21: Budget bands not supplied yet; hidden until Ashkar confirms them.
 */
export const BUDGET_BANDS: string[] = [];

/**
 * General FAQs: Only factual answers directly backed by the requirement sheet.
 */
export const FAQS: FaqItem[] = [];

export const ENQUIRY_REASSURANCE = [
  "No obligation quote",
  "Reply within 3 hours during working hours",
  "No payment online",
];

export const DESTINATION_OPTIONS = ["Kerala", "Tamil Nadu", "Not sure yet"] as const;

export const TRAVEL_PERIOD_OPTIONS = [
  "Exact dates",
  "Flexible by a week",
  "Flexible by a month",
  "Not sure yet",
] as const;

export const COUNTRY_CODES = [
  { code: "+91", label: "IN +91" },
  { code: "+971", label: "AE +971" },
  { code: "+966", label: "SA +966" },
  { code: "+974", label: "QA +974" },
  { code: "+968", label: "OM +968" },
  { code: "+44", label: "UK +44" },
  { code: "+1", label: "US +1" },
  { code: "+65", label: "SG +65" },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.slug === slug);
}

export function getServiceBySlug(slug: string): ServiceLine | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getTripBySlug(slug: string): Trip | undefined {
  return TRIPS.find((t) => t.slug === slug);
}
