import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOME_COPY, SERVICES } from "@/content/data";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { CurtainMedia } from "@/components/motion/CurtainMedia";
import { StaggerGrid } from "@/components/motion/StaggerGrid";
import Reveal from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { ResponsivePicture } from "@/components/ui/ResponsivePicture";

export const metadata = buildPageMetadata({
  title: `Services | ${SITE_CONFIG.brandShown}`,
  description:
    "Airport pick and drop, full tour packages, cab services, pilgrimage trips, group tours and personalised holidays from Trivandrum.",
  path: "/services",
});

export default function ServicesIndexPage() {
  return (
    <>
      <section className="k-page-top k-bg-alt">
        <div className="k-container">
          <p className="k-eyebrow">What we do</p>
          <h1 className="k-display-l mt-3">Six services from Trivandrum</h1>
          <p className="k-body mt-4">
            Every journey is backed by a clean fleet of cabs, experienced drivers and straightforward pricing quoted before you commit.
          </p>
        </div>
      </section>

      <section className="k-section-tight k-bg-base">
        <div className="k-container">
          <StaggerGrid className="k-services-grid" stepMs={100}>
            {SERVICES.map((srv) => (
              <article key={srv.slug} className="k-service-cell">
                <ServiceIcon name={srv.icon} size={28} />
                <h2 className="k-h3 k-service-cell__title">{srv.name}</h2>
                <p className="k-service-cell__copy">{srv.oneLine}</p>
                <span className="k-service-cell__more">
                  <span>View details</span>
                  <ArrowRight size={16} aria-hidden="true" className="k-btn__arrow" />
                </span>
                <Link
                  href={`/services/${srv.slug}`}
                  className="k-trip-card__link"
                  aria-label={`${srv.name}: ${srv.oneLine}`}
                />
              </article>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="k-section k-bg-alt">
        <div className="k-container k-split">
          <Reveal>
            <p className="k-eyebrow">How bookings work</p>
            <h2 className="k-h2 mt-3">Confirmed directly after your enquiry</h2>
            <p className="k-body mt-5">
              {SITE_CONFIG.replyPromise} Quotes are given upfront with direct payment—no online payment gateway and no hidden fees later.
            </p>
            <div className="mt-6">
              <Button href="/plan-your-trip" variant="primary" size="md" trailingArrow>
                Plan your trip
              </Button>
            </div>
          </Reveal>
          <div className="k-split__media">
            <CurtainMedia className="k-split__aspect">
              <ResponsivePicture
                asset={HOME_COPY.editorialSplit.image}
                sizes="(min-width: 1024px) 44vw, 92vw"
                imgClassName="k-split__img"
              />
            </CurtainMedia>
          </div>
        </div>
      </section>
    </>
  );
}
