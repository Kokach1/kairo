import React from "react";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { EnquiryWizard } from "@/components/sections/EnquiryWizard";

export const metadata = buildPageMetadata({
  title: `Plan Your Trip | ${SITE_CONFIG.brandShown}`,
  description:
    "Send your travel dates, destination and passenger count to Kairo Tours in two quick steps. Reply within 3 hours during working hours.",
  path: "/plan-your-trip",
});

export default function PlanYourTripPage() {
  return (
    <section className="k-page-top k-bg-base">
      <div className="k-container">
        <EnquiryWizard />
      </div>
    </section>
  );
}
