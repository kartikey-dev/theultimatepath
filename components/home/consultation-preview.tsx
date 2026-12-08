import Link from "next/link";
import { ArcanaEmblem } from "@/components/graphics/arcana-emblem";
import { AestheticCardBackdrop } from "@/components/shared/aesthetic-card-backdrop";
import { SectionHeading } from "@/components/shared/section-heading";
import { getCardBackdrop } from "@/lib/assets";
import { HOME_CONTENT } from "@/lib/content";

const CARD_VARIANTS = ["star", "moon", "sun"] as const;

export function ConsultationPreview() {
  const { consultations } = HOME_CONTENT;

  return (
    <section className="editorial-band">
      <div className="container consultation-preview__content">
        <div className="band-header">
          <SectionHeading
            eyebrow={consultations.eyebrow}
            heading={consultations.heading}
            lead={consultations.lead}
          />
          <Link href="/consultations" className="inline-link band-header__link">
            {consultations.ctaLabel} <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="card-grid card-grid--three">
          {consultations.items.map((item, idx) => {
            const backdrop = getCardBackdrop(idx);
            return (
              <article
                key={item.title}
                className="surface-card surface-card--aesthetic"
              >
                <AestheticCardBackdrop backdrop={backdrop} />
                <div className="consultation-card__body aesthetic-card__body">
                  <div className="surface-card__top surface-card__top--end">
                    <ArcanaEmblem variant={CARD_VARIANTS[idx % CARD_VARIANTS.length]} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <p className="surface-card__meta">{item.suitableFor}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
