"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { FLEET_PHOTOS } from "@/content/fleet";
import Reveal from "@/components/motion/Reveal";

interface FleetGalleryProps {
  eyebrow?: string;
  heading?: string;
  lead?: string;
}

export function FleetGallery({
  eyebrow = "Our fleet",
  heading = "Vehicles from our fleet",
  lead = "Photographs from our own cabs and Traveller vans. Tap any photo to view it full screen.",
}: FleetGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastIndexRef = useRef<number | null>(null);

  const total = FLEET_PHOTOS.length;
  const activePhoto = activeIndex !== null ? FLEET_PHOTOS[activeIndex] : null;

  const closeLightbox = useCallback(() => {
    const idx = lastIndexRef.current;
    setActiveIndex(null);
    if (idx !== null) {
      window.requestAnimationFrame(() => {
        triggerRefs.current[idx]?.focus();
      });
    }
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      const next = (prev - 1 + total) % total;
      lastIndexRef.current = next;
      return next;
    });
  }, [total]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      const next = (prev + 1) % total;
      lastIndexRef.current = next;
      return next;
    });
  }, [total]);

  const openAt = (index: number) => {
    lastIndexRef.current = index;
    setActiveIndex(index);
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showNext();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  return (
    <section className="k-section k-bg-base" aria-labelledby="kairo-fleet-heading">
      <div className="k-container">
        <div className="k-section-head">
          <div>
            <p className="k-eyebrow">{eyebrow}</p>
            <Reveal variant="blur">
              <h2 id="kairo-fleet-heading" className="k-h2 mt-3">
                {heading}
              </h2>
            </Reveal>
            <p className="k-body mt-3">{lead}</p>
          </div>
          <p className="k-small k-fleet-count">
            {total} photos
          </p>
        </div>

        <div className="k-fleet-grid">
          {FLEET_PHOTOS.map((photo, index) => (
            <figure key={photo.id} className="k-fleet-card">
              <button
                ref={(el) => {
                  triggerRefs.current[index] = el;
                }}
                type="button"
                className="k-fleet-card__btn"
                onClick={() => openAt(index)}
                aria-label={`View fleet photo ${index + 1} of ${total}: ${photo.alt}`}
              >
                <span className="k-fleet-card__frame">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    className="k-fleet-card__img"
                  />
                  <span className="k-fleet-card__zoom" aria-hidden="true">
                    <Maximize2 size={16} />
                  </span>
                </span>
              </button>
              <figcaption className="k-fleet-card__caption">
                {photo.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {activePhoto && activeIndex !== null ? (
        <div
          className="k-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Fleet photograph ${activeIndex + 1} of ${total}`}
          onClick={closeLightbox}
        >
          <div
            className="k-lightbox__dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="k-lightbox__topbar">
              <span className="k-lightbox__counter">
                {activeIndex + 1} / {total}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                className="k-lightbox__icon-btn"
                onClick={closeLightbox}
                aria-label="Close full-screen photo"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="k-lightbox__stage">
              <button
                type="button"
                className="k-lightbox__nav-btn k-lightbox__nav-btn--prev"
                onClick={showPrev}
                aria-label="Previous fleet photo"
              >
                <ChevronLeft size={24} aria-hidden="true" />
              </button>

              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                className="k-lightbox__img"
              />

              <button
                type="button"
                className="k-lightbox__nav-btn k-lightbox__nav-btn--next"
                onClick={showNext}
                aria-label="Next fleet photo"
              >
                <ChevronRight size={24} aria-hidden="true" />
              </button>
            </div>

            <p className="k-lightbox__caption">{activePhoto.alt}</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
