import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DESTINATIONS, getDestinationBySlug, SERVICES } from "@/content/data";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { ListingExplorer } from "@/components/sections/ListingExplorer";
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

  const otherDest = DESTINATIONS.find((d) => d.slug !== dest.slug);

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

      <section className="k-section-tight k-bg-base">
        <div className="k-container">
          <ListingExplorer scopedDestination={dest.slug} />
        </div>
      </section>

      {otherDest ? (
        <section className="k-section-tight k-bg-alt">
          <div className="k-container flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="k-eyebrow">Other destination</p>
              <p className="k-body mt-2">
                Looking for travel in {otherDest.name} instead?
              </p>
            </div>
            <Link href={`/destinations/${otherDest.slug}`} className="k-inline-link">
              Explore {otherDest.name}
            </Link>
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
