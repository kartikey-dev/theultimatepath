"use client";

import { useRef, useState } from "react";
import { ArcanaEmblem } from "@/components/graphics/arcana-emblem";
import { AestheticCardBackdrop } from "@/components/shared/aesthetic-card-backdrop";
import { getCardBackdrop } from "@/lib/assets";
import type { InstagramItem } from "@/lib/media";
import { useEnterViewportOnce } from "@/lib/use-in-view";

interface SocialCardProps {
  item: InstagramItem;
  emblem?: "star" | "moon" | "sun" | "leaf";
  backdropIndex?: number;
}

export function SocialCard({
  item,
  emblem = "moon",
  backdropIndex = 0,
}: SocialCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [manualToggle, setManualToggle] = useState<boolean | null>(null);
  const typeLabel = item.type === "reel" ? "Instagram Reel" : "Instagram Post";
  const hasGraphMedia = Boolean(item.mediaUrl);
  const canEmbed = !hasGraphMedia && /^[A-Za-z0-9_-]{6,25}$/.test(item.id);
  const enteredViewport = useEnterViewportOnce(cardRef, !canEmbed);
  const showEmbed = manualToggle !== null ? manualToggle : enteredViewport;

  return (
    <article
      ref={cardRef}
      className="surface-card surface-card--media surface-card--aesthetic"
    >
      <AestheticCardBackdrop backdrop={getCardBackdrop(backdropIndex)} />
      <div className="aesthetic-card__body">
        {item.mediaUrl ? (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="media-card__thumb instagram-graph-thumb"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.mediaUrl}
              alt={item.title || "Instagram post"}
              loading="lazy"
            />
            <span className="media-card__badge-chip">{typeLabel}</span>
          </a>
        ) : null}

        <div className="surface-card__top">
          <span className="surface-card__index">
            {typeLabel}
            {item.timestampLabel ? ` · ${item.timestampLabel}` : ""}
          </span>
          <ArcanaEmblem variant={emblem} />
        </div>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>

        {canEmbed ? (
          showEmbed ? (
            <div className="instagram-embed-frame">
              <iframe
                title={`${item.title} (${item.id})`}
                src={`https://www.instagram.com/${item.type}/${item.id}/embed/`}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          ) : (
            <div className="social-embed-placeholder">
              <p className="social-embed-placeholder__note">
                Actual Instagram {item.type === "reel" ? "reel" : "post"} loads
                automatically when scrolled into view.
              </p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setManualToggle(true)}
              >
                Load Instagram post
              </button>
            </div>
          )
        ) : null}

        <div className="surface-card__meta social-card__actions">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            Open {typeLabel.toLowerCase()} ({item.id}){" "}
            <span aria-hidden="true">↗</span>
          </a>
          {canEmbed && showEmbed ? (
            <button
              type="button"
              className="text-button"
              onClick={() => setManualToggle(false)}
            >
              Hide embed
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
