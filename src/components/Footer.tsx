import Image from "next/image";

export function Footer() {
  return (
    <footer
      style={{
        padding: "clamp(2rem, 5vw, 3rem) clamp(1.2rem, 4vw, 2rem)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        maxWidth: "1200px",
        margin: "0 auto",
        flexWrap: "wrap",
        gap: "1.2rem",
      }}
    >
      <span
        className="brand-signature"
        style={{ fontSize: "clamp(1.2rem, 3vw, 1.4rem)" }}
      >
        Krishnna Devkota
      </span>
      <div style={{ display: "flex", gap: "2rem" }}>
        <a
          href="https://www.tiktok.com/@krishdeeves"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-social"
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
          className="footer-social"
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
      <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.7rem" }}>
        © 2026
      </span>
    </footer>
  );
}
