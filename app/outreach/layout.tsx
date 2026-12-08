import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "../globals.css";
import { ViewMemory } from "@/components/internal/ViewMemory";

// /outreach is the internal sales and distribution workspace. Like /finance it
// sits outside app/[locale] (English-only, no next-intl), has its own root
// layout, and is gated by the shared internal session in proxy.ts.

const rubik = localFont({
  src: [
    { path: "../../public/fonts/rubik/rubik-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/rubik/rubik-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/rubik/rubik-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/rubik/rubik-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/rubik/rubik-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-rubik",
  display: "swap",
});

const pressStart2P = localFont({
  src: "../../public/fonts/press-start-2p/press-start-2p-latin-400-normal.woff2",
  variable: "--font-press-start-2p",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Outreach · PRIONATION.io",
  description: "Internal outreach dashboard.",
  robots: { index: false, follow: false, nocache: true },
  // The brand mark with a padlock: internal pages are told apart from the public site in a tab.
  icons: {
    icon: [
      { url: "/internal/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/internal/favicon-64x64.png", sizes: "64x64", type: "image/png" },
    ],
    shortcut: "/internal/favicon-32x32.png",
    apple: "/internal/apple-touch-icon.png",
  },
};

// viewportFit "cover" lets the bottom bar sit above the iPhone home indicator (safe-area insets).
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#08090d" };

export default function OutreachRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${rubik.variable} ${pressStart2P.variable}`}>
      <body suppressHydrationWarning className="bg-bg text-white font-sans antialiased min-h-screen">
        <ViewMemory />
        {children}
      </body>
    </html>
  );
}
