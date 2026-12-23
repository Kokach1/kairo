import React from "react";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { SouthIndiaDestinations } from "@/components/sections/SouthIndiaDestinations";
import { Button } from "@/components/ui/Button";

export const metadata = buildPageMetadata({
  title: `South India Destinations | ${SITE_CONFIG.brandShown}`,
  description:
    "Explore tours, cab services and pilgrimage travel across South India from Trivandrum with Kairo Tours.",
  path: "/destinations",
});

export default function DestinationsPage() {
  return (
    <>
      <section className="k-page-top k-bg-alt">
        <div className="k-container">
          <p className="k-eyebrow">Destinations</p>
          <h1 className="k-display-l mt-3">South India</h1>
          <p className="k-body mt-4">
            We operate road travel, cab services, pilgrimage trips and package tours from Trivandrum across South India—covering Kerala, Tamil Nadu, Karnataka, Andhra Pradesh, Telangana and Puducherry.
          </p>
        </div>
      </section>

      <SouthIndiaDestinations showHeader={false} />

      <section className="k-section-tight k-section-inverse k-on-dark">
        <div className="k-container flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="k-h2">Planning a trip across South India?</h2>
            <p className="k-body mt-2">
              {SITE_CONFIG.replyPromise} Price on request.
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
