"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef } from "react";

const HERO_VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out", duration: 0.9 },
      });
      tl.from(".hero-eyebrow", { opacity: 0, y: 28 })
        .from(".hero-title", { opacity: 0, y: 28 }, "-=0.75")
        .from(".hero-sub", { opacity: 0, y: 28 }, "-=0.75")
        .from(".hero-cta", { opacity: 0, y: 28 }, "-=0.75")
        .from(
          ".hero-portrait",
          { opacity: 0, y: 40, scale: 0.98, duration: 1.1 },
          "-=1.1",
        )
        .from(".hero-scroll", { opacity: 0, duration: 0.6 }, "-=0.4");
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "0 clamp(1.2rem, 4vw, 2rem)",
        overflow: "hidden",
      }}
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
          opacity: 0.15,
        }}
      >
        <source src={HERO_VIDEO_SRC} type="video/mp4" />
      </video>
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.85) 100%)",
        }}
      />

      <div
        className="hero-grid"
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1200px",
          margin: "0 auto",
          width: "100%",
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(380px, 100%), 1fr))",
          gap: "clamp(2rem, 5vw, 4rem)",
          alignItems: "center",
          paddingTop: "clamp(6rem, 14vw, 7rem)",
          paddingBottom: "clamp(3rem, 8vw, 4rem)",
        }}
      >
        <div>
          <p
            className="hero-eyebrow eyebrow"
            style={{ fontSize: "0.75rem", marginBottom: "1.5rem" }}
          >
            Video Presenter & Content Creator
          </p>
          <h1
            className="hero-title font-display"
            style={{
              fontSize: "clamp(2.6rem, 5vw, 4.5rem)",
              fontWeight: 400,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              marginBottom: "1.8rem",
            }}
          >
            Turning simple ideas into{" "}
            <em style={{ fontStyle: "italic", color: "var(--muted)" }}>
              powerful stories
            </em>
          </h1>
          <p
            className="hero-sub"
            style={{
              color: "var(--muted)",
              fontSize: "1rem",
              maxWidth: "460px",
              lineHeight: 1.7,
              fontWeight: 300,
            }}
          >
            I create content that people actually want to watch — blending
            creativity, storytelling, and strong on-screen presence.
          </p>
          <div
            className="hero-cta"
            style={{ marginTop: "2.5rem", display: "flex", gap: "1rem" }}
          >
            <a
              href="#reels"
              className="liquid-glass"
              style={{
                display: "inline-block",
                padding: "0.85rem 2.5rem",
                borderRadius: "100px",
                color: "var(--fg)",
                textDecoration: "none",
                fontSize: "0.85rem",
                letterSpacing: "0.05em",
                cursor: "pointer",
              }}
            >
              Watch My Reels
            </a>
          </div>
        </div>

        <div
          className="hero-portrait"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "min(360px, 80vw)",
            }}
          >
            <div
              aria-hidden
              style={{
                position: "absolute",
                top: "10%",
                left: "10%",
                right: "10%",
                bottom: "10%",
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)",
                borderRadius: "50%",
                filter: "blur(40px)",
                zIndex: 0,
              }}
            />
            <div
              style={{
                position: "relative",
                zIndex: 1,
                width: "100%",
                aspectRatio: "3/4",
                borderRadius: "200px 200px 16px 16px",
                overflow: "hidden",
                boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
              }}
            >
              <Image
                src="/portfolio/pasted-1777878059575-0.png"
                alt="Krishnna Devkota"
                fill
                priority
                sizes="(max-width: 768px) 80vw, 360px"
                style={{ objectFit: "cover", objectPosition: "center top" }}
              />
            </div>
            <div
              aria-hidden
              style={{
                position: "absolute",
                bottom: "-24px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "40px",
                height: "2px",
                background: "rgba(255,255,255,0.15)",
                borderRadius: "1px",
                zIndex: 1,
              }}
            />
          </div>
        </div>
      </div>

      {/* <div
        className="hero-scroll"
        aria-hidden
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
          width: "1px",
          height: "40px",
          background: "linear-gradient(180deg, transparent, var(--muted))",
        }}
      /> */}
    </section>
  );
}
