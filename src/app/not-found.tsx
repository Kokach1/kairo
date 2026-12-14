import React from "react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="k-page-top k-section k-bg-alt">
      <div className="k-container">
        <p className="k-eyebrow">404</p>
        <h1 className="k-display-l mt-3">Page not found</h1>
        <p className="k-lead mt-4">
          The page you asked for is not here. You can return home or reach us directly.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/" variant="primary" size="md" trailingArrow>
            Back to home
          </Button>
          <Button href="/contact" variant="secondary" size="md">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  );
}
