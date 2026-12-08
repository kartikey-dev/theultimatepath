import Image from "next/image";
import { CelestialOrbit } from "@/components/graphics/celestial-orbit";
import { AestheticCardBackdrop } from "@/components/shared/aesthetic-card-backdrop";
import { SectionHeading } from "@/components/shared/section-heading";
import { getCardBackdrop } from "@/lib/assets";
import { TAROT_GUIDE } from "@/lib/tarot-guide";

export function TarotShowcaseSection() {
  return (
    <section
      id="tarot-cards"
      className="editorial-band editorial-band--forest editorial-band--celestial"
    >
      <CelestialOrbit tone="night" className="podcast-orbit" />
      <div className="container">
        <div className="tarot-help__grid">
          <div>
            <SectionHeading
              eyebrow={TAROT_GUIDE.eyebrow}
              heading={TAROT_GUIDE.heading}
            />
            <div className="prose-column tarot-showcase__prose">
              {TAROT_GUIDE.introParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <figure className="portrait-frame tarot-help__figure">
              <Image
                src={TAROT_GUIDE.image.src}
                alt={TAROT_GUIDE.image.alt}
                width={TAROT_GUIDE.image.width}
                height={TAROT_GUIDE.image.height}
                loading="lazy"
                sizes="(max-width: 900px) 92vw, 520px"
              />
              <figcaption className="portrait-frame__caption">
                {TAROT_GUIDE.image.caption}
              </figcaption>
            </figure>
          </div>

          <div className="tarot-help__details">
            <div className="tarot-reading-panel surface-card--aesthetic">
              <AestheticCardBackdrop backdrop={getCardBackdrop(0)} />
              <div className="aesthetic-card__body">
                <h3>{TAROT_GUIDE.benefitsHeading}</h3>
                <ul className="tarot-benefits-list">
                  {TAROT_GUIDE.benefits.map((benefit) => (
                    <li key={benefit.label}>
                      <strong>{benefit.label}:</strong> {benefit.description}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="tarot-reading-panel surface-card--aesthetic">
              <AestheticCardBackdrop backdrop={getCardBackdrop(2)} />
              <div className="aesthetic-card__body">
                <h3>{TAROT_GUIDE.guidanceNotFate.heading}</h3>
                {TAROT_GUIDE.guidanceNotFate.paragraphs.map((para) => (
                  <p key={para} className="tarot-reading-panel__impact">
                    {para}
                  </p>
                ))}
              </div>
            </div>

            <div className="tarot-reading-panel surface-card--aesthetic">
              <AestheticCardBackdrop backdrop={getCardBackdrop(3)} />
              <div className="aesthetic-card__body">
                <h3>{TAROT_GUIDE.journeyWithin.heading}</h3>
                {TAROT_GUIDE.journeyWithin.paragraphs.map((para) => (
                  <p key={para} className="tarot-reading-panel__impact">
                    {para}
                  </p>
                ))}
                <p className="tarot-reading-panel__question">
                  <span>{TAROT_GUIDE.journeyWithin.closingLine}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
