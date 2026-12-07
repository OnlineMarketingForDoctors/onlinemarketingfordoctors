import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import { getFooter, getNavigation, getSiteSettings } from "@/lib/content";
import "./styles/base.css";
import "./styles/site.css";
import "./styles/home.css";

export const metadata: Metadata = {
  title: {
    default: "Medical Marketing Agency | Online Marketing for Doctors & Healthcare",
    template: "%s | Online Marketing for Doctors",
  },
  description:
    "Let's fill your waiting room. Grow your practice and revenue with proven, tracked medical marketing for doctors and healthcare practices worldwide.",
  // The site stays out of search engines until launch: every page gets
  // <meta name="robots" content="noindex, nofollow">. Never remove.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [navigation, settings, footer] = await Promise.all([getNavigation(), getSiteSettings(), getFooter()]);
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/assets/fonts/montserrat-400-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/assets/fonts/oswald-500-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header navigation={navigation} settings={settings} />
        <main id="main">{children}</main>
        <Footer data={footer} settings={settings} />
        <RevealObserver />
      </body>
    </html>
  );
}
