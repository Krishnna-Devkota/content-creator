import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["italic"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://krishdeeves.com";
const SITE_NAME = "Krishdeeves";
const FULL_NAME = "Krishnna Devkota";
const DESCRIPTION =
  "Krishnna Devkota (Krishdeeves) — video presenter and content creator turning simple ideas into powerful stories. Watch reels and get in touch.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Video Presenter & Content Creator`,
    template: `%s · ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: FULL_NAME }],
  creator: FULL_NAME,
  publisher: FULL_NAME,
  keywords: [
    "Krishnna Devkota",
    "Krishdeeves",
    "video presenter",
    "content creator",
    "TikTok creator",
    "Instagram reels",
    "storytelling",
    "video portfolio",
  ],
  category: "Portfolio",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${FULL_NAME} — Video Presenter & Content Creator`,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${FULL_NAME} — Video Presenter & Content Creator`,
    description: DESCRIPTION,
    creator: "@krishdeeves",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${playfair.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
