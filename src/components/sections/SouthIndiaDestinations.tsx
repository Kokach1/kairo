"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SOUTH_INDIA_PLACES, SOUTH_INDIA_STATES } from "@/content/data";
import { SouthIndiaState } from "@/content/types";
import { ResponsivePicture } from "@/components/ui/ResponsivePicture";
import Reveal from "@/components/motion/Reveal";

type FilterValue = "All" | "Pilgrim & Temple" | SouthIndiaState;

const FILTERS: FilterValue[] = [
  "All",
  "Pilgrim & Temple",
  ...SOUTH_INDIA_STATES,
];

interface SouthIndiaDestinationsProps {
  eyebrow?: string;
  heading?: string;
  lead?: string;
  showHeader?: boolean;
}

export function SouthIndiaDestinations({
  eyebrow = "Destinations",
  heading = "Places we cover across South India",
  lead = "Travel across Kerala, Tamil Nadu, Karnataka, Andhra Pradesh, Telangana and Puducherry—including dedicated pilgrim and temple routes.",
  showHeader = true,
}: SouthIndiaDestinationsProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All");

  const filtered = useMemo(() => {
    if (activeFilter === "All") return SOUTH_INDIA_PLACES;
    if (activeFilter === "Pilgrim & Temple") {
      return SOUTH_INDIA_PLACES.filter((place) => place.isPilgrim);
    }
    return SOUTH_INDIA_PLACES.filter((place) => place.state === activeFilter);
  }, [activeFilter]);

  return (
    <section
      className="k-section k-bg-alt"
      aria-labelledby={showHeader ? "kairo-si-dest-heading" : undefined}
      aria-label={showHeader ? undefined : "South India destinations"}
    >
      <div className="k-container">
        {showHeader ? (
          <div className="k-section-head">
            <div>
              <p className="k-eyebrow">{eyebrow}</p>
              <Reveal variant="blur">
                <h2 id="kairo-si-dest-heading" className="k-h2 mt-3">
                  {heading}
                </h2>
              </Reveal>
              <p className="k-body mt-3">{lead}</p>
            </div>
          </div>
        ) : null}

        <div className="k-si-controls">
          <div
            className="k-si-filters"
            role="group"
            aria-label="Filter South India destinations by state or pilgrim group"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`k-si-chip ${isSelected ? "is-active" : ""}`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
          <p className="k-small k-si-count" aria-live="polite">
            Showing {filtered.length} {filtered.length === 1 ? "destination" : "destinations"}
          </p>
        </div>

        <div className="k-si-grid">
          {filtered.map((place) => (
            <article key={place.slug} className="k-si-card">
              <div className="k-si-card__media">
                <ResponsivePicture
                  asset={place.image}
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                  imgClassName="k-si-card__img"
                />
                {place.isPilgrim ? (
                  <span className="k-si-card__badge">Pilgrim &amp; Temple</span>
                ) : null}
              </div>

              <div className="k-si-card__body">
                <p className="k-eyebrow k-si-card__state">{place.state}</p>
                <h3 className="k-h3 k-si-card__title">{place.name}</h3>
                <p className="k-small k-si-card__desc">{place.description}</p>
                <span className="k-si-card__cta">
                  <span>Enquire for route</span>
                  <ArrowRight size={15} aria-hidden="true" className="k-btn__arrow" />
                </span>
              </div>

              <Link
                href="/plan-your-trip"
                className="k-trip-card__link"
                aria-label={`Enquire about a trip to ${place.name}, ${place.state}`}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
