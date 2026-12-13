import type { Metadata, Viewport } from "next";
import { Geist, Caveat } from "next/font/google";
import { profile, publications, site, socials } from "@content";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { SeasonProvider } from "@/features/seasons/SeasonProvider";
import { SeasonScript } from "@/features/seasons/SeasonScript";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-hand" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s · ${profile.firstName}`,
  },
  description: site.description,
  authors: [{ name: profile.name, url: site.url }],
  keywords: [
    profile.name,
    "AI/ML Engineer",
    "AI Automation",
    "Machine Learning Researcher",
    "Hybrid Quantum-HPC",
    "AI Agents",
    "Rajshahi Bangladesh",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: profile.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = { themeColor: "#fbfaf6" };

function StructuredData() {
  const sameAs = socials
    .filter((s) => s.url.startsWith("http"))
    .map((s) => s.url);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: profile.name,
        jobTitle: profile.role,
        email: `mailto:${profile.email}`,
        url: site.url,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Rajshahi",
          addressCountry: "BD",
        },
        sameAs,
      },
      ...publications.map((pub) => ({
        "@type": "ScholarlyArticle",
        headline: pub.title,
        author: { "@type": "Person", name: profile.name },
        isPartOf: { "@type": "Periodical", name: pub.venue },
        datePublished: pub.year,
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="day"
      data-season="hemanta"
      suppressHydrationWarning
      className={`${geist.variable} ${hand.variable}`}
    >
      <head>
        <SeasonScript />
        <StructuredData />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-1.5 focus:text-xs focus:text-bg"
        >
          Skip to content
        </a>
        <SeasonProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </SeasonProvider>
      </body>
    </html>
  );
}
