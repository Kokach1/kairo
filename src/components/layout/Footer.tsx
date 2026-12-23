"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Instagram, Phone, Mail, MapPin, Clock } from "lucide-react";
import {
  SITE_CONFIG,
  getGoogleMapsHref,
  hasEmailConfig,
  hasPhone2Config,
  hasPhoneConfig,
} from "@/config/site";
import { DESTINATIONS, SERVICES } from "@/content/data";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { submitNewsletterEmail } from "@/lib/enquiryService";

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [showMobileBar, setShowMobileBar] = useState(false);

  const phoneReady = hasPhoneConfig();
  const phone2Ready = hasPhone2Config();
  const emailReady = hasEmailConfig();

  // Mobile CTA bar: appears once hero leaves view (or past 320px), hides when footer is in view
  useEffect(() => {
    if (typeof window === "undefined") return;
    const heroEl = document.querySelector("[data-kairo-hero]");
    const footerEl = footerRef.current;

    let pastHero = !heroEl;
    let footerVisible = false;

    const update = () => {
      setShowMobileBar(pastHero && !footerVisible);
    };

    const observers: IntersectionObserver[] = [];

    if (heroEl && "IntersectionObserver" in window) {
      const heroObs = new IntersectionObserver(
        ([entry]) => {
          pastHero = !entry.isIntersecting;
          update();
        },
        { threshold: 0.05 }
      );
      heroObs.observe(heroEl);
      observers.push(heroObs);
    } else {
      const onScroll = () => {
        pastHero = window.scrollY > 180;
        update();
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      observers.push({
        disconnect: () => window.removeEventListener("scroll", onScroll),
      } as unknown as IntersectionObserver);
    }

    if (footerEl && "IntersectionObserver" in window) {
      const footerObs = new IntersectionObserver(
        ([entry]) => {
          footerVisible = entry.isIntersecting;
          update();
        },
        { threshold: 0.02 }
      );
      footerObs.observe(footerEl);
      observers.push(footerObs);
    }

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setErrorMsg("Enter a valid email address.");
      return;
    }

    setStatus("submitting");
    const res = await submitNewsletterEmail(email);
    if (res.ok) {
      setStatus("done");
      setEmail("");
    } else {
      setStatus("error");
      setErrorMsg(res.error || "Unable to save right now.");
    }
  };

  return (
    <>
      <footer ref={footerRef} className="k-footer k-on-dark">
        <div className="k-container">
          {/* Newsletter Row */}
          <div className="k-footer__newsletter">
            <div>
              <h2 className="k-h2 k-footer__newsletter-heading">
                Seasonal route updates
              </h2>
            </div>

            <div className="k-footer__newsletter-form-wrap">
              {status === "done" ? (
                <p className="k-footer__newsletter-done" role="status">
                  <Check size={18} aria-hidden="true" />
                  <span>Thank you. Your email has been saved for route updates.</span>
                </p>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="k-footer__newsletter-form"
                  noValidate
                >
                  <div className="k-footer__newsletter-row">
                    <label htmlFor="kairo-footer-email" className="sr-only">
                      Your email
                    </label>
                    <input
                      id="kairo-footer-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="Your email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === "error") setStatus("idle");
                      }}
                      aria-invalid={status === "error" ? true : undefined}
                      aria-describedby={
                        status === "error" ? "kairo-footer-email-err" : undefined
                      }
                      className="k-footer__newsletter-input"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe for updates"
                      disabled={status === "submitting"}
                      className="k-footer__newsletter-btn"
                    >
                      <ArrowRight size={18} aria-hidden="true" />
                    </button>
                  </div>
                  {status === "error" && errorMsg ? (
                    <p
                      id="kairo-footer-email-err"
                      role="alert"
                      className="k-footer__newsletter-error"
                    >
                      {errorMsg}
                    </p>
                  ) : null}
                </form>
              )}
            </div>
          </div>

          <hr className="k-footer__divider" />

          {/* Main 4-column Row */}
          <div className="k-footer__main">
            {/* Brand Block */}
            <div className="k-footer__brand">
              <Link href="/" aria-label={`${SITE_CONFIG.brandShown} home`}>
                <Logo variant="footer" />
              </Link>
              <p className="k-footer__brand-copy">
                Cabs, airport transfers, pilgrimage trips and package tours from Trivandrum across South India.
              </p>
              <p className="k-footer__brand-copy k-footer__brand-copy--muted">
                {SITE_CONFIG.replyPromise}
              </p>
            </div>

            {/* Destinations & Services */}
            <div>
              <h3 className="k-footer__col-heading">Destinations</h3>
              <ul className="k-footer__links">
                {DESTINATIONS.map((d) => (
                  <li key={d.slug}>
                    <Link href={`/destinations/${d.slug}`}>{d.name}</Link>
                  </li>
                ))}
                <li>
                  <Link href="/destinations">All destinations</Link>
                </li>
                <li>
                  <Link href="/trips">Trips catalogue</Link>
                </li>
                <li>
                  <Link href="/services">All services</Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="k-footer__col-heading">Company</h3>
              <ul className="k-footer__links">
                <li>
                  <Link href="/about">About {SITE_CONFIG.brandShown}</Link>
                </li>
                <li>
                  <Link href="/plan-your-trip">Plan your trip</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
                {SERVICES.slice(0, 3).map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`}>{s.name}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h3 className="k-footer__col-heading">Contact</h3>
              <ul className="k-footer__contact-list">
                {phoneReady ? (
                  <li>
                    <div className="k-footer__phones">
                      <a href={`tel:${SITE_CONFIG.phoneTel}`} className="k-footer__contact-link">
                        <Phone size={15} aria-hidden="true" />
                        <span>{SITE_CONFIG.phoneDisplay}</span>
                      </a>
                      {phone2Ready ? (
                        <a href={`tel:${SITE_CONFIG.phoneTel2}`} className="k-footer__contact-link">
                          <Phone size={15} aria-hidden="true" />
                          <span>{SITE_CONFIG.phoneDisplay2}</span>
                        </a>
                      ) : null}
                    </div>
                  </li>
                ) : null}

                {emailReady ? (
                  <li>
                    <a href={`mailto:${SITE_CONFIG.email}`} className="k-footer__contact-link">
                      <Mail size={15} aria-hidden="true" />
                      <span>{SITE_CONFIG.email}</span>
                    </a>
                  </li>
                ) : null}

                <li className="k-footer__address">
                  <a
                    href={getGoogleMapsHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${SITE_CONFIG.address} in Google Maps`}
                    className="k-footer__contact-link"
                  >
                    <MapPin size={15} aria-hidden="true" className="k-footer__contact-icon" />
                    <span>{SITE_CONFIG.address}</span>
                  </a>
                </li>

                {SITE_CONFIG.openingHours ? (
                  <li className="k-footer__address">
                    <Clock size={15} aria-hidden="true" className="k-footer__contact-icon" />
                    <span>{SITE_CONFIG.openingHours}</span>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>

          {/* Social Row (renders only when configured) */}
          {SITE_CONFIG.socialLinks.length > 0 ? (
            <div className="k-footer__social">
              {SITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${SITE_CONFIG.brandShown} on ${social.name}`}
                  className="k-footer__social-btn"
                >
                  <Instagram size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : null}

          {/* Legal Row */}
          <div className="k-footer__legal">
            <div className="k-footer__legal-meta">
              <span>© {new Date().getFullYear()} {SITE_CONFIG.brandRegistered}</span>
              <span aria-hidden="true">·</span>
              <span>{SITE_CONFIG.registration}</span>
            </div>
            <nav aria-label="Legal navigation" className="k-footer__legal-links">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/cookies">Cookies</Link>
              <Link href="/cancellation">Cancellation</Link>
            </nav>
          </div>
        </div>
      </footer>

      {/* Mobile sticky CTA bar (below 768px) */}
      <div
        className={`k-mobile-cta ${showMobileBar ? "is-visible" : ""}`}
        aria-hidden={!showMobileBar}
      >
        <Button
          href="/plan-your-trip"
          variant="primary"
          size="md"
          trailingArrow
          className="w-full"
          tabIndex={showMobileBar ? 0 : -1}
        >
          Plan your trip
        </Button>
      </div>
    </>
  );
}
