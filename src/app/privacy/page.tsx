import React from "react";
import Link from "next/link";
import { SITE_CONFIG, hasEmailConfig, hasPhoneConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: `Privacy Policy | ${SITE_CONFIG.brandShown}`,
  description:
    "How Kairo Tours (Kairo Expedition) handles enquiry details, contact information and data removal requests.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <section className="k-page-top k-bg-alt">
        <div className="k-container">
          <p className="k-eyebrow">Legal</p>
          <h1 className="k-display-l mt-3">Privacy policy</h1>
          <p className="k-small mt-4">
            Published for {SITE_CONFIG.brandRegistered} (trading as {SITE_CONFIG.brandShown}) · {SITE_CONFIG.registration}
          </p>
        </div>
      </section>

      <section className="k-section-tight k-bg-base">
        <div className="k-container">
          <div className="k-prose">
            <h2>1. Who collects your information</h2>
            <p>
              This website is operated by {SITE_CONFIG.brandRegistered} ({SITE_CONFIG.brandShown}), located at {SITE_CONFIG.address}. Enquiries are reviewed by {SITE_CONFIG.approverName}.
            </p>

            <h2>2. What the enquiry forms collect</h2>
            <p>
              When you submit an enquiry or use the trip planner, we collect only the details you provide: your name, phone number, email address, chosen destination, optional travel dates and flexibility, number of adults and children, and any message you add, along with the page path and referral source of your visit.
            </p>
            <p>
              If you submit your email address in the footer updates box, we store only your email address and the page path.
            </p>

            <h2>3. No passport or ID copies collected</h2>
            <p>
              We do not collect, request or store passport numbers, passport scans, Aadhaar cards or identity documents anywhere on this website. Our enquiry endpoint accepts only the enquiry fields listed above and rejects unexpected fields.
            </p>

            <h2>4. Where your enquiry is stored and how it is used</h2>
            <p>
              Submitted enquiries are stored securely in our Firebase Firestore database so {SITE_CONFIG.approverName} can call you back or contact you with a quote. We do not send automated marketing emails or sell your details to third parties.
            </p>

            <h2>5. Requesting removal of your details</h2>
            <p>
              You may ask us to delete your enquiry details at any time by contacting {SITE_CONFIG.approverName} through our{" "}
              <Link href="/contact" className="k-inline-link">
                contact page
              </Link>
              {hasPhoneConfig() ? (
                <>
                  {" "}or by calling{" "}
                  <a href={`tel:${SITE_CONFIG.phoneTel}`} className="k-inline-link">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </>
              ) : null}
              {hasEmailConfig() ? (
                <>
                  {" "}or emailing{" "}
                  <a href={`mailto:${SITE_CONFIG.email}`} className="k-inline-link">
                    {SITE_CONFIG.email}
                  </a>
                </>
              ) : null}
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
