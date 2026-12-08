"use client";

import { useId, useState } from "react";
import { AestheticCardBackdrop } from "@/components/shared/aesthetic-card-backdrop";
import { getCardBackdrop } from "@/lib/assets";
import type { FaqItem } from "@/lib/content";

interface ConsultationFaqProps {
  items: readonly FaqItem[];
}

export function ConsultationFaq({ items }: ConsultationFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <div
      className="faq-accordion"
      role="region"
      aria-label="Consultation frequently asked questions"
    >
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${baseId}-panel-${idx}`;
        const buttonId = `${baseId}-btn-${idx}`;

        return (
          <div
            key={item.question}
            className="faq-accordion__item faq-accordion__item--aesthetic surface-card--aesthetic"
          >
            <AestheticCardBackdrop backdrop={getCardBackdrop(idx + 2)} />
            <div className="aesthetic-card__body faq-accordion__body">
              <h3 className="faq-accordion__heading">
                <button
                  id={buttonId}
                  type="button"
                  className="faq-accordion__trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span className="faq-accordion__symbol" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!isOpen}
                className="faq-accordion__panel"
              >
                <p>{item.answer}</p>
                {item.bulletsLead ? (
                  <p className="faq-item__bullets-lead">{item.bulletsLead}</p>
                ) : null}
                {item.bullets ? (
                  <ul className="editorial-list">
                    {item.bullets.map((bullet) => (
                      <li key={bullet.label}>
                        <strong>{bullet.label}:</strong> {bullet.description}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {item.closingNote ? (
                  <p className="faq-item__closing">{item.closingNote}</p>
                ) : null}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
