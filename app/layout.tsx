import type { Metadata, Viewport } from "next";
import { event } from "./event";
import { siteUrl } from "./site";
import "./globals.css";
import localFont from "next/font/local";

const grotesk = localFont({ src: "./fonts/grotesk.woff2", weight: "300 700", variable: "--grotesk" });
const dune = localFont({ src: "./fonts/Dune_Rise.ttf", variable: "--dune" });

export const viewport: Viewport = { themeColor: "#080605", colorScheme: "dark" };

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: event.title,
  description: event.description,
  applicationName: event.name,
  authors: [{ name: event.organizer }],
  publisher: event.organizer,
  category: "Technology",
  keywords: [
    "HackJNU 5.0",
    "JNU hackathon 2027",
    "student hackathon New Delhi",
    "Jawaharlal Nehru University",
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48 64x64 128x128 256x256" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    siteName: event.name,
    locale: "en_IN",
    url: "/",
    title: event.title,
    description: event.description,
  },
  twitter: {
    card: "summary_large_image",
    title: event.title,
    description: event.description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className="dark">
      <body className={grotesk.variable + " " + dune.variable}>{children}</body>
    </html>
  );
}
