"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X, ArrowRight } from "lucide-react";
import { SITE_CONFIG, hasPhone2Config, hasPhoneConfig } from "@/config/site";
import { DESTINATIONS, SERVICES } from "@/content/data";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

type PanelKey = "destinations" | "services" | null;

export function SplitNavigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openPanel, setOpenPanel] = useState<PanelKey>(null);
  const [hoveredDest, setHoveredDest] = useState<string>(DESTINATIONS[0].slug);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const destTriggerRef = useRef<HTMLButtonElement | null>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const phoneReady = hasPhoneConfig();
  const phone2Ready = hasPhone2Config();

  // Close panels and drawer on route change
  useEffect(() => {
    setOpenPanel(null);
    setDrawerOpen(false);
  }, [pathname]);

  // Body scroll lock when mobile drawer is open
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (drawerOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [drawerOpen]);

  // Focus trap for mobile drawer
  useEffect(() => {
    if (!drawerOpen || !drawerRef.current) return;
    const container = drawerRef.current;
    const focusables = container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    first?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  // Escape closes mega panel and returns focus to trigger
  useEffect(() => {
    if (!openPanel) return;
    const activeTrigger =
      openPanel === "destinations" ? destTriggerRef.current : servicesTriggerRef.current;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPanel(null);
        activeTrigger?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [openPanel]);

  // Header scroll behaviour (13-header-scroll-behaviour.md): passive + rAF + 8px delta
  useEffect(() => {
    if (typeof window === "undefined") return;
    let anchorY = window.scrollY;
    let ticking = false;

    const evaluate = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 40);

      const focusInside = headerRef.current?.contains(document.activeElement);
      const isFormFocused =
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement ||
        document.activeElement instanceof HTMLSelectElement;

      if (openPanel || drawerOpen || focusInside || isFormFocused || y <= 320) {
        setHidden(false);
        anchorY = y;
        return;
      }

      const delta = y - anchorY;
      if (delta > 8) {
        setHidden(true);
        anchorY = y;
      } else if (delta < -8) {
        setHidden(false);
        anchorY = y;
      }
    };

    const onScroll = () => {
      if (openPanel) setOpenPanel(null);
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [openPanel, drawerOpen]);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenPanel(null);
    }, 150);
  }, [clearCloseTimer]);

  const handleOpen = useCallback(
    (panel: PanelKey) => {
      clearCloseTimer();
      setOpenPanel(panel);
    },
    [clearCloseTimer]
  );

  const activeDest =
    DESTINATIONS.find((d) => d.slug === hoveredDest) || DESTINATIONS[0];

  // Logo fallback rule: data-hero="false" keeps header solid white from pixel 0
  // so the dark-green original logo always sits on white with crisp contrast.
  const barClasses = [
    "k-header",
    "k-header--solid",
    scrolled ? "is-scrolled" : "",
    hidden ? "is-hidden" : "",
    openPanel ? "has-panel-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header
        ref={headerRef}
        data-hero="false"
        className={barClasses}
        onMouseLeave={scheduleClose}
      >
        <div className="k-header__inner">
          {/* Left Zone: Desktop Nav / Mobile Hamburger */}
          <div className="k-header__left">
            <button
              ref={menuButtonRef}
              type="button"
              className="k-btn k-btn--icon k-header__burger"
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              aria-expanded={drawerOpen}
              aria-controls="kairo-mobile-drawer"
              onClick={() => setDrawerOpen((v) => !v)}
            >
              {drawerOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <nav className="k-header__nav" aria-label="Main navigation">
              <ul className="k-header__nav-list">
                <li>
                  <button
                    ref={destTriggerRef}
                    type="button"
                    aria-expanded={openPanel === "destinations"}
                    aria-controls="kairo-mega-panel"
                    className={`k-header__link k-nav-link ${
                      openPanel === "destinations" ? "is-open" : ""
                    } ${openPanel && openPanel !== "destinations" ? "is-dimmed" : ""} ${
                      pathname.startsWith("/destinations") ? "is-active" : ""
                    }`}
                    onMouseEnter={() => handleOpen("destinations")}
                    onClick={() =>
                      setOpenPanel((p) => (p === "destinations" ? null : "destinations"))
                    }
                  >
                    <span>Destinations</span>
                    <ChevronDown size={14} aria-hidden="true" className="k-header__chevron" />
                  </button>
                </li>
                <li>
                  <button
                    ref={servicesTriggerRef}
                    type="button"
                    aria-expanded={openPanel === "services"}
                    aria-controls="kairo-mega-panel"
                    className={`k-header__link k-nav-link ${
                      openPanel === "services" ? "is-open" : ""
                    } ${openPanel && openPanel !== "services" ? "is-dimmed" : ""} ${
                      pathname.startsWith("/services") ? "is-active" : ""
                    }`}
                    onMouseEnter={() => handleOpen("services")}
                    onClick={() =>
                      setOpenPanel((p) => (p === "services" ? null : "services"))
                    }
                  >
                    <span>Services</span>
                    <ChevronDown size={14} aria-hidden="true" className="k-header__chevron" />
                  </button>
                </li>
                <li>
                  <Link
                    href="/about"
                    className={`k-header__link k-nav-link ${
                      openPanel ? "is-dimmed" : ""
                    } ${pathname === "/about" ? "is-active" : ""}`}
                    aria-current={pathname === "/about" ? "page" : undefined}
                    onMouseEnter={scheduleClose}
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className={`k-header__link k-nav-link ${
                      openPanel ? "is-dimmed" : ""
                    } ${pathname === "/contact" ? "is-active" : ""}`}
                    aria-current={pathname === "/contact" ? "page" : undefined}
                    onMouseEnter={scheduleClose}
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Centre Zone: Wordmark */}
          <div className="k-header__center">
            <Link
              href="/"
              aria-label={`${SITE_CONFIG.brandShown} home`}
              className="k-header__logo-link"
            >
              <Logo variant="header" />
            </Link>
          </div>

          {/* Right Zone: Quiet phone / Talk to us + Primary button */}
          <div className="k-header__right">
            {phoneReady ? (
              <div className="k-header__phones">
                <a
                  href={`tel:${SITE_CONFIG.phoneTel}`}
                  className="k-header__phone k-nav-link"
                >
                  <Phone size={15} aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
                {phone2Ready ? (
                  <a
                    href={`tel:${SITE_CONFIG.phoneTel2}`}
                    className="k-header__phone k-nav-link"
                  >
                    <Phone size={15} aria-hidden="true" />
                    <span>{SITE_CONFIG.phoneDisplay2}</span>
                  </a>
                ) : null}
              </div>
            ) : (
              <Link href="/contact" className="k-header__phone k-nav-link">
                Talk to us
              </Link>
            )}

            <Button
              href="/plan-your-trip"
              variant="primary"
              size="sm"
              className="k-header__cta"
            >
              <span className="k-header__cta-label">Plan your trip</span>
              <span className="k-header__cta-icon" aria-hidden="true">
                <ArrowRight size={18} />
              </span>
            </Button>
          </div>
        </div>

        {/* Two-stage Mega Panel */}
        <div
          id="kairo-mega-panel"
          className={`k-mega-panel ${openPanel ? "is-open" : ""}`}
          aria-hidden={!openPanel}
          onMouseEnter={clearCloseTimer}
          onMouseLeave={scheduleClose}
        >
          <div className="k-mega-panel__inner">
            {openPanel === "destinations" ? (
              <div className="k-mega-panel__grid">
                <div className="k-mega-panel__col">
                  <p className="k-eyebrow">Where we operate</p>
                  <ul className="k-mega-panel__list">
                    {DESTINATIONS.map((dest) => (
                      <li key={dest.slug}>
                        <Link
                          href={`/destinations/${dest.slug}`}
                          className={`k-mega-panel__item ${
                            hoveredDest === dest.slug ? "is-selected" : ""
                          }`}
                          onMouseEnter={() => setHoveredDest(dest.slug)}
                          onFocus={() => setHoveredDest(dest.slug)}
                          onClick={() => setOpenPanel(null)}
                        >
                          <span>{dest.name}</span>
                          <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        href="/destinations"
                        className="k-mega-panel__all"
                        onClick={() => setOpenPanel(null)}
                      >
                        All destinations
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Second column expands from 0 to 320px */}
                <div className={`k-mega-panel__expand ${hoveredDest ? "is-expanded" : ""}`}>
                  <p className="k-eyebrow">{activeDest.name}</p>
                  <p className="k-small mt-3">{activeDest.shortLine}</p>
                  <ul className="k-mega-panel__sublinks">
                    {SERVICES.slice(0, 4).map((srv) => (
                      <li key={srv.slug}>
                        <Link
                          href={`/services/${srv.slug}`}
                          onClick={() => setOpenPanel(null)}
                        >
                          {srv.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="k-mega-panel__feature">
                  <p className="k-eyebrow">Direct enquiry</p>
                  <p className="k-h4 mt-2">Not sure which route fits?</p>
                  <p className="k-small mt-2">{SITE_CONFIG.replyPromise}</p>
                  <div className="mt-4">
                    <Button
                      href="/plan-your-trip"
                      variant="secondary"
                      size="sm"
                      trailingArrow
                      onClick={() => setOpenPanel(null)}
                    >
                      Plan your trip
                    </Button>
                  </div>
                </div>
              </div>
            ) : openPanel === "services" ? (
              <div className="k-mega-panel__grid k-mega-panel__grid--services">
                <div className="k-mega-panel__services-list">
                  <p className="k-eyebrow">Six service lines</p>
                  <div className="k-mega-panel__services-cols">
                    {SERVICES.map((srv) => (
                      <Link
                        key={srv.slug}
                        href={`/services/${srv.slug}`}
                        className="k-mega-panel__service-link"
                        onClick={() => setOpenPanel(null)}
                      >
                        <span className="k-mega-panel__service-title">{srv.name}</span>
                        <span className="k-small">{srv.oneLine}</span>
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="k-mega-panel__feature">
                  <p className="k-eyebrow">All trips & services</p>
                  <p className="k-h4 mt-2">Browse by destination or service</p>
                  <div className="mt-4">
                    <Button
                      href="/trips"
                      variant="secondary"
                      size="sm"
                      trailingArrow
                      onClick={() => setOpenPanel(null)}
                    >
                      Browse catalogue
                    </Button>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </header>

      {/* Backdrop behind mega panel */}
      {openPanel ? (
        <div
          className="k-header-backdrop"
          aria-hidden="true"
          onClick={() => setOpenPanel(null)}
        />
      ) : null}

      {/* Mobile full-screen navigation drawer */}
      <div
        id="kairo-mobile-drawer"
        ref={drawerRef}
        className={`k-drawer ${drawerOpen ? "is-open" : ""}`}
        aria-hidden={!drawerOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <div className="k-drawer__body">
          <nav aria-label="Mobile navigation">
            <ul className="k-drawer__list">
              <li>
                <Link href="/destinations" onClick={() => setDrawerOpen(false)}>
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/services" onClick={() => setDrawerOpen(false)}>
                  Services
                </Link>
              </li>
              <li>
                <Link href="/trips" onClick={() => setDrawerOpen(false)}>
                  Trips & catalogue
                </Link>
              </li>
              <li>
                <Link href="/about" onClick={() => setDrawerOpen(false)}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" onClick={() => setDrawerOpen(false)}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="k-drawer__meta">
            {phoneReady ? (
              <a href={`tel:${SITE_CONFIG.phoneTel}`} className="k-drawer__phone">
                <Phone size={18} aria-hidden="true" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
            ) : null}
            {phone2Ready ? (
              <a href={`tel:${SITE_CONFIG.phoneTel2}`} className="k-drawer__phone">
                <Phone size={18} aria-hidden="true" />
                <span>{SITE_CONFIG.phoneDisplay2}</span>
              </a>
            ) : null}
            <p className="k-small">{SITE_CONFIG.replyPromise}</p>
          </div>
        </div>

        <div className="k-drawer__footer">
          <Button
            href="/plan-your-trip"
            variant="primary"
            size="lg"
            trailingArrow
            className="w-full"
            onClick={() => setDrawerOpen(false)}
          >
            Plan your trip
          </Button>
        </div>
      </div>
    </>
  );
}
