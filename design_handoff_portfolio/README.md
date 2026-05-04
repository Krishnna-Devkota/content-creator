# Handoff: Krishnna Devkota — Portfolio Website

## Overview
A single-page portfolio for a video presenter and content creator. Clean, elegant, black & white minimal aesthetic with cinematic typography and scroll-reveal animations.

## About the Design Files
The files in this bundle are **design references created in HTML** — prototypes showing intended look and behavior, not production code to copy directly. The task is to **recreate these HTML designs in the target codebase's existing environment** (React/Next.js, etc.) using its established patterns and libraries — or, if no environment exists yet, to choose the most appropriate framework and implement the designs there.

## Fidelity
**High-fidelity (hifi)** — Pixel-perfect mockups with final colors, typography, spacing, and interactions. Recreate the UI faithfully.

---

## Design Tokens

### Colors
| Token | Value | Usage |
|-------|-------|-------|
| Background | `#0a0a0a` | Page background (dark mode) |
| Background (light) | `#f8f7f4` | Page background (light mode) |
| Foreground | `#f5f5f5` | Primary text (dark mode) |
| Foreground (light) | `#1a1a1a` | Primary text (light mode) |
| Muted | `#888888` | Secondary text, subtitles |
| Muted (light) | `#777777` | Secondary text (light mode) |

### Typography
| Role | Font | Weight | Size | Tracking |
|------|------|--------|------|----------|
| Display / Headings | Instrument Serif | 400 | clamp(2rem–5.5rem) | -0.03em |
| Body | Inter | 300 | 0.95–1rem | normal |
| Labels / Nav | Inter | 400 | 0.7–0.8rem | 0.08–0.25em, uppercase |

### Spacing
- Section padding: `8rem` vertical, `2rem` horizontal
- Max content width: `1200px`
- Grid gaps: `4–5rem` between columns, `0.8–1.2rem` between cards

### Border Radius
- Buttons (pill): `100px`
- Reel cards: `12px`
- Hero portrait: `200px 200px 16px 16px` (arch-top)
- Photos: `4px`

### Shadows
- Hero portrait: `0 30px 80px rgba(0,0,0,0.5)`
- Liquid glass inset: `inset 0 1px 1px rgba(255,255,255,0.1)`

---

## Sections

### 1. Navigation (Fixed)
- Position: fixed, full-width, z-index 50
- Padding: `1.2rem 2.5rem`
- Left: Name "Krishnna Devkota" in Instrument Serif, 1.6rem
- Right: Links — About, Reels, Contact — Inter 0.8rem uppercase, `#888` → `#f5f5f5` on hover
- On scroll (>60px): background becomes `rgba(10,10,10,0.85)` with `blur(20px)` backdrop filter
- Transition: `all 0.4s ease`

### 2. Hero Section (Full viewport)
- Layout: CSS Grid `1fr 1fr`, vertically centered, min-height `100vh`
- **Left column (text):**
  - Eyebrow: "VIDEO PRESENTER & CONTENT CREATOR" — 0.75rem, uppercase, 0.25em letter-spacing, muted color
  - H1: "Turning simple ideas into *powerful stories*" — Instrument Serif, clamp(2.6rem, 5vw, 4.5rem), the italic portion in muted color
  - Subtitle: body text, muted, max-width 460px
  - CTA: "Watch My Reels" — liquid-glass pill button, links to #reels
- **Right column (photo):**
  - Portrait image with arch-top border-radius (`200px 200px 16px 16px`)
  - Width: 360px, aspect-ratio 3/4, object-fit cover, object-position center top
  - Subtle radial glow behind (rgba(255,255,255,0.04), blur 40px)
  - Decorative 40px line below image center
- **Background:** Fullscreen `<video>` (autoplay, loop, muted, playsInline), opacity 0.15, with gradient overlay
- Video URL: `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4`
- Scroll indicator: 1px × 40px gradient line at bottom center

### 3. About Section
- Layout: CSS Grid `1fr 1fr`, gap 5rem, max-width 1100px centered
- **Left:** 2×2 photo grid (actually 2 photos side by side), second offset down by 2rem
- **Right:**
  - Eyebrow: "ABOUT"
  - H2: "Hi, I'm *Krishnna*" — italic on name
  - Bio paragraph in muted color
  - Social links: TikTok + Instagram — uppercase, underlined, muted → foreground on hover
- Social URLs:
  - TikTok: `https://www.tiktok.com/@krishdeeves`
  - Instagram: `https://www.instagram.com/krishdeeves`

### 4. Reels Section
- Centered header: "Featured Work" eyebrow + "My *Reels*" heading
- Flex row of reel cards, centered, flex-wrap
- Each reel card: 260px wide, 9:16 aspect ratio, 12px border-radius
- Active cards: video with play/pause on click, glassmorphic play button overlay
- Placeholder cards: dark gradient background, outlined play icon, "Coming Soon" label
- Currently 1 active video (same URL as hero bg) + 3 placeholders

### 5. Full Image Section
- Single centered photo, max-width 600px, aspect-ratio 4/5, 4px radius

### 6. Contact Section
- Centered layout, max-width 600px
- Eyebrow: "GET IN TOUCH"
- H2: "Let's *create* together"
- Subtitle paragraph
- Two liquid-glass pill buttons: WhatsApp (with icon) + Email (with icon)
- WhatsApp URL: `https://wa.me/` (needs phone number)
- Email: `mailto:hello@krishnna.com` (needs real email)

### 7. Footer
- Flex row, space-between, max-width 1200px
- Left: Name in Instrument Serif
- Center: TikTok + Instagram links
- Right: "© 2026"
- Top border: `1px solid rgba(255,255,255,0.06)`

---

## Interactions & Behavior

### Animations
- **Fade-rise** (`translateY(28px) → 0`, `opacity 0 → 1`): 0.9s ease-out, staggered by 0.15s increments (classes anim-1 through anim-4) — applied to hero elements
- **Scroll reveal**: IntersectionObserver at 15% threshold triggers `opacity 0→1` + `translateY(30px→0)`, 0.7s ease-out, with optional delay per element
- **Hover states**: Nav links color transition 0.3s; buttons scale to 1.04 on hover

### Liquid Glass Effect (CSS)
Applied to all CTA buttons. Key properties:
- `background: rgba(255,255,255,0.04)`
- `backdrop-filter: blur(8px)`
- `box-shadow: inset 0 1px 1px rgba(255,255,255,0.1)`
- `::before` pseudo-element creates a gradient border using mask-composite trick (see source for full CSS)

### Reel Video Interaction
- Click to play/pause
- Play button overlay disappears when playing
- Videos loop, muted, playsInline

### Theme Toggle (via Tweaks)
- Dark mode (default): `#0a0a0a` bg, `#f5f5f5` fg
- Light mode: `#f8f7f4` bg, `#1a1a1a` fg
- Video background can be toggled on/off

---

## Assets

### Images (in `uploads/` folder)
| File | Description |
|------|-------------|
| `pasted-1777878046552-0.png` | Krishnna — leather jacket photo (used in About grid) |
| `pasted-1777878059575-0.png` | Krishnna — floral dress photo (used in Hero + About grid) |
| `pasted-1777878068092-0.png` | Krishnna — black top photo (used in full-image section) |

### External
- Video: CloudFront URL (see Hero section above)
- Fonts: Google Fonts — Instrument Serif + Inter

---

## Files
| File | Description |
|------|-------------|
| `Portfolio.html` | Main design file — full single-page portfolio |
| `tweaks-panel.jsx` | Tweaks panel component (design-time only, not needed in production) |
| `uploads/` | Photo assets |
