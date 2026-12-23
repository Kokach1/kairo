export type DestinationSlug =
  | "kerala"
  | "tamil-nadu"
  | "karnataka"
  | "andhra-pradesh"
  | "telangana"
  | "puducherry";

export type SouthIndiaState =
  | "Kerala"
  | "Tamil Nadu"
  | "Karnataka"
  | "Andhra Pradesh"
  | "Telangana"
  | "Puducherry";

export type PlaceCategory = "pilgrim" | "scenic" | "heritage" | "coast";

export interface DestinationPlace {
  slug: string;
  name: string;
  state: SouthIndiaState;
  category: PlaceCategory;
  isPilgrim: boolean;
  description: string;
  image: ImageAsset;
  creditId: string;
}

export interface FleetPhoto {
  id: string;
  filename: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type ServiceSlug =
  | "airport-pick-and-drop"
  | "tour-packages"
  | "cab-services"
  | "pilgrimage-trips"
  | "group-tours"
  | "personalised-holidays";

export type ServiceIconName =
  | "plane"
  | "compass"
  | "car"
  | "landmark"
  | "users"
  | "route";

export interface ImageAsset {
  basePath: string;
  alt: string;
  width: number;
  height: number;
  ratio: "16:9" | "4:5" | "3:2" | "9:16";
  objectPosition?: string;
}

export interface Destination {
  slug: DestinationSlug;
  name: string;
  order: number;
  shortLine: string;
  heroImage: ImageAsset;
  cardImage: ImageAsset;
  intro?: string;
  places?: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface ServiceLine {
  slug: ServiceSlug;
  name: string;
  order: number;
  icon: ServiceIconName;
  oneLine: string;
  body: string[];
  whoItIsFor: string;
  image: ImageAsset;
  seoTitle: string;
  seoDescription: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  highlights?: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Trip {
  slug: string;
  title: string;
  destination: DestinationSlug;
  destinationName: string;
  serviceTypes: ServiceSlug[];
  duration: string;
  durationDays: number;
  groupSize: string;
  departureMonths: string;
  difficulty?: string;
  priceDisplay: "On request";
  badge?: string;
  featuredOrder?: number;
  createdAt?: string;
  heroImage: ImageAsset;
  cardImage: ImageAsset;
  cardLandscapeImage?: ImageAsset;
  gallery?: ImageAsset[];
  standfirst?: string;
  overview?: string[];
  itinerary?: ItineraryDay[];
  included?: string[];
  notIncluded?: string[];
  faqs?: FaqItem[];
  seoTitle: string;
  seoDescription: string;
}

export interface Offer {
  slug: string;
  title: string;
  summary: string;
  validFrom: string;
  validTo: string;
  image?: ImageAsset;
  linkTarget: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  note: string;
}

export interface CreditRecord {
  id: string;
  fileName: string;
  photographer: string;
  sourceName: "Unsplash" | "Pexels" | "Pixabay" | "Wikimedia Commons" | "Client supplied";
  sourcePageUrl: string;
  licenceName: string;
  licenceUrl: string;
  dateChecked: string;
  slotUsedIn: string;
}
