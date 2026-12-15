"use client";

import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";

interface DisplayHeadlineProps {
  eyebrow?: string;
  lineOne: string;
  lineTwo: string;
  body: string;
  ctaLabel?: string;
  ctaHref?: string;
  inverted?: boolean;
  sideBySide?: boolean;
}

/**
 * Oversized display statement block (components/03-display-headline.md).
 * Used at most once per page. Second line indented 7.5vw, rule scrubbed by scroll,
 * word-by-word reveal after document.fonts.ready.
 */
export function DisplayHeadline({
  eyebrow,
  lineOne,
  lineTwo,
  body,
  ctaLabel,
  ctaHref,
  inverted = false,
  sideBySide = true,
}: DisplayHeadlineProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(true);
  const [readyToSplit, setReadyToSplit] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      setReadyToSplit(true);
      setRevealed(true);
      return;
    }

    let cancelled = false;
    const armObserver = () => {
      if (cancelled) return;
      setReadyToSplit(true);
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.85) {
        setRevealed(true);
        return;
      }
      setRevealed(false);
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          setRevealed(true);
        },
        { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
      );
      observer.observe(el);
      return () => observer.disconnect();
    };

    let cleanupObserver: (() => void) | undefined;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        cleanupObserver = armObserver();
      });
    } else {
      cleanupObserver = armObserver();
    }

    return () => {
      cancelled = true;
      cleanupObserver?.();
    };
  }, []);

  const renderWords = (line: string, baseOffset: number) => {
    const words = line.split(" ");
    return words.map((word, i) => (
      <React.Fragment key={`${word}-${i}`}>
        <span className="k-statement__word-mask">
          <span
            className={`k-statement__word ${revealed ? "is-visible" : ""}`}
            style={{ ["--word-index" as string]: baseOffset + i }}
          >
            {word}
          </span>
        </span>
        {i < words.length - 1 ? " " : ""}
      </React.Fragment>
    ));
  };

  const words1Count = lineOne.split(" ").length;

  return (
    <section
      id="after-hero"
      ref={sectionRef}
      className={`k-section k-statement ${inverted ? "k-section-inverse k-on-dark" : "k-statement--light"}`}
    >
      <div className="k-container">
        {eyebrow ? (
          <p className={`k-eyebrow ${inverted ? "k-on-dark" : ""}`}>{eyebrow}</p>
        ) : null}

        <div className={sideBySide ? "k-statement__layout" : "k-statement__stack"}>
          <div className="k-statement__headline-col">
            <h2
              className={`k-display-xl k-statement__heading ${
                readyToSplit ? "is-ready" : ""
              }`}
            >
              <span className="k-statement__line">{renderWords(lineOne, 0)}</span>
              <span className="k-statement__line k-statement__line--indent">
                {renderWords(lineTwo, words1Count)}
              </span>
            </h2>
            <div
              data-rule="true"
              className={`k-display-rule ${inverted ? "k-display-rule--inverse" : ""}`}
              aria-hidden="true"
            />
          </div>

          <div className="k-statement__body-col">
            <p className="k-lead k-statement__lead">{body}</p>
            {ctaLabel && ctaHref ? (
              <div className="mt-6">
                <Button
                  href={ctaHref}
                  variant="text"
                  inverted={inverted}
                  trailingArrow
                >
                  {ctaLabel}
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
