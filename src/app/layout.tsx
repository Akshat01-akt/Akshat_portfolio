import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { profile, siteUrl } from "@data/portfolio";
import { CustomCursor } from "@/components/layout/custom-cursor";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Providers } from "@/components/layout/providers";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { Splash, splashScript } from "@/components/layout/splash";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"] });
const body = Instrument_Sans({ variable: "--font-body", subsets: ["latin"] });

const title = `${profile.name}, ${profile.roles.join(" and ")}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.summary,
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: profile.name, title, description: profile.summary, url: "./" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070b1a" },
    { media: "(prefers-color-scheme: light)", color: "#f5f6fc" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.roles,
  email: `mailto:${profile.email}`,
  url: siteUrl,
  ...(profile.photoUrl && { image: new URL(profile.photoUrl, siteUrl).href }),
  sameAs: [profile.github, profile.linkedin],
  address: { "@type": "PostalAddress", addressLocality: "Kanpur", addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: splashScript }} />
        <noscript><style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style></noscript>
      </head>
      <body className="flex min-h-svh flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <Providers>
          <a href="#content" className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-lg bg-foreground px-4 py-2 font-medium text-background focus:translate-y-0">
            Skip to content
          </a>
          <Navbar />
          {children}
          <Footer />
          <SmoothScroll />
          <CustomCursor />
        </Providers>
        <div className="grain" aria-hidden />
        <Splash />
      </body>
    </html>
  );
}
