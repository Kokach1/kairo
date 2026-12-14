import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DESTINATIONS, SERVICES, TRIPS, getTripBySlug } from "@/content/data";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { ListingExplorer } from "@/components/sections/ListingExplorer";
import { TripDetailView } from "@/components/sections/TripDetailView";
import { Button } from "@/components/ui/Button";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: [] }, ...TRIPS.map((t) => ({ slug: [t.slug] }))];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  if (!slug || slug.length === 0) {
    return buildPageMetadata({
      title: `Trips & Services Catalogue | ${SITE_CONFIG.brandShown}`,
      description:
        "Browse Kerala and Tamil Nadu destinations and our six travel services from Trivandrum. Request a direct quote from Kairo Tours.",
      path: "/trips",
    });
  }

  if (slug.length === 1) {
    const trip = getTripBySlug(slug[0]);
    if (trip) {
      return buildPageMetadata({
        title: trip.seoTitle,
        description: trip.seoDescription,
        path: `/trips/${trip.slug}`,
      });
    }
  }

  return {};
}

export default async function TripsRoutePage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;

  // /trips/[slug] -> Trip detail template
  if (slug && slug.length > 0) {
    if (slug.length !== 1) notFound();
    const trip = getTripBySlug(slug[0]);
    if (!trip) notFound();
    const relatedTrips = TRIPS.filter((t) => t.slug !== trip.slug).slice(0, 3);
    return <TripDetailView trip={trip} relatedTrips={relatedTrips} />;
  }

  // /trips -> Listing page
  return (
    <>
      <section className="k-page-top k-bg-alt">
        <div className="k-container">
          <p className="k-eyebrow">Catalogue</p>
          <h1 className="k-display-l mt-3">Trips and services</h1>
          <p className="k-body mt-4">
            Browse by destination or service type across Kerala and Tamil Nadu. Every quote is confirmed directly after your enquiry.
          </p>

          <dl className="k-page-facts">
            <div className="k-page-facts__item">
              <dt>Entries</dt>
              <dd>
                {TRIPS.length > 0
                  ? `${TRIPS.length} trips`
                  : `${DESTINATIONS.length} destinations · ${SERVICES.length} services`}
              </dd>
            </div>
            <div className="k-page-facts__item">
              <dt>Destinations</dt>
              <dd>Kerala, Tamil Nadu</dd>
            </div>
            <div className="k-page-facts__item">
              <dt>Pricing</dt>
              <dd>Price on request</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="k-section-tight k-bg-base">
        <div className="k-container">
          <ListingExplorer />
        </div>
      </section>

      <section className="k-section-tight k-bg-alt">
        <div className="k-container">
          <p className="k-body mb-6">Other ways to start your enquiry:</p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <p className="k-eyebrow">By destination</p>
              <ul className="mt-2 space-y-1">
                {DESTINATIONS.map((d) => (
                  <li key={d.slug}>
                    <Link href={`/destinations/${d.slug}`} className="k-inline-link">
                      {d.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="k-eyebrow">By service</p>
              <ul className="mt-2 space-y-1">
                {SERVICES.slice(0, 3).map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="k-inline-link">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="k-eyebrow">Custom route</p>
              <ul className="mt-2 space-y-1">
                <li>
                  <Link href="/plan-your-trip" className="k-inline-link">
                    Use the trip planner
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="k-inline-link">
                    Contact Kairo Tours
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="k-section-tight k-section-inverse k-on-dark">
        <div className="k-container flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="k-h2">Have dates in mind?</h2>
            <p className="k-body mt-2">
              Tell us where you are going and how many people are travelling.
            </p>
          </div>
          <Button href="/plan-your-trip" variant="primary" inverted size="lg" trailingArrow>
            Plan your trip
          </Button>
        </div>
      </section>
    </>
  );
}
