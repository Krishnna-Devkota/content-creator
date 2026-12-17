import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/caveat/index.css";
import "./globals.css";
import { profile } from "./portfolio";

export const metadata = {
  title: profile.name + " — Content Creator",
  description: profile.bio,
};

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
