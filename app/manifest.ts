import type { MetadataRoute } from "next";
import { event } from "./event";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: event.name,
    short_name: "HackJNU",
    description: event.description,
    lang: "en-IN",
    start_url: "/",
    display: "browser",
    background_color: "#080605",
    theme_color: "#080605",
    icons: [
      { src: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48 64x64 128x128 256x256" },
      { src: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  };
}
