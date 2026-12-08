import Image from "next/image";
import Link from "next/link";
import { IntroVideoPlayer } from "@/components/about/intro-video-player";
import { StoryExpandable } from "@/components/about/story-expandable";
import { CelestialOrbit } from "@/components/graphics/celestial-orbit";
import { TarotIllustration } from "@/components/graphics/tarot-illustration";
import { AestheticCardBackdrop } from "@/components/shared/aesthetic-card-backdrop";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  ARCHANA_GALLERY_ASSETS,
  getCardBackdrop,
} from "@/lib/assets";
import { ABOUT_CONTENT } from "@/lib/content";
import { FEATURED_PODCAST } from "@/lib/media";

export function ArchanaStory() {
  return (
    <>
      <section className="editorial-band editorial-band--forest editorial-band--celestial">
        <CelestialOrbit tone="night" className="podcast-orbit" />
        <div className="container hero-editorial__grid about-story__grid">
          <div>
            <p className="eyebrow">{ABOUT_CONTENT.eyebrow}</p>
            <h1>{ABOUT_CONTENT.headline}</h1>
            <p className="about-story__subtitle">{ABOUT_CONTENT.subtitle}</p>
            <p className="hero-editorial__lead">{ABOUT_CONTENT.lead}</p>
            <StoryExpandable paragraphs={ABOUT_CONTENT.storyParagraphs} />
          </div>

          <div className="about-story__sticky">
            <IntroVideoPlayer />
          </div>
        </div>
      </section>

      <section className="editorial-band editorial-band--ivory">
        <div className="container">
          <SectionHeading
            eyebrow="Moments & Space"
            heading="In the consultation room and beyond."
            lead="Authentic photographs of Archana Mahajan in her reading space and personal moments."
          />
          <div className="photo-gallery-grid photo-gallery-grid--moments">
            {ARCHANA_GALLERY_ASSETS.map((asset, idx) => (
              <figure
                key={asset.id}
                className="surface-card photo-card surface-card--aesthetic"
              >
                <AestheticCardBackdrop backdrop={getCardBackdrop(idx + 3)} />
                <div className="aesthetic-card__body photo-card__body">
                  <div className="photo-card__media">
                    <Image
                      src={asset.src}
                      alt={asset.alt}
                      width={asset.width}
                      height={asset.height}
                      loading="lazy"
                      sizes="(max-width: 620px) 92vw, (max-width: 900px) 46vw, 480px"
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

      <section className="editorial-band editorial-band--forest editorial-band--celestial">
        <CelestialOrbit tone="night" className="podcast-orbit" />
        <div className="container">
          <SectionHeading
            eyebrow={ABOUT_CONTENT.approach.eyebrow}
            heading={ABOUT_CONTENT.approach.heading}
          />
          <div className="card-grid card-grid--three">
            {ABOUT_CONTENT.approach.principles.map((item, idx) => (
              <article
                key={item.title}
                className="surface-card surface-card--aesthetic"
              >
                <AestheticCardBackdrop backdrop={getCardBackdrop(idx)} />
                <div className="aesthetic-card__body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-band editorial-band--ivory">
        <div className="container split-band">
          <div>
            <SectionHeading
              eyebrow={ABOUT_CONTENT.publicVoice.eyebrow}
              heading={ABOUT_CONTENT.publicVoice.heading}
            />
            <TarotIllustration
              variant="crescent"
              className="section-illustration"
            />
          </div>
          <div className="prose-column">
            <p>{ABOUT_CONTENT.publicVoice.copy}</p>
            <div className="hero-editorial__actions">
              <a
                href={FEATURED_PODCAST.watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                {ABOUT_CONTENT.publicVoice.podcastCta}
              </a>
              <Link href="/media" className="btn btn-secondary">
                {ABOUT_CONTENT.publicVoice.mediaCta}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
