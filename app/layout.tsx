import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, EB_Garamond, Kalam, Mulish } from "next/font/google";
import Footer from "@/components/Footer";
import FooterGate from "@/components/FooterGate";
import Nav from "@/components/Nav";
import NavGate from "@/components/NavGate";
import Reveal from "@/components/v3/Reveal";
import { isDemo } from "@/lib/db";
import { themeHeadScript } from "@/lib/daylight";
import { site } from "@/lib/site";
import "./globals.css";
import "./v3.css";

// Type: "Hymn book". Cormorant Garamond for headings and emphasis, Mulish for text and buttons, EB Garamond for stories.
const sans = Mulish({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
const serif = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const body = EB_Garamond({ subsets: ["latin", "latin-ext"], weight: ["400"], style: ["normal", "italic"], variable: "--font-body", display: "swap" });
const hand = Kalam({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-hand", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Real Christian Testimonies from Nigeria`, template: `%s | ${site.name}` },
  description: "Read first-hand Christian testimonies of healing, provision, deliverance and salvation from Nigeria and beyond. Checked by a person. Share yours free.",
  applicationName: site.name,
  openGraph: { siteName: site.name, type: "website", locale: "en_NG" },
  twitter: { card: "summary_large_image" },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f7f9" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1020" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Apply the time-of-day theme (or a recent manual pick) before the first paint, so nobody sees the wrong theme flash.
// Also arm the scroll reveal before first paint (so cards don't flash in and then hide), with a fallback if the app never starts.
const themeScript = themeHeadScript + `if("IntersectionObserver"in window){var r=document.documentElement;r.classList.add("reveal-ready");setTimeout(function(){if(!window.__reveal)r.classList.remove("reveal-ready")},3000)}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={`${sans.variable} ${serif.variable} ${body.variable} ${hand.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        {isDemo() && <div className="demo-banner">Preview mode: sample stories are shown and nothing you submit is saved yet.</div>}
        <NavGate><Nav /></NavGate>
        <main id="main">{children}</main>
        <FooterGate><Footer /></FooterGate>
        <Reveal />
      </body>
    </html>
  );
}
