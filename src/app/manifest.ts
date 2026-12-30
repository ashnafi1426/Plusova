import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Plusova Media Solution",
    short_name: "Plusova",
    description:
      "Websites, branding, digital marketing, and business training for Ethiopian businesses.",
    start_url: "/",
    display: "standalone",
    background_color: "#F6F2E9",
    theme_color: "#0A5666",
    icons: [
      {
        src: "/brand/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
