"use client";

import { useRef, useState } from "react";
import { AestheticCardBackdrop } from "@/components/shared/aesthetic-card-backdrop";
import { ARCHANA_PINK_SARI_READING, CARD_BG_MYSTIC_MOUNTAIN } from "@/lib/assets";

const INTRO_VIDEO_SRC = "/media/archana-mahajan-intro.mp4";

export function IntroVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    setErrorMessage(null);
    setHasStarted(true);
    try {
      await video.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setErrorMessage(
        "Video playback could not start automatically. Please try clicking Play again.",
      );
    }
  };

  return (
    <div
      className="intro-video-card surface-card--aesthetic"
      role="region"
      aria-label="Archana Mahajan introductory video"
    >
      <AestheticCardBackdrop backdrop={CARD_BG_MYSTIC_MOUNTAIN} />
      <div className="aesthetic-card__body">
        <div className="intro-video-card__header">
          <div>
            <span className="intro-video-card__eyebrow">Video Introduction</span>
            <p className="intro-video-card__title">
              Meet Archana Mahajan · The Ultimate Path
            </p>
          </div>
          {isPlaying ? (
            <button
              type="button"
              className="btn btn-secondary intro-video-card__toggle"
              aria-pressed="true"
              onClick={togglePlayback}
            >
              Pause introductory video
            </button>
          ) : null}
        </div>

        <div className="intro-video-card__stage">
          <video
            ref={videoRef}
            src={INTRO_VIDEO_SRC}
            poster={ARCHANA_PINK_SARI_READING.src}
            preload="none"
            playsInline
            controls={hasStarted}
            className="intro-video-card__video"
            onPlay={() => {
              setHasStarted(true);
              setIsPlaying(true);
            }}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
          />

          {!isPlaying ? (
            <div className="intro-video-card__overlay">
              <button
                type="button"
                className="intro-video-card__play-btn"
                aria-pressed="false"
                onClick={togglePlayback}
              >
                <span className="intro-video-card__play-circle" aria-hidden="true">
                  ▶
                </span>
                <span>Play introductory video</span>
              </button>
            </div>
          ) : null}
        </div>

        {errorMessage ? (
          <p className="intro-video-card__error" role="status">
            {errorMessage}
          </p>
        ) : null}
      </div>
    </div>
  );
}
