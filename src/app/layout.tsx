import type { Metadata } from "next";
import { Funnel_Display, Funnel_Sans, Geist_Mono } from "next/font/google";

import { profile } from "@content/profile";
import { RevealOnScroll, SiteFooter, SiteHeader } from "@/features/site-shell";

import { baseOpenGraph } from "@/app/site-metadata";

import "./globals.css";

const displayFont = Funnel_Display({
  subsets: ["latin"],
  variable: "--font-funnel-display",
});
const bodyFont = Funnel_Sans({
  subsets: ["latin"],
  variable: "--font-funnel-sans",
});
const monoFont = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const siteTitle = `${profile.name}: ${profile.headline.lead} ${profile.headline.emphasis}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: siteTitle, template: `%s · ${profile.name}` },
  description: profile.description,
  // og:title and og:description follow each page's title and description.
  openGraph: baseOpenGraph,
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Lets Next.js turn smooth scrolling off during route changes.
      data-scroll-behavior="smooth"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} scroll-pt-24 motion-safe:scroll-smooth`}
    >
      <body
        // The footer's "Back to top" link targets the body.
        id="top"
        className="bg-background text-body text-foreground antialiased"
      >
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-20 rounded-full bg-accent px-4 py-2 text-ui font-semibold text-on-accent focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader name={profile.name} contact={profile.contact} />
        <main id="main">{children}</main>
        <SiteFooter
          name={profile.name}
          location={profile.location}
          contact={profile.contact}
        />
        <RevealOnScroll />
      </body>
    </html>
  );
}
