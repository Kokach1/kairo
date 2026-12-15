import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  DESTINATIONS,
  ENQUIRY_REASSURANCE,
  HERO_FLOATING_MEDIA,
  HOME_COPY,
  HOME_MONTAGE_MEDIA,
  OFFERS,
  SERVICES,
  SOUTH_INDIA_GALLERY,
  STATS,
} from "@/content/data";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { HeroFullBleed } from "@/components/sections/HeroFullBleed";
import { DisplayHeadline } from "@/components/sections/DisplayHeadline";
import { DestinationCards } from "@/components/sections/DestinationCards";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { PinnedGallery } from "@/components/sections/PinnedGallery";
import { ParallaxMontage } from "@/components/sections/ParallaxMontage";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { StatRow } from "@/components/motion/Counter";
import { StaggerGrid } from "@/components/motion/StaggerGrid";
import Reveal from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { TravelAgencyJsonLd } from "@/components/seo/JsonLd";

export const metadata = buildPageMetadata({
  title: `${SITE_CONFIG.brandShown} | Tour Packages & Cabs from Trivandrum`,
  description:
    "Door-to-door cabs, airport pick and drop, pilgrimage trips and tour packages across Kerala and Tamil Nadu from Trivandrum. Price on request.",
  path: "/",
});

const HERO_DESKTOP_IMAGE = {
  basePath: "/images/hero/home-hero-kerala-backwaters-16x9",
  alt: "Traditional houseboat resting beside green coconut palms on Kerala backwaters in daylight",
  width: 2400,
  height: 1350,
  ratio: "16:9" as const,
  objectPosition: "center 40%",
};

const HERO_MOBILE_IMAGE = {
  basePath: "/images/hero/home-hero-kerala-backwaters-4x5",
  alt: "Traditional houseboat resting beside green coconut palms on Kerala backwaters in daylight",
  width: 1080,
  height: 1350,
  ratio: "4:5" as const,
  objectPosition: "center center",
};

export default function HomePage() {
  return (
    <>
      <TravelAgencyJsonLd />

      {/* 2. Full-bleed Multi-Panel Theatrical Hero */}
      <HeroFullBleed
        variant="home"
        eyebrow={HOME_COPY.hero.eyebrow}
        headline={HOME_COPY.hero.headline}
        lead={HOME_COPY.hero.lead}
        image={HERO_DESKTOP_IMAGE}
        mobileImage={HERO_MOBILE_IMAGE}
        floatingPanels={HERO_FLOATING_MEDIA}
      />

      {/* 3. Statement Block (DisplayHeadline) */}
      <DisplayHeadline
        eyebrow={HOME_COPY.statement.eyebrow}
        lineOne={HOME_COPY.statement.lineOne}
        lineTwo={HOME_COPY.statement.lineTwo}
        body={HOME_COPY.statement.body}
        ctaLabel={HOME_COPY.statement.ctaLabel}
        ctaHref={HOME_COPY.statement.ctaHref}
        sideBySide={false}
      />

      {/* 4. Stat Band */}
      <section
        className="k-section k-section-inverse k-on-dark"
        aria-label="Service overview figures"
      >
        <div className="k-container">
          <StatRow stats={STATS} />
        </div>
      </section>

      {/* 5. Destinations (Kerala first, Tamil Nadu second) */}
      <section className="k-section k-bg-alt">
        <div className="k-container">
          <div className="k-section-head">
            <div>
              <p className="k-eyebrow">{HOME_COPY.destinationsHeading.eyebrow}</p>
              <Reveal variant="blur">
                <h2 className="k-h2 mt-3">{HOME_COPY.destinationsHeading.title}</h2>
              </Reveal>
            </div>
            <Button href="/destinations" variant="text" trailingArrow>
              {HOME_COPY.destinationsHeading.viewAllLabel}
            </Button>
          </div>

          <DestinationCards destinations={DESTINATIONS} />
        </div>
      </section>

      {/* 6. Pinned Horizontal Gallery across Kerala & Tamil Nadu */}
      <PinnedGallery
        eyebrow="On the road"
        heading="Across Kerala and Tamil Nadu"
        slides={SOUTH_INDIA_GALLERY}
      />

      {/* 7. What we do (Six service lines in 3x2 grid with directional stagger) */}
      <section className="k-section k-services-band">
        <div className="k-container">
          <div className="k-section-head">
            <div>
              <p className="k-eyebrow">{HOME_COPY.servicesHeading.eyebrow}</p>
              <Reveal variant="blur">
                <h2 className="k-h2 mt-3">{HOME_COPY.servicesHeading.title}</h2>
              </Reveal>
            </div>
            <Button href="/services" variant="text" trailingArrow>
              {HOME_COPY.servicesHeading.viewAllLabel}
            </Button>
          </div>

          <StaggerGrid className="k-services-grid" stepMs={100}>
            {SERVICES.map((srv) => (
              <article key={srv.slug} className="k-service-cell">
                <ServiceIcon name={srv.icon} size={28} />
                <h3 className="k-h3 k-service-cell__title">{srv.name}</h3>
                <p className="k-service-cell__copy">{srv.oneLine}</p>
                <span className="k-service-cell__more">
                  <span>Enquire</span>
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

      {/* 8. Editorial Split with 3-layer Scroll-Scrubbed Parallax Montage */}
      <section className="k-section k-bg-alt">
        <div className="k-container k-split k-split--montage">
          <Reveal>
            <p className="k-eyebrow">{HOME_COPY.editorialSplit.eyebrow}</p>
            <h2 className="k-h2 mt-3">{HOME_COPY.editorialSplit.title}</h2>
            <p className="k-body mt-5">{HOME_COPY.editorialSplit.body}</p>
            <div className="mt-6">
              <Button href={HOME_COPY.editorialSplit.linkHref} variant="text" trailingArrow>
                {HOME_COPY.editorialSplit.linkLabel}
              </Button>
            </div>
          </Reveal>

          <div className="k-split__media">
            <ParallaxMontage
              primary={HOME_MONTAGE_MEDIA.primary}
              secondary={HOME_MONTAGE_MEDIA.secondary}
              tertiary={HOME_MONTAGE_MEDIA.tertiary}
            />
          </div>
        </div>
      </section>

      {/* 9. Optional Offers Band (renders nothing when OFFERS is empty) */}
      {OFFERS.length > 0 ? (
        <section className="k-section k-bg-base">
          <div className="k-container">
            <p className="k-eyebrow">Seasonal offers</p>
            <div className="k-listing-grid mt-6">
              {OFFERS.map((offer) => (
                <article key={offer.slug} className="k-contact-card">
                  <h3 className="k-h3">{offer.title}</h3>
                  <p className="k-body mt-2">{offer.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 10. Closing Invitation */}
      <section className="k-section k-section-deep k-on-dark">
        <div className="k-container k-closing-grid">
          <Reveal>
            <p className="k-eyebrow k-on-dark">{HOME_COPY.closing.eyebrow}</p>
            <h2 className="k-display-l mt-3">{HOME_COPY.closing.title}</h2>
            <p className="k-lead mt-4">{HOME_COPY.closing.body}</p>

            <ul className="k-reassurance-list">
              {ENQUIRY_REASSURANCE.map((item) => (
                <li key={item}>
                  <Check size={18} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="k-closing-card">
            <EnquiryForm formName="single-step" />
          </div>
        </div>
      </section>
    </>
  );
}
