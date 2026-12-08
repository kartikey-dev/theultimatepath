import Image from "next/image";
import { CelestialOrbit } from "@/components/graphics/celestial-orbit";
import { TarotIllustration } from "@/components/graphics/tarot-illustration";
import { AestheticCardBackdrop } from "@/components/shared/aesthetic-card-backdrop";
import { SectionHeading } from "@/components/shared/section-heading";
import { COMMUNITY_GALLERY_ASSETS, getCardBackdrop } from "@/lib/assets";
import { ABOUT_CONTENT } from "@/lib/content";

export function ValuesGallery() {
  const { values } = ABOUT_CONTENT;
  const leadParagraphs = values.paragraphs.slice(0, 4);
  const storyParagraphs = values.paragraphs.slice(4);

  return (
    <section
      id="values"
      className="editorial-band editorial-band--forest editorial-band--celestial"
    >
      <CelestialOrbit tone="night" className="podcast-orbit" />
      <div className="container">
        <div className="split-band split-band--center">
          <div className="values-lead-column prose-column">
            <SectionHeading eyebrow={values.eyebrow} heading={values.heading} />
            {leadParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <TarotIllustration
              variant="botanical"
              className="section-illustration"
            />
          </div>

          <div className="surface-card surface-card--aesthetic values-story-card">
            <AestheticCardBackdrop backdrop={getCardBackdrop(0)} />
            <div className="aesthetic-card__body prose-column">
              {storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="community-signature">{values.signature}</p>
            </div>
          </div>
        </div>

        <div className="photo-gallery-grid photo-gallery-grid--community-six">
          {COMMUNITY_GALLERY_ASSETS.map((asset, idx) => (
            <figure
              key={asset.id}
              className="surface-card photo-card surface-card--aesthetic"
            >
              <AestheticCardBackdrop backdrop={getCardBackdrop(idx + 1)} />
              <div className="aesthetic-card__body photo-card__body">
                <div className="photo-card__media photo-card__media--portrait">
                  <Image
                    src={asset.src}
                    alt={asset.alt}
                    width={asset.width}
                    height={asset.height}
                    loading="lazy"
                    sizes="(max-width: 620px) 92vw, (max-width: 900px) 46vw, 240px"
                  />
                </div>
                <figcaption className="photo-card__caption">
                  {asset.caption ?? asset.alt}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
