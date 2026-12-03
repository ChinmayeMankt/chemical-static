// The root layout: fonts, page metadata for search, WhatsApp and X previews, and the base page shell.

import type { Metadata, Viewport } from "next"; // types for metadata and viewport settings
import { Inter, Source_Serif_4 } from "next/font/google"; // self hosted fonts, downloaded at build time
import "./globals.css"; // global styles and Tailwind

// Sans serif font for body text.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" }); // exposes a CSS variable
// Serif font for headings, for an editorial feel.
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-source-serif" }); // exposes a CSS variable

// Canonical production URL. NEXT_PUBLIC_SITE_URL can override this if the project name has to change.
const PRODUCTION_URL = "https://chemical-static.vercel.app"; // reserved production subdomain once the Vercel project exists
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? PRODUCTION_URL; // WhatsApp and X previews need an absolute URL

// Shared text used in several metadata fields.
const title = "Chemical Static"; // page title
const description = "Why constructive criticism can feel like a personal attack when your biological baseline is depleted, and how to decode Indian lab ranges for ferritin, B12 and vitamin D."; // WhatsApp and search description, written without an em dash

// Metadata Next.js turns into head tags, including Open Graph for WhatsApp and Twitter cards for X.
export const metadata: Metadata = { // start of metadata
  metadataBase: new URL(siteUrl), // makes image links absolute, which WhatsApp needs
  title, // browser tab title
  description, // search and preview description
  authors: [{ name: "Chinmaye Mankatalia" }], // author tag
  openGraph: { title, description, type: "article", locale: "en_IN", siteName: title, url: "/" }, // Open Graph tags; the image comes from opengraph-image.tsx
  twitter: { card: "summary_large_image", title, description }, // X card; the image comes from twitter-image.tsx
}; // end of metadata

// Viewport settings for mobile and the browser bar colour.
export const viewport: Viewport = { themeColor: "#FAFAFA", width: "device-width", initialScale: 1 }; // mobile friendly viewport

// The layout component wraps every page.
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { // receives the page content
  return ( // start of markup
    <html lang="en-IN" className={`${inter.variable} ${serif.variable}`}> {/* document root with font variables */}
      <body className="bg-[#FAFAFA] font-sans text-[#111827] antialiased">{children}</body> {/* page background and text colour from the design spec */}
    </html> /* end of document */
  ); // end of markup
} // end of RootLayout
