import { FleetPhoto } from "./types";

export interface FleetFeaturedPhoto {
  id: string;
  segment: string;
  fullPhotoIndex: number;
  desktopWebp: string;
  desktopJpg: string;
  mobileWebp: string;
  mobileJpg: string;
  alt: string;
}

const FLEET_RAW: Array<{
  filename: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: string;
}> = [
  {
    filename: "WhatsApp Image 2026-12-20 at 12.33.00.jpeg",
    alt: "White Ertiga MPV with roof carrier parked beside green palms and a sunlit rocky hill",
    width: 720,
    height: 1280,
    objectPosition: "50% 62%",
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 12.33.03.jpeg",
    alt: "Black MPV and white sedan parked along a misty hill road overlooking tea-covered ridges",
    width: 1280,
    height: 591,
    objectPosition: "50% 55%",
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 12.33.04.jpeg",
    alt: "White sedan parked along a shaded road beside tall trees and lush green foliage",
    width: 739,
    height: 1600,
    objectPosition: "50% 68%",
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 12.33.05.jpeg",
    alt: "White and black Ertiga MPVs parked side by side beneath coconut palms and blue sky",
    width: 900,
    height: 1600,
    objectPosition: "50% 86%",
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 12.33.07.jpeg",
    alt: "Two travellers standing beside a white Ertiga MPV with roof carrier on a tree-lined road",
    width: 2304,
    height: 4096,
    objectPosition: "50% 62%",
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 12.35.46 (1).jpeg",
    alt: "White sedan parked outside a heritage palace-style building beneath a partly cloudy sky",
    width: 1200,
    height: 1600,
    objectPosition: "50% 72%",
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 12.35.46.jpeg",
    alt: "White sedan side profile parked beside a blue ocean shore under clear daylight",
    width: 1200,
    height: 1600,
    objectPosition: "50% 62%",
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 12.35.47.jpeg",
    alt: "White Ertiga MPV parked in front of a white colonnaded heritage building",
    width: 1200,
    height: 1600,
    objectPosition: "50% 62%",
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 13.02.10 (1).jpeg",
    alt: "White Traveller van parked beneath overhanging green trees on a curving hill road",
    width: 720,
    height: 1280,
    objectPosition: "50% 62%",
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 13.02.10.jpeg",
    alt: "Front view of a white Traveller van driving along a sunlit tree-lined road",
    width: 1200,
    height: 1600,
    objectPosition: "50% 68%",
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 13.02.11 (1).jpeg",
    alt: "Rear side view of a white Traveller van parked by a concrete seafront bench and stone breakwater",
    width: 1280,
    height: 1600,
    objectPosition: "50% 62%",
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 13.02.11 (2).jpeg",
    alt: "White Traveller van parked beside coconut palms along a quiet sunlit road",
    width: 960,
    height: 1280,
    objectPosition: "50% 68%",
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 13.02.11 (3).jpeg",
    alt: "Rear view of a white Traveller van with spare wheel and ladder parked along a tree-lined road",
    width: 1280,
    height: 1600,
    objectPosition: "50% 60%",
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 13.02.11.jpeg",
    alt: "White Traveller van parked on sandy ground near covered shelters and a small building",
    width: 1024,
    height: 1280,
    objectPosition: "50% 62%",
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 13.02.12.jpeg",
    alt: "White Traveller van on a concrete bridge with green forested hills behind",
    width: 900,
    height: 1600,
    objectPosition: "50% 56%",
  },
];

export interface FleetPhotoWithCrop extends FleetPhoto {
  objectPosition: string;
}

/**
 * All client-supplied fleet photographs from public/images/fleet in strict filename order.
 * No stock photography is substituted anywhere in this collection.
 */
export const FLEET_PHOTOS: FleetPhotoWithCrop[] = FLEET_RAW.map((item, idx) => ({
  id: `fleet-${String(idx + 1).padStart(2, "0")}`,
  filename: item.filename,
  src: `/images/fleet/${encodeURIComponent(item.filename)}`,
  alt: item.alt,
  width: item.width,
  height: item.height,
  objectPosition: item.objectPosition || "50% 55%",
}));

/**
 * Best representative shot from each vehicle segment (Sedan, MPV, Traveller Van)
 * with device-matched crops (4:3 desktop, 4:5 mobile) keeping the full vehicle visible.
 */
export const FLEET_FEATURED: FleetFeaturedPhoto[] = [
  {
    id: "featured-sedan",
    segment: "Sedan",
    fullPhotoIndex: 6,
    desktopWebp: "/images/fleet-cards/sedan-desktop.webp",
    desktopJpg: "/images/fleet-cards/sedan-desktop.jpg",
    mobileWebp: "/images/fleet-cards/sedan-mobile.webp",
    mobileJpg: "/images/fleet-cards/sedan-mobile.jpg",
    alt: FLEET_RAW[6].alt,
  },
  {
    id: "featured-mpv",
    segment: "MPV",
    fullPhotoIndex: 0,
    desktopWebp: "/images/fleet-cards/mpv-desktop.webp",
    desktopJpg: "/images/fleet-cards/mpv-desktop.jpg",
    mobileWebp: "/images/fleet-cards/mpv-mobile.webp",
    mobileJpg: "/images/fleet-cards/mpv-mobile.jpg",
    alt: FLEET_RAW[0].alt,
  },
  {
    id: "featured-traveller",
    segment: "Traveller Van",
    fullPhotoIndex: 9,
    desktopWebp: "/images/fleet-cards/traveller-desktop.webp",
    desktopJpg: "/images/fleet-cards/traveller-desktop.jpg",
    mobileWebp: "/images/fleet-cards/traveller-mobile.webp",
    mobileJpg: "/images/fleet-cards/traveller-mobile.jpg",
    alt: FLEET_RAW[9].alt,
  },
];
