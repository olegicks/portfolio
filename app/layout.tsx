import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { SITE_URL } from "@/lib/site";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const title = "Oleh Shynkaryk | AI & Software Development";
const description =
  "Computer science student in Vienna building AI products end to end: LLM agents, RAG, evaluations, Python backends and security.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  authors: [{ name: "Oleh Shynkaryk", url: "https://github.com/olegicks" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Oleh Shynkaryk",
    title,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#0f1b2e",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a
          href="#projects"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-signal px-4 py-2 text-sm font-medium text-night transition-transform focus-visible:translate-y-0"
        >
          Skip to projects
        </a>
        {/* The hero waits for its intro script; without JavaScript, show it as is */}
        <noscript>
          <style>{"#hero{visibility:visible!important}"}</style>
        </noscript>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
