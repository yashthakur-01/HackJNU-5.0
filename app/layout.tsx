import type { Metadata, Viewport } from "next";
import { event } from "./event";
import { siteUrl } from "./site";
import "./globals.css";

export const viewport: Viewport = { themeColor: "#080605", colorScheme: "dark" };

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: event.title,
  description: event.description,
  applicationName: event.name,
  authors: [{ name: event.organizer }],
  publisher: event.organizer,
  category: "Technology",
  keywords: ["HackJNU 5.0", "JNU hackathon 2027", "student hackathon New Delhi", "Jawaharlal Nehru University"],
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48 64x64 128x128 256x256" }],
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#080605] text-[#f5e6d3] antialiased selection:bg-amber-600/40 selection:text-amber-100 font-sans">
        {children}
      </body>
    </html>
  );
}
