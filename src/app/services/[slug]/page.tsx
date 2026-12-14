import React from "react";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import {
  ENQUIRY_REASSURANCE,
  SERVICES,
  getServiceBySlug,
} from "@/content/data";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { CurtainMedia } from "@/components/motion/CurtainMedia";
import Reveal from "@/components/motion/Reveal";
import { ResponsivePicture } from "@/components/ui/ResponsivePicture";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <section className="k-page-top k-bg-alt">
        <div className="k-container">
          <p className="k-eyebrow flex items-center gap-2">
            <ServiceIcon name={service.icon} size={14} />
            <span>Service</span>
          </p>
          <h1 className="k-display-l mt-3">{service.name}</h1>
          <p className="k-body-lg mt-4">{service.oneLine}</p>
        </div>
      </section>

      <section className="k-section k-bg-base">
        <div className="k-container k-split">
          <Reveal>
            <p className="k-eyebrow">What to expect</p>
            <h2 className="k-h2 mt-3">Straightforward travel from Trivandrum</h2>
            <div className="mt-5 space-y-4">
              {service.body.map((paragraph, idx) => (
                <p key={idx} className="k-body">
                  {paragraph}
                </p>
              ))}
              <p className="k-body">
                <strong>Who it is for:</strong> {service.whoItIsFor}
              </p>
            </div>
            <p className="k-small mt-6">Price on request · Confirmed after enquiry</p>
          </Reveal>

          <div className="k-split__media">
            <CurtainMedia className="k-split__aspect k-split__aspect--3x2">
              <ResponsivePicture
                asset={service.image}
                sizes="(min-width: 1024px) 44vw, 92vw"
                imgClassName="k-split__img"
              />
            </CurtainMedia>
          </div>
        </div>
      </section>

      <section className="k-section k-section-deep k-on-dark">
        <div className="k-container k-closing-grid">
          <Reveal>
            <p className="k-eyebrow k-on-dark">Enquire</p>
            <h2 className="k-display-l mt-3">Ask about {service.name.toLowerCase()}</h2>
            <p className="k-lead mt-4">
              Leave your pickup details, destination and preferred dates.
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
