import type { Metadata, Viewport } from "next";
import { Geist, Caveat } from "next/font/google";
import {
  education,
  experience,
  profile,
  publications,
  research,
  site,
  socials,
} from "@content";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { SeasonProvider } from "@/features/seasons/SeasonProvider";
import { SeasonScript } from "@/features/seasons/SeasonScript";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-hand" });

const baseUrl = site.url.replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(`${baseUrl}/`),
  title: {
    default: site.title,
    template: `%s · ${profile.firstName}`,
  },
  description: site.description,
  applicationName: profile.firstName,
  authors: [{ name: profile.name, url: `${baseUrl}/` }],
  creator: profile.name,
  publisher: profile.name,
  keywords: [
    "Romim",
    "ROMIM",
    "RHM Romim",
    "RHM-Romim",
    profile.name,
    "Md. Robiul Hasan Murshed Romim",
    "Robiul Hasan Murshed Romim",
    "Romim AI/ML Engineer",
    "Romim Researcher",
    "Romim Rajshahi",
    "AI/ML Engineer Bangladesh",
    "AI Automation Engineer",
    "Hybrid Quantum-HPC",
    "AI Agents",
    "Linkfy",
    "Varendra University",
  ],
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  verification: {
    google: "LnEML6zeyDxPrf0aepjq6onJSnYaPvVAwJ2E2IiSw7U",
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
  openGraph: {
    title: site.title,
    description: site.description,
    url: `${baseUrl}/`,
    siteName: profile.firstName,
    type: "profile",
    firstName: profile.firstName,
    username: "RHM-Romim",
    locale: "en_US",
    images: [
      {
        url: "/images/og-card.png",
        width: 1200,
        height: 630,
        alt: site.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/images/og-card.png"],
  },
};

export const viewport: Viewport = { themeColor: "#fbfaf6" };

function StructuredData() {
  const sameAs = socials
    .filter((s) => s.url.startsWith("http"))
    .map((s) => s.url);

  const personId = `${baseUrl}/#person`;
  const websiteId = `${baseUrl}/#website`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: profile.firstName,
        alternateName: ["RHM Romim", profile.name, `${profile.firstName} Portfolio`],
        url: `${baseUrl}/`,
        description: site.description,
        inLanguage: "en-US",
      },
      {
        "@type": "ProfilePage",
        "@id": `${baseUrl}/#profilepage`,
        url: `${baseUrl}/`,
        name: site.title,
        description: site.description,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        givenName: "MD Robiul Hasan Murshed",
        familyName: profile.firstName,
        alternateName: [
          "Romim",
          "ROMIM",
          "RHM Romim",
          "RHM-Romim",
          "Md. Robiul Hasan Murshed Romim",
          "Robiul Hasan Murshed Romim",
        ],
        jobTitle: profile.role,
        description: site.description,
        email: `mailto:${profile.email}`,
        url: `${baseUrl}/`,
        image: `${baseUrl}/images/portrait.jpg`,
        worksFor: experience.map((e) => ({
          "@type": "Organization",
          name: e.company,
        })),
        alumniOf: education.map((ed) => ({
          "@type": "CollegeOrUniversity",
          name: ed.institution,
        })),
        knowsAbout: [
          ...research.interests,
          "Machine Learning",
          "Deep Learning",
          "Large Language Models",
          "Python",
          "XGBoost",
        ],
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
        author: { "@id": personId },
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
