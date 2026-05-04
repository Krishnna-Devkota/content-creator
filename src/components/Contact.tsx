import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "clamp(5rem, 12vw, 8rem) clamp(1.2rem, 4vw, 2rem)",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <Reveal>
          <p className="eyebrow" style={{ marginBottom: "1rem" }}>
            Get in Touch
          </p>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 400,
              marginBottom: "1.5rem",
            }}
          >
            Let&apos;s <em style={{ fontStyle: "italic" }}>create</em> together
          </h2>
          <p
            style={{
              color: "var(--muted)",
              fontSize: "0.95rem",
              lineHeight: 1.7,
              marginBottom: "2.5rem",
            }}
          >
            Interested in collaborating? Reach out and let&apos;s make something
            amazing.
          </p>
        </Reveal>
        <Reveal
          delay={0.15}
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a
            href="https://wa.me/9779861799659"
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.6rem",
              padding: "0.9rem 2.2rem",
              borderRadius: "100px",
              color: "var(--fg)",
              textDecoration: "none",
              fontSize: "0.85rem",
              letterSpacing: "0.03em",
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              role="img"
              aria-label="WhatsApp"
            >
              <title>WhatsApp</title>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492l4.625-1.476A11.929 11.929 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818c-2.168 0-4.19-.59-5.932-1.617l-.424-.254-2.744.877.87-2.688-.277-.44A9.777 9.777 0 012.182 12 9.818 9.818 0 0112 2.182 9.818 9.818 0 0121.818 12 9.818 9.818 0 0112 21.818z" />
            </svg>
            WhatsApp
          </a>
          <a
            href="mailto:krishdeeves2005@gmail.com"
            className="liquid-glass"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.6rem",
              padding: "0.9rem 2.2rem",
              borderRadius: "100px",
              color: "var(--fg)",
              textDecoration: "none",
              fontSize: "0.85rem",
              letterSpacing: "0.03em",
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              role="img"
              aria-label="Email"
            >
              <title>Email</title>
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M22 4L12 13 2 4" />
            </svg>
            Email
          </a>
        </Reveal>
      </div>
    </section>
  );
}
