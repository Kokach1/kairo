import React from "react";
import { SITE_CONFIG } from "@/config/site";
import { hasAnalyticsConfigured } from "@/lib/analytics";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: `Cookie Notice | ${SITE_CONFIG.brandShown}`,
  description:
    "How browser storage and optional analytics tags work on the Kairo Tours website.",
  path: "/cookies",
});

export default function CookiesPage() {
  const analyticsActive = hasAnalyticsConfigured();

  return (
    <>
      <section className="k-page-top k-bg-alt">
        <div className="k-container">
          <p className="k-eyebrow">Legal</p>
          <h1 className="k-display-l mt-3">Cookie notice</h1>
          <p className="k-small mt-4">{SITE_CONFIG.brandRegistered}</p>
        </div>
      </section>

      <section className="k-section-tight k-bg-base">
        <div className="k-container">
          <div className="k-prose">
            <h2>1. Essential browser storage</h2>
            <p>
              Our two-stage trip planner stores your stage-one selections temporarily in your browser&apos;s session storage so refreshing the page does not erase your answers. This storage stays on your device and is cleared automatically once your enquiry is sent or when you close the browser tab.
            </p>

            <h2>2. Analytics and conversion measurement</h2>
            {analyticsActive ? (
              <p>
                This site uses Google Analytics 4 and Google Ads conversion tags to understand visits and confirm when an enquiry is completed. We do not use third-party advertising networks, session recorders or heatmaps.
              </p>
            ) : (
              <p>
                Analytics and advertising measurement tags are currently not active on this site. When enabled by {SITE_CONFIG.brandShown}, only Google Analytics 4 and Google Ads conversion measurement are used to count visits and completed enquiries. No session recorders, heatmaps or third-party ad pixels are used.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
