import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION } from "@/lib/seo";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Daniel Kemboi, full-stack developer",
    short_name: "Daniel Kemboi",
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "browser",
    background_color: "#fbfcfc",
    theme_color: "#fbfcfc",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
