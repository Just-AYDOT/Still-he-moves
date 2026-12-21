import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Charis_SIL, Fira_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import { ModalStateProvider } from "@/components/ModalState";
import FooterGate from "@/components/FooterGate";
import Nav from "@/components/Nav";
import NavGate from "@/components/NavGate";
import Reveal from "@/components/v3/Reveal";
import { isDemo } from "@/lib/db";
import { themeHeadScript } from "@/lib/daylight";
import { site } from "@/lib/site";
import "./globals.css";
import "./v3.css";

// Type: Charis SIL for headings, stories and quotes; Fira Sans for the interface. Both draw Yorùbá, Igbo and Hausa letters
// (ẹ ọ ṣ ń ị ụ ṅ ɓ ɗ ƙ ƴ) and stacked tone marks, so storytellers' names and words render properly.
const sans = Fira_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
const serif = Charis_SIL({ subsets: ["latin", "latin-ext"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Real Christian Stories from All Over the World`, template: `%s | ${site.name}` },
  description: "Read first-hand Christian testimonies of healing, provision, deliverance and salvation from all over the world. Checked by a person. Share yours free.",
  applicationName: site.name,
  openGraph: { siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image" },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff8f6" },
    { media: "(prefers-color-scheme: dark)", color: "#19120f" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Apply the time-of-day theme (or a recent manual pick) before the first paint, so nobody sees the wrong theme flash.
// Also arm the scroll reveal before first paint (so cards don't flash in and then hide), with a fallback if the app never starts.
const themeScript = themeHeadScript + `if("IntersectionObserver"in window){var r=document.documentElement;r.classList.add("reveal-ready");setTimeout(function(){if(!window.__reveal)r.classList.remove("reveal-ready")},3000)}`;

export default function RootLayout({ children, modal }: { children: React.ReactNode; modal: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ModalStateProvider>
        <a href="#main" className="skip">Skip to content</a>
        {isDemo() && <div className="demo-banner">Preview mode: sample stories are shown and nothing you submit is saved yet.</div>}
        <NavGate><Nav /></NavGate>
        {/* Page changes: the old page fades out fast, the new one fades in and settles up a few pixels. Header and footer stay put. */}
        <main id="main"><ViewTransition default="none" update="page" enter="page" exit="page">{children}</ViewTransition></main>
        <FooterGate><Footer /></FooterGate>
        {modal}
        <Reveal />
        <Analytics />
        <SpeedInsights />
        </ModalStateProvider>
      </body>
    </html>
  );
}
