"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FaqItem } from "@/content/types";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!items.length) return null;

  return (
    <div className="k-accordion">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        const panelId = `kairo-faq-panel-${idx}`;
        const triggerId = `kairo-faq-trigger-${idx}`;

        return (
          <div key={item.question} className="k-accordion__item">
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="k-accordion__trigger"
            >
              <span>{item.question}</span>
              <ChevronDown
                size={20}
                aria-hidden="true"
                className={`k-accordion__chevron ${isOpen ? "is-open" : ""}`}
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={`k-accordion__panel ${isOpen ? "is-open" : ""}`}
            >
              <div className="k-accordion__panel-inner">
                <p className="k-body k-accordion__answer">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
