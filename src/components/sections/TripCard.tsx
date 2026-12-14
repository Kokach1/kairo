import React from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Trip } from "@/content/types";
import { ResponsivePicture } from "@/components/ui/ResponsivePicture";

interface TripCardProps {
  trip: Trip;
  variant?: "portrait" | "landscape";
}

/**
 * Trip Card (components/04-trip-card.md) with override O-A:
 * Metadata row always ends with "Price on request" in ink at weight 600.
 * Single link overlay covers the entire card so keyboard Tab reaches it once.
 */
export function TripCard({ trip, variant = "portrait" }: TripCardProps) {
  const asset =
    variant === "landscape" && trip.cardLandscapeImage
      ? trip.cardLandscapeImage
      : trip.cardImage;

  return (
    <article
      className={`k-trip-card ${
        variant === "landscape" ? "k-trip-card--landscape" : "k-trip-card--portrait"
      }`}
    >
      <div className="k-trip-card__media">
        <ResponsivePicture
          asset={asset}
          sizes={
            variant === "landscape"
              ? "(min-width: 1024px) 33vw, 90vw"
              : "(min-width: 1200px) 30vw, (min-width: 768px) 45vw, 92vw"
          }
          imgClassName="k-trip-card__img"
        />
        {trip.badge ? <span className="k-trip-card__badge">{trip.badge}</span> : null}
      </div>

      <div className="k-trip-card__body">
        <p className="k-eyebrow k-trip-card__location">
          <MapPin size={14} strokeWidth={1.8} aria-hidden="true" />
          <span>{trip.destinationName}</span>
        </p>

        <h3 className="k-h3 k-trip-card__title">{trip.title}</h3>

        <p className="k-trip-card__meta">
          <span>{trip.duration}</span>
          <span className="k-dot" aria-hidden="true">
            ·
          </span>
          <span>{trip.groupSize}</span>
          <span className="k-dot" aria-hidden="true">
            ·
          </span>
          <span className="k-trip-card__price">{trip.priceDisplay}</span>
        </p>
      </div>

      <Link
        href={`/trips/${trip.slug}`}
        className="k-trip-card__link"
        aria-label={`${trip.title}, ${trip.duration}, Price on request`}
      />
    </article>
  );
}
