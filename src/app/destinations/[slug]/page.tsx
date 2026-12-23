import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  DESTINATIONS,
  getDestinationBySlug,
  SERVICES,
  SOUTH_INDIA_PLACES,
} from "@/content/data";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { ListingExplorer } from "@/components/sections/ListingExplorer";
import { ResponsivePicture } from "@/components/ui/ResponsivePicture";
import { Button } from "@/components/ui/Button";

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) return {};
  return buildPageMetadata({
    title: dest.seoTitle,
    description: dest.seoDescription,
    path: `/destinations/${dest.slug}`,
  });
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) notFound();

  const places = SOUTH_INDIA_PLACES.filter((p) => p.state === dest.name);
  const otherDests = DESTINATIONS.filter((d) => d.slug !== dest.slug);

  return (
    <>
      <section className="k-page-top k-bg-alt">
        <div className="k-container">
          <p className="k-eyebrow">Destination</p>
          <h1 className="k-display-l mt-3">{dest.name}</h1>
          <p className="k-body mt-4">{dest.intro || dest.shortLine}</p>

          <dl className="k-page-facts">
            <div className="k-page-facts__item">
              <dt>Base</dt>
              <dd>Trivandrum</dd>
            </div>
            <div className="k-page-facts__item">
              <dt>Services available</dt>
              <dd>{SERVICES.length} travel lines</dd>
            </div>
            <div className="k-page-facts__item">
              <dt>Pricing</dt>
              <dd>Price on request</dd>
            </div>
          </dl>
        </div>
      </section>

      {places.length > 0 ? (
        <section className="k-section-tight k-bg-alt pt-0">
          <div className="k-container">
            <div className="k-si-grid">
              {places.map((place) => (
                <article key={place.slug} className="k-si-card">
                  <div className="k-si-card__media">
                    <ResponsivePicture
                      asset={place.image}
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                      imgClassName="k-si-card__img"
                    />
                  </div>
                  <div className="k-si-card__body">
                    <p className="k-eyebrow k-si-card__state">{place.state}</p>
                    <h2 className="k-h3 k-si-card__title">{place.name}</h2>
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
      ) : null}

      <section className="k-section-tight k-bg-base">
        <div className="k-container">
          <ListingExplorer scopedDestination={dest.slug} />
        </div>
      </section>

      {otherDests.length > 0 ? (
        <section className="k-section-tight k-bg-alt">
          <div className="k-container flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="k-eyebrow">More across South India</p>
              <p className="k-body mt-2">Explore our other destinations:</p>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {otherDests.map((other) => (
                <Link
                  key={other.slug}
                  href={`/destinations/${other.slug}`}
                  className="k-inline-link"
                >
                  {other.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="k-section-tight k-section-inverse k-on-dark">
        <div className="k-container flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="k-h2">Request a {dest.name} quote</h2>
            <p className="k-body mt-2">{SITE_CONFIG.replyPromise}</p>
          </div>
          <Button href="/plan-your-trip" variant="primary" inverted size="lg" trailingArrow>
            Plan your trip
          </Button>
        </div>
      </section>
    </>
  );
}
