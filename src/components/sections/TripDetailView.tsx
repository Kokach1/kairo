"use client";

import React, { useEffect, useState } from "react";
import { Check, Minus, X } from "lucide-react";
import { Trip } from "@/content/types";
import { SITE_CONFIG } from "@/config/site";
import { HeroFullBleed } from "@/components/sections/HeroFullBleed";
import { TripCard } from "@/components/sections/TripCard";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { Button } from "@/components/ui/Button";
import { ResponsivePicture } from "@/components/ui/ResponsivePicture";

interface TripDetailViewProps {
  trip: Trip;
  relatedTrips: Trip[];
}

export function TripDetailView({ trip, relatedTrips }: TripDetailViewProps) {
  const [heroPassed, setHeroPassed] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
  const [modalOpen, setModalOpen] = useState(false);

  const sections = [
    ...(trip.standfirst || trip.overview?.length
      ? [{ id: "overview", label: "Overview" }]
      : []),
    ...(trip.itinerary?.length ? [{ id: "itinerary", label: "Itinerary" }] : []),
    ...(trip.included?.length || trip.notIncluded?.length
      ? [{ id: "included", label: "What's included" }]
      : []),
    ...(trip.gallery?.length ? [{ id: "gallery", label: "Gallery" }] : []),
    ...(trip.faqs?.length ? [{ id: "questions", label: "Questions" }] : []),
  ];

  useEffect(() => {
    const heroEl = document.querySelector("[data-kairo-hero]");
    if (!heroEl || !("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver(
      ([entry]) => setHeroPassed(!entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(heroEl);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [modalOpen]);

  return (
    <div className="k-detail-page">
      <HeroFullBleed
        variant="detail"
        eyebrow={`${trip.destinationName} · ${trip.duration}`}
        headline={trip.title}
        lead={trip.standfirst}
        image={trip.heroImage}
        backLink={{ href: "/trips", label: "All trips" }}
      />

      {sections.length > 0 ? (
        <nav
          aria-label="Trip sections"
          className={`k-detail-nav ${heroPassed ? "is-visible" : ""}`}
        >
          <div className="k-container k-detail-nav__inner">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setActiveSection(s.id)}
                className={`k-detail-nav__link ${
                  activeSection === s.id ? "is-active" : ""
                }`}
              >
                {s.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}

      <div className="k-section">
        <div className="k-container k-detail-body-grid">
          <div className="k-detail-main">
            {trip.standfirst || trip.overview?.length ? (
              <section id="overview" className="k-detail-section">
                {trip.standfirst ? (
                  <p className="k-body-lg">{trip.standfirst}</p>
                ) : null}
                {trip.overview?.length ? (
                  <div className="k-detail-overview-cols">
                    {trip.overview.map((p, i) => (
                      <p key={i} className="k-body">
                        {p}
                      </p>
                    ))}
                  </div>
                ) : null}

                <dl className="k-quick-facts">
                  <div>
                    <dt>Duration</dt>
                    <dd>{trip.duration}</dd>
                  </div>
                  <div>
                    <dt>Group size</dt>
                    <dd>{trip.groupSize}</dd>
                  </div>
                  {trip.difficulty ? (
                    <div>
                      <dt>Pace</dt>
                      <dd>{trip.difficulty}</dd>
                    </div>
                  ) : null}
                  <div>
                    <dt>Departures</dt>
                    <dd>{trip.departureMonths}</dd>
                  </div>
                </dl>
              </section>
            ) : null}

            {trip.itinerary?.length ? (
              <section id="itinerary" className="k-detail-section">
                <h2 className="k-h2 mb-6">Day-by-day plan</h2>
                <div className="k-itinerary-list">
                  {trip.itinerary.map((day) => (
                    <div key={day.day} className="k-itinerary-row">
                      <div className="k-itinerary-row__day">Day {day.day}</div>
                      <div className="k-itinerary-row__content">
                        <h3 className="k-h4">{day.title}</h3>
                        <p className="k-body mt-2">{day.description}</p>
                        {day.highlights?.length ? (
                          <ul className="k-itinerary-row__list">
                            {day.highlights.map((h) => (
                              <li key={h}>{h}</li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {trip.included?.length || trip.notIncluded?.length ? (
              <section id="included" className="k-detail-section">
                <h2 className="k-h2 mb-6">What&apos;s included</h2>
                <div className="k-included-cols">
                  {trip.included?.length ? (
                    <div>
                      <h3 className="k-h4 mb-3">Included</h3>
                      <ul className="k-check-list">
                        {trip.included.map((item) => (
                          <li key={item}>
                            <Check size={16} aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {trip.notIncluded?.length ? (
                    <div>
                      <h3 className="k-h4 mb-3">Not included</h3>
                      <ul className="k-check-list k-check-list--muted">
                        {trip.notIncluded.map((item) => (
                          <li key={item}>
                            <Minus size={16} aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </section>
            ) : null}

            {trip.gallery?.length ? (
              <section id="gallery" className="k-detail-section">
                <h2 className="k-h2 mb-6">Gallery</h2>
                <div className="k-gallery-grid">
                  {trip.gallery.slice(0, 6).map((img) => (
                    <div key={img.basePath} className="k-gallery-grid__item">
                      <ResponsivePicture
                        asset={img}
                        sizes="(min-width: 768px) 30vw, 85vw"
                        imgClassName="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {trip.faqs?.length ? (
              <section id="questions" className="k-detail-section">
                <h2 className="k-h2 mb-6">Questions</h2>
                <FaqAccordion items={trip.faqs} />
              </section>
            ) : null}
          </div>

          {/* Sticky 360px Summary Panel (Override O-A & O-F) */}
          <aside className="k-summary-rail">
            <div className="k-summary-panel">
              <p className="k-eyebrow">Price on request</p>
              <p className="k-small mt-1">{trip.duration}</p>
              <hr className="k-summary-panel__rule" />
              <dl className="k-summary-panel__facts">
                <div>
                  <dt>Destination</dt>
                  <dd>{trip.destinationName}</dd>
                </div>
                <div>
                  <dt>Group size</dt>
                  <dd>{trip.groupSize}</dd>
                </div>
                <div>
                  <dt>Confirmation</dt>
                  <dd>Confirmed on enquiry</dd>
                </div>
              </dl>
              <div className="mt-6">
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => setModalOpen(true)}
                >
                  Enquire about this trip
                </Button>
              </div>
              <div className="mt-4 text-center">
                <Button
                  type="button"
                  variant="text"
                  onClick={() => setModalOpen(true)}
                >
                  Ask for the full itinerary
                </Button>
              </div>
              <p className="k-caption mt-4 text-center">
                {SITE_CONFIG.replyPromise}
              </p>
            </div>
          </aside>
        </div>
      </div>

      {relatedTrips.length > 0 ? (
        <section className="k-section k-bg-alt">
          <div className="k-container">
            <h2 className="k-h2 mb-8">Other trips</h2>
            <div className="k-listing-grid">
              {relatedTrips.slice(0, 3).map((t) => (
                <TripCard key={t.slug} trip={t} variant="landscape" />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="k-section k-section-deep k-on-dark">
        <div className="k-container">
          <div className="max-w-2xl">
            <h2 className="k-display-l">Ask about {trip.title}</h2>
            <p className="k-lead mt-4">
              Dates are confirmed directly after your enquiry. No online payment.
            </p>
            <div className="mt-8">
              <Button
                type="button"
                variant="primary"
                inverted
                size="lg"
                trailingArrow
                onClick={() => setModalOpen(true)}
              >
                Enquire about this trip
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile fixed bottom bar (<1024px) */}
      <div className="k-detail-bottom-bar">
        <div>
          <p className="k-eyebrow">Price on request</p>
          <p className="k-small">{trip.duration}</p>
        </div>
        <Button
          type="button"
          variant="primary"
          size="md"
          onClick={() => setModalOpen(true)}
        >
          Enquire
        </Button>
      </div>

      {/* Enquiry Modal */}
      {modalOpen ? (
        <div
          className="k-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Enquire about ${trip.title}`}
        >
          <div className="k-modal-panel">
            <div className="k-modal-panel__head">
              <div>
                <p className="k-eyebrow">{trip.destinationName}</p>
                <h2 className="k-h3 mt-1">{trip.title}</h2>
              </div>
              <button
                type="button"
                aria-label="Close enquiry dialog"
                onClick={() => setModalOpen(false)}
                className="k-btn k-btn--icon"
              >
                <X size={20} />
              </button>
            </div>
            <div className="k-modal-panel__body">
              <EnquiryForm
                formName="trip-enquiry"
                defaultDestination={
                  trip.destination === "kerala" ? "Kerala" : "Tamil Nadu"
                }
                tripSlug={trip.slug}
                compact
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
