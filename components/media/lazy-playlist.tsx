"use client";

import { useRef, useState } from "react";
import { CelestialOrbit } from "@/components/graphics/celestial-orbit";
import { AestheticCardBackdrop } from "@/components/shared/aesthetic-card-backdrop";
import { CARD_BG_PILLARS_STARS } from "@/lib/assets";
import { useEnterViewportOnce } from "@/lib/use-in-view";

interface LazyPlaylistProps {
  playlistId: string;
  channelUrl: string;
}

export function LazyPlaylist({ playlistId, channelUrl }: LazyPlaylistProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [manualToggle, setManualToggle] = useState<boolean | null>(null);
  const enteredViewport = useEnterViewportOnce(stageRef);
  const isLoaded = manualToggle !== null ? manualToggle : enteredViewport;

  return (
    <div ref={stageRef} className="surface-card surface-card--aesthetic">
      <AestheticCardBackdrop backdrop={CARD_BG_PILLARS_STARS} />
      <div className="aesthetic-card__body">
        <div className="lazy-video__stage">
          {isLoaded ? (
            <iframe
              className="lazy-video__iframe"
              src={`https://www.youtube-nocookie.com/embed/videoseries?list=${playlistId}`}
              title="Archana Mahajan YouTube uploads playlist"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <div className="lazy-video__placeholder lazy-video__placeholder--celestial">
              <CelestialOrbit tone="night" className="podcast-orbit" />
              <div className="lazy-video__content">
                <div className="lazy-video__badge">YouTube Channel Uploads</div>
                <p className="lazy-video__title">
                  Watch latest tarot guidance uploads from Archana Mahajan
                </p>
                <p className="lazy-video__note">
                  Live uploads playlist loads automatically on scroll or click.
                </p>
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => setManualToggle(true)}
                >
                  <span aria-hidden="true">▶</span> Load YouTube uploads playlist
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="lazy-video__actions">
          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            Visit YouTube channel (@ArchanaMahajan-rg5hq){" "}
            <span aria-hidden="true">↗</span>
          </a>
          {isLoaded ? (
            <button
              type="button"
              className="text-button"
              onClick={() => setManualToggle(false)}
            >
              Close playlist
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
