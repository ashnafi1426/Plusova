import type { MetadataRoute } from "next";

// TODO: Complete PWA icons and metadata in later prompts.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Key Digital Marketing",
    short_name: "Key Digital",
    description: "Digital marketing agency in Ethiopia.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#D9A441",
    icons: [
      {
        src: "/brand/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
