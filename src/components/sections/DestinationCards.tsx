import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Destination } from "@/content/types";
import { ResponsivePicture } from "@/components/ui/ResponsivePicture";

/**
 * Editorial 2-column destination showcase on desktop (tall + offset)
 * collapsing to a snap rail flush to gutter below 1024px.
 */
export function DestinationCards({
  destinations,
}: {
  destinations: Destination[];
}) {
  return (
    <div className="k-dest-grid">
      {destinations.map((dest, idx) => (
        <article
          key={dest.slug}
          className={`k-dest-card ${idx % 2 === 1 ? "k-dest-card--offset" : ""}`}
        >
          <div className="k-dest-card__media">
            <ResponsivePicture
              asset={dest.cardImage}
              sizes="(min-width: 1024px) 44vw, 82vw"
              imgClassName="k-dest-card__img"
            />
          </div>
          <div className="k-dest-card__body">
            <p className="k-eyebrow">{dest.name}</p>
            <p className="k-body k-dest-card__copy">{dest.shortLine}</p>
            <span className="k-dest-card__cta">
              <span>Explore {dest.name}</span>
              <ArrowRight size={16} aria-hidden="true" className="k-btn__arrow" />
            </span>
          </div>
          <Link
            href={`/destinations/${dest.slug}`}
            className="k-trip-card__link"
            aria-label={`Explore ${dest.name}`}
          />
        </article>
      ))}
    </div>
  );
}
