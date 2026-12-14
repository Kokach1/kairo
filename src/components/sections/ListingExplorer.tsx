"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { DESTINATIONS, SERVICES, TRIPS } from "@/content/data";
import { DestinationSlug, ServiceSlug, Trip } from "@/content/types";
import { TripCard } from "@/components/sections/TripCard";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { Button } from "@/components/ui/Button";
import { ResponsivePicture } from "@/components/ui/ResponsivePicture";

type SortKey = "recommended" | "duration" | "newest";

interface FilterState {
  destinations: DestinationSlug[];
  services: ServiceSlug[];
  sort: SortKey;
}

interface ListingExplorerProps {
  scopedDestination?: DestinationSlug;
}

export function ListingExplorer({ scopedDestination }: ListingExplorerProps) {
  const [filters, setFilters] = useState<FilterState>({
    destinations: scopedDestination ? [scopedDestination] : [],
    services: [],
    sort: "recommended",
  });
  const [sheetOpen, setSheetOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState({
    destination: true,
    service: true,
  });

  // Read filters from URL on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const dParam = params.get("destination");
    const sParam = params.get("service");
    const sortParam = params.get("sort");

    setFilters((prev) => ({
      destinations: scopedDestination
        ? [scopedDestination]
        : dParam
          ? (dParam
              .split(",")
              .filter((v) =>
                DESTINATIONS.some((d) => d.slug === v)
              ) as DestinationSlug[])
          : prev.destinations,
      services: sParam
        ? (sParam
            .split(",")
            .filter((v) => SERVICES.some((s) => s.slug === v)) as ServiceSlug[])
        : prev.services,
      sort:
        sortParam === "duration" || sortParam === "newest"
          ? sortParam
          : "recommended",
    }));
  }, [scopedDestination]);

  // Sync filters back to URL without scrolling
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (!scopedDestination && filters.destinations.length > 0) {
      params.set("destination", filters.destinations.join(","));
    }
    if (filters.services.length > 0) {
      params.set("service", filters.services.join(","));
    }
    if (filters.sort !== "recommended") {
      params.set("sort", filters.sort);
    }
    const qs = params.toString();
    const nextUrl = qs
      ? `${window.location.pathname}?${qs}`
      : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  }, [filters, scopedDestination]);

  // Lock body scroll when filter sheet is open
  useEffect(() => {
    if (!sheetOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [sheetOpen]);

  const hasTrips = TRIPS.length > 0;

  // Filtered trips (when TRIPS are supplied)
  const filteredTrips = useMemo<Trip[]>(() => {
    if (!hasTrips) return [];
    let list = TRIPS.filter((t) => {
      if (
        filters.destinations.length > 0 &&
        !filters.destinations.includes(t.destination)
      ) {
        return false;
      }
      if (
        filters.services.length > 0 &&
        !filters.services.some((s) => t.serviceTypes.includes(s))
      ) {
        return false;
      }
      return true;
    });

    if (filters.sort === "duration") {
      list = [...list].sort((a, b) => a.durationDays - b.durationDays);
    } else if (filters.sort === "newest") {
      list = [...list].sort((a, b) =>
        (b.createdAt || "").localeCompare(a.createdAt || "")
      );
    }
    return list;
  }, [filters, hasTrips]);

  // Launch state: filterable services + destinations catalogue (R26)
  const filteredServices = useMemo(() => {
    if (filters.services.length === 0) return SERVICES;
    return SERVICES.filter((s) => filters.services.includes(s.slug));
  }, [filters.services]);

  const activeFilterCount =
    (scopedDestination ? 0 : filters.destinations.length) +
    filters.services.length;

  const toggleDest = (slug: DestinationSlug) => {
    if (scopedDestination) return;
    setFilters((prev) => ({
      ...prev,
      destinations: prev.destinations.includes(slug)
        ? prev.destinations.filter((d) => d !== slug)
        : [...prev.destinations, slug],
    }));
  };

  const toggleService = (slug: ServiceSlug) => {
    setFilters((prev) => ({
      ...prev,
      services: prev.services.includes(slug)
        ? prev.services.filter((s) => s !== slug)
        : [...prev.services, slug],
    }));
  };

  const clearFilters = () => {
    setFilters({
      destinations: scopedDestination ? [scopedDestination] : [],
      services: [],
      sort: "recommended",
    });
  };

  const resultCount = hasTrips
    ? filteredTrips.length
    : filteredServices.length +
      (scopedDestination
        ? 0
        : filters.destinations.length > 0
          ? filters.destinations.length
          : DESTINATIONS.length);

  const filterContent = (
    <div className="k-filter-groups">
      <div className="k-filter-rail__header">
        <span className="k-filter-rail__title">Filters</span>
        {activeFilterCount > 0 ? (
          <span className="k-filter-pill-count">{activeFilterCount}</span>
        ) : null}
      </div>

      {!scopedDestination ? (
        <div className="k-filter-group">
          <button
            type="button"
            aria-expanded={openGroups.destination}
            onClick={() =>
              setOpenGroups((g) => ({ ...g, destination: !g.destination }))
            }
            className="k-filter-group__trigger"
          >
            <span>Destination</span>
            <ChevronDown
              size={18}
              aria-hidden="true"
              className={`k-accordion__chevron ${
                openGroups.destination ? "is-open" : ""
              }`}
            />
          </button>
          {openGroups.destination ? (
            <div className="k-filter-group__body">
              <p className="k-caption mb-3">
                Select one or more. Matching any destination within this group.
              </p>
              <div className="k-filter-checks">
                {DESTINATIONS.map((dest) => (
                  <label key={dest.slug} className="k-filter-check">
                    <input
                      type="checkbox"
                      checked={filters.destinations.includes(dest.slug)}
                      onChange={() => toggleDest(dest.slug)}
                    />
                    <span>{dest.name}</span>
                  </label>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="k-filter-group">
        <button
          type="button"
          aria-expanded={openGroups.service}
          onClick={() => setOpenGroups((g) => ({ ...g, service: !g.service }))}
          className="k-filter-group__trigger"
        >
          <span>Service type</span>
          <ChevronDown
            size={18}
            aria-hidden="true"
            className={`k-accordion__chevron ${
              openGroups.service ? "is-open" : ""
            }`}
          />
        </button>
        {openGroups.service ? (
          <div className="k-filter-group__body">
            <div className="k-filter-checks">
              {SERVICES.map((srv) => (
                <label key={srv.slug} className="k-filter-check">
                  <input
                    type="checkbox"
                    checked={filters.services.includes(srv.slug)}
                    onChange={() => toggleService(srv.slug)}
                  />
                  <span>{srv.name}</span>
                </label>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {activeFilterCount > 0 ? (
        <div className="mt-4">
          <Button type="button" variant="text" onClick={clearFilters}>
            Clear all filters
          </Button>
        </div>
      ) : null}
    </div>
  );

  return (
    <div className="k-listing-layout">
      {/* Desktop Sticky Rail (>=1200px) */}
      <aside className="k-listing-rail" aria-label="Filter results">
        {filterContent}
      </aside>

      {/* Results Column */}
      <div className="k-listing-main">
        {/* Toolbar */}
        <div className="k-listing-toolbar">
          <div className="k-listing-toolbar__left">
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="k-btn k-btn--secondary k-btn--sm k-listing-filter-btn"
            >
              <SlidersHorizontal size={16} aria-hidden="true" />
              <span>Filters</span>
              {activeFilterCount > 0 ? (
                <span className="k-filter-pill-count">{activeFilterCount}</span>
              ) : null}
            </button>
            <p className="k-small" aria-live="polite">
              {hasTrips
                ? `${filteredTrips.length} ${filteredTrips.length === 1 ? "trip" : "trips"}`
                : `${filteredServices.length} ${filteredServices.length === 1 ? "service" : "services"}`}
            </p>
          </div>

          <div className="k-listing-toolbar__right">
            <label htmlFor="kairo-listing-sort" className="k-small mr-2">
              Sort by
            </label>
            <select
              id="kairo-listing-sort"
              value={filters.sort}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  sort: e.target.value as SortKey,
                }))
              }
              className="k-listing-sort-select"
            >
              <option value="recommended">Recommended</option>
              <option value="duration">Duration</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {hasTrips ? (
          filteredTrips.length === 0 ? (
            <div className="k-listing-empty">
              <p className="k-body-lg">
                No trips match those filters right now.
              </p>
              <div className="mt-4">
                <Button type="button" variant="primary" onClick={clearFilters}>
                  Clear all filters
                </Button>
              </div>
              <div className="k-listing-empty__suggestions mt-8">
                <p className="k-eyebrow mb-3">Try one of these</p>
                <div className="flex flex-wrap justify-center gap-4">
                  {SERVICES.slice(0, 3).map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="k-inline-link"
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="k-listing-grid">
              {filteredTrips.map((trip) => (
                <TripCard key={trip.slug} trip={trip} variant="portrait" />
              ))}
            </div>
          )
        ) : (
          <div className="space-y-12">
            {!scopedDestination ? (
              <div>
                <p className="k-eyebrow mb-4">Destinations</p>
                <div className="k-listing-grid k-listing-grid--two">
                  {DESTINATIONS.filter(
                    (d) =>
                      filters.destinations.length === 0 ||
                      filters.destinations.includes(d.slug)
                  ).map((dest) => (
                    <article key={dest.slug} className="k-trip-card">
                      <div className="k-trip-card__media">
                        <ResponsivePicture
                          asset={dest.cardImage}
                          sizes="(min-width: 1200px) 36vw, (min-width: 768px) 46vw, 92vw"
                          imgClassName="k-trip-card__img"
                        />
                      </div>
                      <div className="k-trip-card__body">
                        <p className="k-eyebrow">{dest.name}</p>
                        <h2 className="k-h3 k-trip-card__title">
                          Tours & cabs in {dest.name}
                        </h2>
                        <p className="k-trip-card__meta">
                          <span>Custom dates</span>
                          <span className="k-dot" aria-hidden="true">
                            ·
                          </span>
                          <span className="k-trip-card__price">
                            Price on request
                          </span>
                        </p>
                      </div>
                      <Link
                        href={`/destinations/${dest.slug}`}
                        className="k-trip-card__link"
                        aria-label={`Explore ${dest.name}, Price on request`}
                      />
                    </article>
                  ))}
                </div>
              </div>
            ) : null}

            <div>
              <p className="k-eyebrow mb-4">
                {scopedDestination
                  ? `Services available in ${
                      DESTINATIONS.find((d) => d.slug === scopedDestination)?.name
                    }`
                  : "Available services"}
              </p>
              <div className="k-listing-grid">
                {filteredServices.map((srv) => (
                  <article key={srv.slug} className="k-trip-card">
                    <div className="k-trip-card__media k-trip-card__media--3x2">
                      <ResponsivePicture
                        asset={srv.image}
                        sizes="(min-width: 1200px) 28vw, (min-width: 768px) 45vw, 92vw"
                        imgClassName="k-trip-card__img"
                      />
                    </div>
                    <div className="k-trip-card__body">
                      <p className="k-eyebrow flex items-center gap-2">
                        <ServiceIcon name={srv.icon} size={14} />
                        <span>Service</span>
                      </p>
                      <h2 className="k-h3 k-trip-card__title">{srv.name}</h2>
                      <p className="k-small">{srv.oneLine}</p>
                      <p className="k-trip-card__meta">
                        <span>Direct quote</span>
                        <span className="k-dot" aria-hidden="true">
                          ·
                        </span>
                        <span className="k-trip-card__price">
                          Price on request
                        </span>
                      </p>
                    </div>
                    <Link
                      href={`/services/${srv.slug}`}
                      className="k-trip-card__link"
                      aria-label={`${srv.name}, Price on request`}
                    />
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile / Tablet Bottom Filter Sheet */}
      {sheetOpen ? (
        <div
          className="k-filter-sheet-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Filter results"
        >
          <div className="k-filter-sheet">
            <div className="k-filter-sheet__head">
              <span className="k-h4">Filters</span>
              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setSheetOpen(false)}
                className="k-btn k-btn--icon"
              >
                <X size={20} />
              </button>
            </div>
            <div className="k-filter-sheet__body">{filterContent}</div>
            <div className="k-filter-sheet__foot">
              <Button
                type="button"
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => setSheetOpen(false)}
              >
                Show {resultCount} {resultCount === 1 ? "result" : "results"}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
