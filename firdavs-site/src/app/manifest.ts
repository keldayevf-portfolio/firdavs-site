import type { MetadataRoute } from "next";

// PWA manifest — /manifest.webmanifest manzilida beriladi.
// Ikonkalar public/icons da (brend: to‘q fon + "FD" belgisi).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Firdavs.dev — portfolio",
    short_name: "Firdavs",
    description:
      "Personal site and projects of Firdavs — software engineering student and developer.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#07080a",
    theme_color: "#07080a",
    lang: "en",
    dir: "ltr",
    categories: ["portfolio", "developer", "education"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
