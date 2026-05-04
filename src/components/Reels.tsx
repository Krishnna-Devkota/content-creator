"use client";

import { useState } from "react";
import { ReelPlayer } from "./ReelPlayer";
import { Reveal } from "./Reveal";

type Reel =
  | { id: string; kind: "video"; src: string }
  | { id: string; kind: "placeholder" };

const reels: Reel[] = [
  { id: "reel-1", kind: "video", src: "/portfolio/content-1.mp4" },
  { id: "reel-2", kind: "video", src: "/portfolio/content-2.mp4" },
  { id: "reel-3", kind: "video", src: "/portfolio/content-3.mp4" },
  { id: "reel-4", kind: "video", src: "/portfolio/content-4.mp4" },
];

function VideoCard({ src, onOpen }: { src: string; onOpen: () => void }) {
  return (
    <button type="button" className="reel-card-video" onClick={onOpen}>
      <video src={src} autoPlay loop muted playsInline preload="metadata">
        <track kind="captions" />
      </video>
      <span className="reel-card-overlay">
        <span className="reel-card-play">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="white"
            role="img"
            aria-label="Open reel"
          >
            <title>Open reel</title>
            <polygon points="6 3 20 12 6 21" />
          </svg>
        </span>
      </span>
    </button>
  );
}

function PlaceholderCard() {
  return (
    <div className="reel-card-placeholder">
      <div className="reel-card-placeholder-icon">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="1.5"
          role="img"
          aria-label="Coming soon"
        >
          <title>Coming soon</title>
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
      </div>
      <span className="reel-card-placeholder-label">Coming Soon</span>
    </div>
  );
}

export function Reels() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = reels.find(
    (r): r is Extract<Reel, { kind: "video" }> =>
      r.id === activeId && r.kind === "video",
  );

  return (
    <section
      id="reels"
      style={{
        padding: "clamp(5rem, 12vw, 8rem) clamp(1.2rem, 4vw, 2rem)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <Reveal style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "1rem" }}>
            Featured Work
          </p>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400 }}
          >
            My <em style={{ fontStyle: "italic" }}>Reels</em>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <div
            style={{
              display: "flex",
              gap: "1.2rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {reels.map((reel) =>
              reel.kind === "video" ? (
                <VideoCard
                  key={reel.id}
                  src={reel.src}
                  onOpen={() => setActiveId(reel.id)}
                />
              ) : (
                <PlaceholderCard key={reel.id} />
              ),
            )}
          </div>
        </Reveal>
      </div>

      {active && (
        <ReelPlayer src={active.src} onClose={() => setActiveId(null)} />
      )}
    </section>
  );
}
