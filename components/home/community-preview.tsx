import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { APARIGRAHA_CHILDRENS_DAY_GIFTS } from "@/lib/assets";
import { HOME_CONTENT } from "@/lib/content";

export function CommunityPreviewSection() {
  const { community } = HOME_CONTENT;

  return (
    <section className="editorial-band editorial-band--ivory">
      <div className="container split-band split-band--center">
        <div className="prose-column">
          <SectionHeading
            eyebrow={community.eyebrow}
            heading={community.heading}
          />
          {community.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p className="community-signature">{community.signature}</p>
          <p>
            <Link href={community.ctaHref} className="inline-link">
              {community.ctaLabel} <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>

        <figure className="portrait-frame portrait-frame--compact">
          <Image
            src={APARIGRAHA_CHILDRENS_DAY_GIFTS.src}
            alt={APARIGRAHA_CHILDRENS_DAY_GIFTS.alt}
            width={APARIGRAHA_CHILDRENS_DAY_GIFTS.width}
            height={APARIGRAHA_CHILDRENS_DAY_GIFTS.height}
            loading="lazy"
            sizes="(max-width: 820px) 90vw, 380px"
          />
          <figcaption className="portrait-frame__caption">
            {APARIGRAHA_CHILDRENS_DAY_GIFTS.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
