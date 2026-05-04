"use client";

import { useEffect, useRef, useState } from "react";

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

type Props = { src: string; onClose: () => void };

export function ReelPlayer({ src, onClose }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const v = videoRef.current;
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (!v) return;
      if (e.code === "Space" || e.key === "k") {
        e.preventDefault();
        if (v.paused) void v.play();
        else v.pause();
      } else if (e.key === "m") {
        e.preventDefault();
        v.muted = !v.muted;
      }
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
  };

  const onSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v) return;
    const next = Number.parseFloat(e.target.value);
    v.currentTime = next;
    setCurrentTime(next);
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      className="reel-player-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Reel player"
    >
      <button
        type="button"
        className="reel-player-dismiss"
        onClick={onClose}
        aria-label="Close reel player"
      />

      <div className="reel-player">
        <video
          ref={videoRef}
          src={src}
          autoPlay
          loop
          playsInline
          onClick={togglePlay}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        >
          <track kind="captions" />
        </video>

        {!playing && (
          <button
            type="button"
            className="reel-big-play"
            onClick={togglePlay}
            aria-label="Play"
          >
            <span className="reel-big-play-disc">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="white"
                role="img"
                aria-label="Play"
              >
                <title>Play</title>
                <polygon points="6 3 20 12 6 21" />
              </svg>
            </span>
          </button>
        )}

        <button
          type="button"
          className="reel-close"
          onClick={onClose}
          aria-label="Close"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            role="img"
            aria-label="Close"
          >
            <title>Close</title>
            <path d="M6 6L18 18M6 18L18 6" />
          </svg>
        </button>

        <div className="reel-player-controls">
          <div className="reel-seek-wrap">
            <div className="reel-seek-track">
              <div
                className="reel-seek-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.01}
              value={currentTime}
              onChange={onSeek}
              className="reel-seek-input"
              aria-label="Seek"
            />
          </div>

          <div className="reel-control-row">
            <button
              type="button"
              className="reel-control-btn"
              onClick={togglePlay}
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  role="img"
                  aria-label="Pause"
                >
                  <title>Pause</title>
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  role="img"
                  aria-label="Play"
                >
                  <title>Play</title>
                  <polygon points="6 3 20 12 6 21" />
                </svg>
              )}
            </button>

            <button
              type="button"
              className="reel-control-btn"
              onClick={toggleMute}
              aria-label={muted ? "Unmute" : "Mute"}
            >
              {muted ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  role="img"
                  aria-label="Unmute"
                >
                  <title>Unmute</title>
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <line x1="22" y1="9" x2="16" y2="15" />
                  <line x1="16" y1="9" x2="22" y2="15" />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  role="img"
                  aria-label="Mute"
                >
                  <title>Mute</title>
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <path d="M15.54 8.46a5 5 0 010 7.07" />
                  <path d="M19.07 4.93a10 10 0 010 14.14" />
                </svg>
              )}
            </button>

            <span className="reel-time">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
