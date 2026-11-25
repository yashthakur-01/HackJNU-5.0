import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HACKJNU 5.0 | JNU's Annual Flagship Hackathon",
  description:
    "School of Engineering, Jawaharlal Nehru University presents HackJNU 5.0. Join us for a 24-Hour Hackathon with innovation, themes, prizes, and mentorship.",
  keywords: ["HackJNU", "JNU", "Hackathon 2026", "School of Engineering", "Coding"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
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
