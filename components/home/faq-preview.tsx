import Link from "next/link";
import { CelestialOrbit } from "@/components/graphics/celestial-orbit";
import { AestheticCardBackdrop } from "@/components/shared/aesthetic-card-backdrop";
import { SectionHeading } from "@/components/shared/section-heading";
import { getCardBackdrop } from "@/lib/assets";
import { HOME_CONTENT } from "@/lib/content";

export function FaqPreviewSection() {
  const { faq } = HOME_CONTENT;

  return (
    <section className="editorial-band editorial-band--forest editorial-band--celestial">
      <CelestialOrbit tone="night" className="podcast-orbit" />
      <div className="container split-band">
        <div>
          <SectionHeading eyebrow={faq.eyebrow} heading={faq.heading} />
          <p>
            <Link href={faq.ctaHref} className="inline-link">
              {faq.ctaLabel} <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>

        <div className="faq-list">
          {faq.items.map((item, idx) => (
            <details
              key={item.question}
              className="faq-item faq-item--aesthetic surface-card--aesthetic"
            >
              <summary className="faq-item__summary">{item.question}</summary>
              <AestheticCardBackdrop backdrop={getCardBackdrop(idx + 5)} />
              <div className="faq-item__body aesthetic-card__body">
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
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
