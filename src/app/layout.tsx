import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@content";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { SeasonProvider } from "@/features/seasons/SeasonProvider";
import { SeasonScript } from "@/features/seasons/SeasonScript";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: { title: site.title, description: site.description, type: "website" },
};

export const viewport: Viewport = { themeColor: site.themeColor };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="day"
      data-season="hemanta"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable}`}
    >
      <head>
        <SeasonScript />
      </head>
      <body>
        <SeasonProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </SeasonProvider>
      </body>
    </html>
  );
}
