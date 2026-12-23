import { FleetPhoto } from "./types";

const FLEET_RAW: Array<{
  filename: string;
  alt: string;
  width: number;
  height: number;
}> = [
  {
    filename: "WhatsApp Image 2026-12-20 at 12.33.00.jpeg",
    alt: "White Ertiga MPV with roof carrier parked beside green palms and a sunlit rocky hill",
    width: 720,
    height: 1280,
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 12.33.03.jpeg",
    alt: "Black MPV and white sedan parked along a misty hill road overlooking tea-covered ridges",
    width: 1280,
    height: 591,
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 12.33.04.jpeg",
    alt: "White sedan parked along a shaded road beside tall trees and lush green foliage",
    width: 739,
    height: 1600,
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 12.33.05.jpeg",
    alt: "White and black Ertiga MPVs parked side by side beneath coconut palms and blue sky",
    width: 900,
    height: 1600,
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 12.33.07.jpeg",
    alt: "Two travellers standing beside a white Ertiga MPV with roof carrier on a tree-lined road",
    width: 2304,
    height: 4096,
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 12.35.46 (1).jpeg",
    alt: "White sedan parked outside a heritage palace-style building beneath a partly cloudy sky",
    width: 1200,
    height: 1600,
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 12.35.46.jpeg",
    alt: "White sedan side profile parked beside a blue ocean shore under clear daylight",
    width: 1200,
    height: 1600,
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 12.35.47.jpeg",
    alt: "White Ertiga MPV parked in front of a white colonnaded heritage building",
    width: 1200,
    height: 1600,
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 13.02.10 (1).jpeg",
    alt: "White Traveller van parked beneath overhanging green trees on a curving hill road",
    width: 720,
    height: 1280,
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 13.02.10.jpeg",
    alt: "Front view of a white Traveller van driving along a sunlit tree-lined road",
    width: 1200,
    height: 1600,
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 13.02.11 (1).jpeg",
    alt: "Rear side view of a white Traveller van parked by a concrete seafront bench and stone breakwater",
    width: 1280,
    height: 1600,
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 13.02.11 (2).jpeg",
    alt: "White Traveller van parked beside coconut palms along a quiet sunlit road",
    width: 960,
    height: 1280,
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 13.02.11 (3).jpeg",
    alt: "Rear view of a white Traveller van with spare wheel and ladder parked along a tree-lined road",
    width: 1280,
    height: 1600,
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 13.02.11.jpeg",
    alt: "White Traveller van parked on sandy ground near covered shelters and a small building",
    width: 1024,
    height: 1280,
  },
  {
    filename: "WhatsApp Image 2026-12-20 at 13.02.12.jpeg",
    alt: "White Traveller van on a concrete bridge with green forested hills behind",
    width: 900,
    height: 1600,
  },
];

/**
 * All client-supplied fleet photographs from public/images/fleet in strict filename order.
 * No stock photography is substituted anywhere in this collection.
 */
export const FLEET_PHOTOS: FleetPhoto[] = FLEET_RAW.map((item, idx) => ({
  id: `fleet-${String(idx + 1).padStart(2, "0")}`,
  filename: item.filename,
  src: `/images/fleet/${encodeURIComponent(item.filename)}`,
  alt: item.alt,
  width: item.width,
  height: item.height,
}));
