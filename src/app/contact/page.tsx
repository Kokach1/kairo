import React from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  SITE_CONFIG,
  getGoogleMapsHref,
  getWhatsAppHref,
  hasEmailConfig,
  hasPhone2Config,
  hasPhoneConfig,
} from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { Button } from "@/components/ui/Button";
import { TravelAgencyJsonLd } from "@/components/seo/JsonLd";

export const metadata = buildPageMetadata({
  title: `Contact | ${SITE_CONFIG.brandShown}`,
  description:
    "Contact Kairo Tours in Karyavattom, Kazhakkoottam, Trivandrum for cabs, airport transfers and tour packages across South India.",
  path: "/contact",
});

export default function ContactPage() {
  const phoneReady = hasPhoneConfig();
  const phone2Ready = hasPhone2Config();
  const emailReady = hasEmailConfig();
  const whatsappHref = getWhatsAppHref();

  return (
    <>
      <TravelAgencyJsonLd />

      <section className="k-page-top k-bg-alt">
        <div className="k-container">
          <p className="k-eyebrow">Contact</p>
          <h1 className="k-display-l mt-3">Talk to {SITE_CONFIG.brandShown}</h1>
          <p className="k-body mt-4">
            Send your enquiry below or reach {SITE_CONFIG.approverName} directly. {SITE_CONFIG.replyPromise}
          </p>
        </div>
      </section>

      <section className="k-section-tight k-bg-base">
        <div className="k-container k-contact-grid">
          <div className="space-y-6">
            <div className="k-contact-card">
              <p className="k-eyebrow">Office address</p>
              <h2 className="k-h3 mt-2">{SITE_CONFIG.brandRegistered}</h2>

              <ul className="mt-5 space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin size={18} aria-hidden="true" className="mt-1 shrink-0 text-green-600" />
                  <a
                    href={getGoogleMapsHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="k-inline-link"
                  >
                    {SITE_CONFIG.address}
                  </a>
                </li>

                {phoneReady ? (
                  <li className="flex items-start gap-3">
                    <Phone size={18} aria-hidden="true" className="mt-1 shrink-0 text-green-600" />
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <a href={`tel:${SITE_CONFIG.phoneTel}`} className="k-inline-link">
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                      {phone2Ready ? (
                        <a href={`tel:${SITE_CONFIG.phoneTel2}`} className="k-inline-link">
                          {SITE_CONFIG.phoneDisplay2}
                        </a>
                      ) : null}
                    </div>
                  </li>
                ) : null}

                {emailReady ? (
                  <li className="flex items-center gap-3">
                    <Mail size={18} aria-hidden="true" className="shrink-0 text-green-600" />
                    <a href={`mailto:${SITE_CONFIG.email}`} className="k-inline-link">
                      {SITE_CONFIG.email}
                    </a>
                  </li>
                ) : null}

                {SITE_CONFIG.openingHours ? (
                  <li className="flex items-center gap-3">
                    <Clock size={18} aria-hidden="true" className="shrink-0 text-green-600" />
                    <span className="k-body">{SITE_CONFIG.openingHours}</span>
                  </li>
                ) : null}
              </ul>

              <p className="k-small mt-6">{SITE_CONFIG.replyPromise}</p>

              {whatsappHref ? (
                <div className="mt-6">
                  <Button
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="md"
                    trailingArrow
                  >
                    Message on WhatsApp
                  </Button>
                </div>
              ) : null}
            </div>
          </div>

          <div className="k-contact-card">
            <h2 className="k-h3 mb-6">Send an enquiry</h2>
            <EnquiryForm formName="single-step" />
          </div>
        </div>
      </section>
    </>
  );
}
