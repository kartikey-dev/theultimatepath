"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArcanaEmblem } from "@/components/graphics/arcana-emblem";
import { CelestialOrbit } from "@/components/graphics/celestial-orbit";
import { AestheticCardBackdrop } from "@/components/shared/aesthetic-card-backdrop";
import { getCardBackdrop } from "@/lib/assets";
import {
  buildFacebookPostEmbedUrl,
  type FacebookFeedPost,
} from "@/lib/social-feeds";
import { useEnterViewportOnce } from "@/lib/use-in-view";

interface FacebookPostCardProps {
  post: FacebookFeedPost;
  pageUrl: string;
  emblem?: "star" | "moon" | "sun" | "leaf";
  backdropIndex?: number;
}

const MEDIA_BADGE_LABELS: Record<
  NonNullable<FacebookFeedPost["mediaType"]>,
  string
> = {
  photo: "Facebook Photo",
  video: "Facebook Video",
  link: "Facebook Link",
  status: "Facebook Post",
};

export function FacebookPostCard({
  post,
  pageUrl,
  emblem = "sun",
  backdropIndex = 0,
}: FacebookPostCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [manualToggle, setManualToggle] = useState<boolean | null>(null);
  const autoLoadEmbedOnScroll = !post.thumbnailUrl && Boolean(post.isPostPermalink);
  const enteredViewport = useEnterViewportOnce(cardRef, !autoLoadEmbedOnScroll);
  const showPostEmbed =
    manualToggle !== null ? manualToggle : autoLoadEmbedOnScroll && enteredViewport;
  const mediaLabel = MEDIA_BADGE_LABELS[post.mediaType ?? "photo"];

  return (
    <article
      ref={cardRef}
      className="surface-card surface-card--media surface-card--aesthetic"
    >
      <AestheticCardBackdrop backdrop={getCardBackdrop(backdropIndex)} />
      <div className="aesthetic-card__body">
        {showPostEmbed && post.isPostPermalink ? (
          <div className="facebook-embed-frame">
            <iframe
              title={`${post.title} — Meta Embedded Post`}
              src={buildFacebookPostEmbedUrl(post.permalinkUrl)}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        ) : post.thumbnailUrl ? (
          <div className="media-card__thumb">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.thumbnailUrl}
              alt={`${post.title} — The Ultimate Path Facebook post media`}
              loading="lazy"
            />
            <span className="media-card__badge-chip">{mediaLabel}</span>
          </div>
        ) : post.isPostPermalink ? (
          <div className="social-embed-placeholder lazy-video__placeholder--celestial">
            <CelestialOrbit tone="night" className="podcast-orbit" />
            <p className="social-embed-placeholder__note">
              Actual Meta individual post embed loads automatically when scrolled into view.
            </p>
            <button
              type="button"
              className="btn btn-secondary facebook-embed-toggle"
              onClick={() => setManualToggle(true)}
            >
              Load Meta embedded post
            </button>
          </div>
        ) : null}

        <div className="surface-card__top">
          <span className="surface-card__index">
            The Ultimate Path {post.createdLabel ? `· ${post.createdLabel}` : ""}
          </span>
          <ArcanaEmblem variant={emblem} />
        </div>

        <h3>{post.title}</h3>
        <p>{post.message}</p>

        {post.attachedLink ? (
          <p className="facebook-attached-link">
            {post.attachedLink.url.startsWith("/") ? (
              <Link href={post.attachedLink.url} className="inline-link">
                {post.attachedLink.label} <span aria-hidden="true">→</span>
              </Link>
            ) : (
              <a
                href={post.attachedLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                {post.attachedLink.label} <span aria-hidden="true">↗</span>
              </a>
            )}
          </p>
        ) : null}

        <div className="facebook-engagement-row" aria-label="Post engagement">
          {post.engagement ? (
            <>
              <span className="facebook-engagement-chip">
                {post.engagement.likesCount ?? 0} Likes
              </span>
              <span className="facebook-engagement-chip">
                {post.engagement.commentsCount ?? 0} Comments
              </span>
              <span className="facebook-engagement-chip">
                {post.engagement.sharesCount ?? 0} Shares
              </span>
            </>
          ) : (
            <span className="facebook-engagement-chip facebook-engagement-chip--muted">
              Reactions &amp; comments shown in post
            </span>
          )}
        </div>

        <div className="surface-card__meta social-card__actions">
          <a
            href={post.permalinkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            View on Facebook <span aria-hidden="true">→</span>
          </a>
          <a
            href={pageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            Follow Page <span aria-hidden="true">↗</span>
          </a>
          {post.isPostPermalink ? (
            post.thumbnailUrl ? (
              <button
                type="button"
                className="btn btn-secondary facebook-embed-toggle"
                onClick={() => setManualToggle((prev) => !(prev ?? showPostEmbed))}
              >
                {showPostEmbed ? "Hide embed" : "Load Meta embedded post"}
              </button>
            ) : showPostEmbed ? (
              <button
                type="button"
                className="text-button"
                onClick={() => setManualToggle(false)}
              >
                Hide embed
              </button>
            ) : null
          ) : null}
        </div>
      </div>
    </article>
  );
}
