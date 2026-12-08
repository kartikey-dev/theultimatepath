import Link from "next/link";
import { CelestialOrbit } from "@/components/graphics/celestial-orbit";
import { SocialCard } from "@/components/media/social-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { CURATED_INSTAGRAM_POSTS } from "@/lib/media";
import { SOCIAL_PROFILES } from "@/lib/site-config";

export function SocialHighlightsSection() {
  const featuredPosts = CURATED_INSTAGRAM_POSTS.slice(0, 3);

  return (
    <section className="editorial-band editorial-band--forest editorial-band--celestial">
      <CelestialOrbit tone="night" className="podcast-orbit" />
      <div className="container">
        <div className="band-header">
          <SectionHeading
            eyebrow="Public Voice & Social"
            heading="Reflections shared across YouTube, Instagram, and Facebook."
            lead="Actual Instagram, YouTube, and Facebook posts load cleanly when scrolled into view or opened."
          />
          <Link href="/media" className="inline-link band-header__link">
            Visit Media hub <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="card-grid card-grid--three">
          {featuredPosts.map((post, idx) => (
            <SocialCard
              key={post.id}
              item={post}
              emblem={idx === 0 ? "star" : idx === 1 ? "moon" : "sun"}
              backdropIndex={idx + 3}
            />
          ))}
        </div>

        <div className="channel-strip" aria-label="Official social channels">
          {SOCIAL_PROFILES.map((profile) => (
            <a
              key={profile.id}
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-pill"
            >
              <span>{profile.label}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
