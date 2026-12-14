import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: `Terms of Use | ${SITE_CONFIG.brandShown}`,
  description:
    "Terms governing the use of the Kairo Tours website and travel enquiry service.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <section className="k-page-top k-bg-alt">
        <div className="k-container">
          <p className="k-eyebrow">Legal</p>
          <h1 className="k-display-l mt-3">Terms of use</h1>
          <p className="k-small mt-4">
            {SITE_CONFIG.brandRegistered} (trading as {SITE_CONFIG.brandShown})
          </p>
        </div>
      </section>

      <section className="k-section-tight k-bg-base">
        <div className="k-container">
          <div className="k-prose">
            <h2>1. Enquiry channel only</h2>
            <p>
              This website presents the travel services and destinations offered by {SITE_CONFIG.brandShown} and lets visitors send trip enquiries. Sending an enquiry does not create a confirmed booking or contract.
            </p>

            <h2>2. Quotes and availability</h2>
            <p>
              All prices are quoted on request based on your dates, route and group size. Dates, vehicles and itineraries are confirmed directly with you by {SITE_CONFIG.approverName} after your enquiry.
            </p>

            <h2>3. Direct payment</h2>
            <p>
              No payments, deposits or card details are taken through this website. Any agreed payment is settled directly with {SITE_CONFIG.brandRegistered}.
            </p>

            <h2>4. Cancellation and changes</h2>
            <p>
              Written cancellation and reschedule terms are currently being finalised. Please review our{" "}
              <Link href="/cancellation" className="k-inline-link">
                cancellation notice
              </Link>{" "}
              and ask for the applicable terms before confirming any trip.
            </p>

            <h2>5. Contact</h2>
            <p>
              Registered office: {SITE_CONFIG.address} · {SITE_CONFIG.registration}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
