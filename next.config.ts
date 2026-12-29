import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the regular Next.js deployment, with an optional static mirror.
  output: process.env.STATIC_EXPORT === "1" ? "export" : undefined,
  images: { unoptimized: true },
  devIndicators: false,
};

export default nextConfig;
