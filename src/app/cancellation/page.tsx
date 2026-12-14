import React from "react";
import Link from "next/link";
import {
  SITE_CONFIG,
  getWhatsAppHref,
  hasPhoneConfig,
} from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/Button";

export const metadata = buildPageMetadata({
  title: `Cancellation & Refunds | ${SITE_CONFIG.brandShown}`,
  description:
    "Cancellation and reschedule enquiries for Kairo Tours (Kairo Expedition) in Trivandrum.",
  path: "/cancellation",
});

export default function CancellationPage() {
  const phoneReady = hasPhoneConfig();
  const whatsappHref = getWhatsAppHref();

  return (
    <>
      <section className="k-page-top k-bg-alt">
        <div className="k-container">
          <p className="k-eyebrow">Policy</p>
          <h1 className="k-display-l mt-3">Cancellation and refunds</h1>
          <p className="k-small mt-4">
            {SITE_CONFIG.brandRegistered} · {SITE_CONFIG.registration}
          </p>
        </div>
      </section>

      <section className="k-section-tight k-bg-base">
        <div className="k-container">
          <div className="k-prose">
            <p className="k-body-lg">
              Our written cancellation, refund and reschedule terms are currently being finalised.
            </p>
            <p>
              Before confirming any cab booking or tour package, please ask {SITE_CONFIG.approverName} directly about cancellation or date-change terms for your specific trip.
            </p>
            <p>{SITE_CONFIG.replyPromise}</p>

            <div className="mt-8 flex flex-wrap gap-4">
              {phoneReady ? (
                <Button href={`tel:${SITE_CONFIG.phoneTel}`} variant="primary" size="md">
                  Call {SITE_CONFIG.phoneDisplay}
                </Button>
              ) : null}

              {whatsappHref ? (
                <Button
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="md"
                  trailingArrow
                >
                  Ask on WhatsApp
                </Button>
              ) : null}

              <Button href="/contact" variant="secondary" size="md" trailingArrow>
                Ask via contact form
              </Button>
            </div>

            <p className="k-small mt-6">
              See also our{" "}
              <Link href="/terms" className="k-inline-link">
                terms of use
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="k-inline-link">
                privacy policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
