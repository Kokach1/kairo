import React from "react";
import { Check } from "lucide-react";
import {
  ABOUT_PARAGRAPHS,
  ENQUIRY_REASSURANCE,
  STATS,
} from "@/content/data";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { StatRow } from "@/components/motion/Counter";
import { CurtainMedia } from "@/components/motion/CurtainMedia";
import Reveal from "@/components/motion/Reveal";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { ResponsivePicture } from "@/components/ui/ResponsivePicture";

export const metadata = buildPageMetadata({
  title: `About | ${SITE_CONFIG.brandShown}`,
  description:
    "Two years of trusted service in cabs and travels from Trivandrum across Kerala and Tamil Nadu. Registered with JTDA Trivandrum.",
  path: "/about",
});

const ABOUT_IMAGE = {
  basePath: "/images/about/kairo-about-valley-4x5",
  alt: "Green tea estates and misty hills in Munnar, Kerala",
  width: 1200,
  height: 1500,
  ratio: "4:5" as const,
};

export default function AboutPage() {
  return (
    <>
      {/* Opening Approved Paragraph (R03 verbatim) */}
      <section className="k-page-top k-bg-alt">
        <div className="k-container">
          <p className="k-eyebrow">About {SITE_CONFIG.brandShown}</p>
          <h1 className="k-display-l mt-3">Two years of steady service</h1>

          <div className="mt-8 space-y-5">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p key={index} className="k-body-lg">
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="k-page-facts">
            <div className="k-page-facts__item">
              <dt>Registered name</dt>
              <dd>{SITE_CONFIG.brandRegistered}</dd>
            </div>
            <div className="k-page-facts__item">
              <dt>Registration</dt>
              <dd>{SITE_CONFIG.registration}</dd>
            </div>
            <div className="k-page-facts__item">
              <dt>Base</dt>
              <dd>{SITE_CONFIG.address}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Stat Band */}
      <section className="k-section k-section-inverse k-on-dark" aria-label="Service overview figures">
        <div className="k-container">
          <StatRow stats={STATS} />
        </div>
      </section>

      {/* Editorial Split */}
      <section className="k-section k-bg-base">
        <div className="k-container k-split">
          <Reveal>
            <p className="k-eyebrow">How we quote</p>
            <h2 className="k-h2 mt-3">Direct answers, clear pricing</h2>
            <p className="k-body mt-5">
              Every enquiry goes directly to {SITE_CONFIG.approverName}. Once we know your route, dates and group size, we quote directly—with no online payment step and no charges added later.
            </p>
            <p className="k-small mt-4">{SITE_CONFIG.replyPromise}</p>
          </Reveal>

          <div className="k-split__media">
            <CurtainMedia className="k-split__aspect">
              <ResponsivePicture
                asset={ABOUT_IMAGE}
                sizes="(min-width: 1024px) 44vw, 92vw"
                imgClassName="k-split__img"
              />
            </CurtainMedia>
          </div>
        </div>
      </section>

      {/* Closing Invitation */}
      <section className="k-section k-section-deep k-on-dark">
        <div className="k-container k-closing-grid">
          <Reveal>
            <p className="k-eyebrow k-on-dark">Enquire</p>
            <h2 className="k-display-l mt-3">Plan your next trip</h2>
            <p className="k-lead mt-4">
              Tell us where you need to go and when.
            </p>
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
