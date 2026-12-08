import Image from "next/image";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  ARCHANA_BLUE_PORTRAIT,
  LOTUS_SACRED_GEOMETRY,
} from "@/lib/assets";
import { HOME_CONTENT } from "@/lib/content";

export function IntroductionSection() {
  const { intro } = HOME_CONTENT;

  return (
    <section className="editorial-band editorial-band--ivory">
      <div className="container split-band practice-band">
        <div className="practice-band__copy">
          <SectionHeading eyebrow={intro.eyebrow} heading={intro.heading} />
          <div className="prose-column">
            {intro.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>

        <div className="practice-visual">
          <div className="practice-visual__lotus" aria-hidden="true">
            <Image
              src={LOTUS_SACRED_GEOMETRY.src}
              alt=""
              width={LOTUS_SACRED_GEOMETRY.width}
              height={LOTUS_SACRED_GEOMETRY.height}
              loading="lazy"
              sizes="(max-width: 820px) 46vw, 240px"
            />
          </div>
          <figure className="portrait-frame portrait-frame--compact practice-visual__portrait">
            <Image
              src={ARCHANA_BLUE_PORTRAIT.src}
              alt={ARCHANA_BLUE_PORTRAIT.alt}
              width={ARCHANA_BLUE_PORTRAIT.width}
              height={ARCHANA_BLUE_PORTRAIT.height}
              loading="lazy"
              sizes="(max-width: 820px) 80vw, 320px"
            />
            <figcaption className="portrait-frame__caption">
              Archana Mahajan · Personal Consultations
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
