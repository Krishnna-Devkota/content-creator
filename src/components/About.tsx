import Image from "next/image";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section
      id="about"
      style={{
        padding: "clamp(5rem, 12vw, 8rem) clamp(1.2rem, 4vw, 2rem)",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
          gap: "clamp(2.5rem, 6vw, 5rem)",
          alignItems: "center",
        }}
      >
        <Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "0.8rem",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "3/4",
                borderRadius: "4px",
                overflow: "hidden",
              }}
            >
              <Image
                src="/portfolio/pasted-1777878046552-0.png"
                alt="Krishnna in leather jacket"
                fill
                sizes="(max-width: 768px) 50vw, 280px"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "3/4",
                borderRadius: "4px",
                overflow: "hidden",
                marginTop: "2rem",
              }}
            >
              <Image
                src="/portfolio/pasted-1777878068092-0.png"
                alt="Krishnna in floral dress"
                fill
                sizes="(max-width: 768px) 50vw, 280px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="eyebrow" style={{ marginBottom: "1.2rem" }}>
            About
          </p>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 400,
              lineHeight: 1.1,
              marginBottom: "1.5rem",
            }}
          >
            Hi, I&apos;m <em style={{ fontStyle: "italic" }}>Krishnna</em>
          </h2>
          <p
            style={{
              color: "var(--muted)",
              fontSize: "0.95rem",
              lineHeight: 1.8,
              marginBottom: "1.5rem",
            }}
          >
            I&apos;m a content creator and video presenter passionate about
            turning simple ideas into powerful stories. I create content that
            people actually want to watch by blending creativity, storytelling,
            and strong on-screen presence to deliver videos that stand out and
            keep audiences engaged.
          </p>
          <div style={{ display: "flex", gap: "2rem", marginTop: "2rem" }}>
            <a
              href="https://www.tiktok.com/@krishdeeves"
              target="_blank"
              rel="noopener noreferrer"
              className="muted-link social-link"
            >
              <Image
                src="/icons/tiktok.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden
              />
              TikTok
            </a>
            <a
              href="https://www.instagram.com/krishdeeves"
              target="_blank"
              rel="noopener noreferrer"
              className="muted-link social-link"
            >
              <Image
                src="/icons/instagram.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden
              />
              Instagram
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
