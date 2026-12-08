import { YouTubeEmbed } from "@next/third-parties/google";
import Image from "next/image";
import Link from "next/link";
import { CelestialOrbit } from "@/components/graphics/celestial-orbit";
import { FacebookPostCard } from "@/components/media/facebook-post-card";
import { LazyPlaylist } from "@/components/media/lazy-playlist";
import { LazyVideo } from "@/components/media/lazy-video";
import { SocialCard } from "@/components/media/social-card";
import { AestheticCardBackdrop } from "@/components/shared/aesthetic-card-backdrop";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  CARD_BG_GOLDEN_NEBULA,
  OFFICIAL_LOGO,
  getCardBackdrop,
} from "@/lib/assets";
import {
  CURATED_INSTAGRAM_POSTS,
  FEATURED_PODCAST,
  YOUTUBE_UPLOADS_PLAYLIST,
  type InstagramItem,
} from "@/lib/media";
import { SOCIAL_PROFILES } from "@/lib/site-config";
import {
  PUBLIC_INDIVIDUAL_FACEBOOK_POSTS,
  type FacebookFeedPost,
  type YouTubeFeedItem,
} from "@/lib/social-feeds";

interface MediaHubContentProps {
  youtubeVideos?: readonly YouTubeFeedItem[];
  instagramItems?: readonly InstagramItem[];
  facebookPosts?: readonly FacebookFeedPost[];
}

const EMBLEMS = ["star", "moon", "sun", "leaf"] as const;

export function MediaHubContent({
  youtubeVideos = [],
  instagramItems = CURATED_INSTAGRAM_POSTS,
  facebookPosts = [],
}: MediaHubContentProps) {
  const youtubeProfile = SOCIAL_PROFILES.find((p) => p.id === "youtube")!;
  const instagramProfile = SOCIAL_PROFILES.find((p) => p.id === "instagram")!;
  const fbBusiness = SOCIAL_PROFILES.find((p) => p.id === "facebook-business")!;

  const displayedInstagram = (
    instagramItems.length > 0 ? instagramItems : CURATED_INSTAGRAM_POSTS
  ).slice(0, 6);

  const displayedFacebook = (
    facebookPosts.length > 0 ? facebookPosts : PUBLIC_INDIVIDUAL_FACEBOOK_POSTS
  ).slice(0, 6);

  return (
    <>
      <section className="editorial-band editorial-band--ivory editorial-band--relative">
        <CelestialOrbit tone="paper" className="connect-orbit-bg" />
        <div className="container page-intro">
          <p className="eyebrow">Media &amp; Social</p>
          <h1>Videos, podcasts, and social reflections</h1>
          <p className="hero-editorial__lead">
            Explore Archana Mahajan&apos;s featured Soulful Moms of India
            podcast alongside dedicated sections for her latest YouTube uploads,
            Instagram posts, and Facebook updates.
          </p>
        </div>
      </section>

      <section className="editorial-band editorial-band--forest editorial-band--celestial">
        <CelestialOrbit tone="night" className="podcast-orbit" />
        <div className="container podcast-grid">
          <div>
            <SectionHeading
              eyebrow={FEATURED_PODCAST.badge}
              heading={FEATURED_PODCAST.title}
            />
            <p className="podcast-grid__meta">
              Hosted by{" "}
              <a
                href={FEATURED_PODCAST.publisherUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                {FEATURED_PODCAST.publisher}
              </a>{" "}
              · Published {FEATURED_PODCAST.publishedLabel}
            </p>
            <p className="podcast-grid__synopsis">{FEATURED_PODCAST.synopsis}</p>
          </div>

          <LazyVideo
            videoId={FEATURED_PODCAST.videoId}
            title={FEATURED_PODCAST.title}
            publisher={FEATURED_PODCAST.publisher}
            watchUrl={FEATURED_PODCAST.watchUrl}
            thumbnailSrc={FEATURED_PODCAST.thumbnail.src}
            thumbnailAlt={FEATURED_PODCAST.thumbnail.alt}
          />
        </div>
      </section>

      <section id="youtube" className="editorial-band editorial-band--ivory">
        <div className="container">
          <div className="band-header">
            <SectionHeading
              eyebrow="YouTube"
              heading="Latest from YouTube."
              lead="Automatically refreshed from Archana's official YouTube uploads feed, with click-to-load playback."
            />
            <a
              href={youtubeProfile.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link band-header__link"
            >
              Visit {youtubeProfile.handle} <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="card-grid card-grid--three media-feed-grid">
            {(youtubeVideos.length > 0 ? youtubeVideos : []).slice(0, 6).map((video, idx) => (
              <article
                key={video.videoId}
                className="surface-card surface-card--media surface-card--aesthetic"
              >
                <AestheticCardBackdrop backdrop={getCardBackdrop(idx)} />
                <div className="aesthetic-card__body">
                  <div className="youtube-embed-stage">
                    <YouTubeEmbed
                      videoid={video.videoId}
                      style="max-width: 100%;"
                      playlabel={`Play ${video.title}`}
                    />
                  </div>
                  <div className="surface-card__top">
                    <span className="surface-card__index">
                      {video.publishedLabel
                        ? `YouTube · ${video.publishedLabel}`
                        : "YouTube Upload"}
                    </span>
                  </div>
                  <h3>{video.title}</h3>
                  <p className="surface-card__meta">
                    <a
                      href={video.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      Watch on YouTube <span aria-hidden="true">↗</span>
                    </a>
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="media-player-box">
            <LazyPlaylist
              playlistId={YOUTUBE_UPLOADS_PLAYLIST}
              channelUrl={youtubeProfile.href}
            />
          </div>
        </div>
      </section>

      <section id="instagram" className="editorial-band editorial-band--forest editorial-band--celestial">
        <CelestialOrbit tone="night" className="podcast-orbit" />
        <div className="container">
          <div className="band-header">
            <SectionHeading
              eyebrow="Instagram"
              heading="Latest from Instagram."
              lead="Curated reels and posts from @the_ultimate_path with automatic embed loading and direct profile links."
            />
            <a
              href={instagramProfile.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link band-header__link"
            >
              Follow {instagramProfile.handle} <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="card-grid card-grid--three">
            {displayedInstagram.map((item, idx) => (
              <SocialCard
                key={item.id}
                item={item}
                emblem={EMBLEMS[idx % EMBLEMS.length]}
                backdropIndex={idx + 2}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="facebook" className="editorial-band editorial-band--ivory">
        <div className="container">
          <div className="band-header">
            <SectionHeading
              eyebrow="Facebook · Individual Posts"
              heading="Updates from Facebook."
              lead="Actual public posts from The Ultimate Path Facebook Business Page rendered with real post copy, attached media, reactions, and direct Follow controls."
            />
            <a
              href={fbBusiness.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link band-header__link"
            >
              Visit Business Page <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="card-grid card-grid--three media-feed-grid">
            {displayedFacebook.map((post, idx) => (
              <FacebookPostCard
                key={post.id}
                post={post}
                pageUrl={fbBusiness.href}
                emblem={EMBLEMS[idx % EMBLEMS.length]}
                backdropIndex={idx + 4}
              />
            ))}
          </div>

          <div className="media-player-box">
            <article className="surface-card surface-card--media surface-card--aesthetic">
              <AestheticCardBackdrop backdrop={CARD_BG_GOLDEN_NEBULA} />
              <div className="aesthetic-card__body facebook-page-follow-card">
                <div className="facebook-brand-emblem">
                  <Image
                    src={OFFICIAL_LOGO.src}
                    alt={OFFICIAL_LOGO.alt}
                    width={OFFICIAL_LOGO.width}
                    height={OFFICIAL_LOGO.height}
                    loading="lazy"
                    sizes="120px"
                  />
                </div>
                <div className="facebook-page-follow-card__copy">
                  <span className="surface-card__index">Business Page</span>
                  <h3>{fbBusiness.label}</h3>
                  <p>
                    Follow The Ultimate Path on Facebook for full-length
                    tarot reflections, videos, and announcements shared directly
                    from Archana Mahajan&apos;s official page.
                  </p>
                </div>
                <p className="facebook-page-follow-card__cta">
                  <a
                    href={fbBusiness.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Follow on Facebook <span aria-hidden="true">↗</span>
                  </a>
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="editorial-band editorial-band--forest editorial-band--celestial">
        <CelestialOrbit tone="night" className="podcast-orbit" />
        <div className="container enquiry-banner">
          <div>
            <p className="eyebrow">Personal Consultation</p>
            <h2>Interested in a one-to-one reading?</h2>
            <p className="enquiry-banner__lead">
              View the consultation guide or connect directly with Archana
              Mahajan.
            </p>
          </div>
          <div className="enquiry-banner__actions">
            <Link href="/consultations" className="btn btn-secondary">
              Explore consultations
            </Link>
            <Link href="/connect" className="btn btn-primary">
              Connect with Archana
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
