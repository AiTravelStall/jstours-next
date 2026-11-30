import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "JS Tours",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#123d2a",
    icons: [{ src: "/icon.jpg", sizes: "150x150", type: "image/jpeg" }],
  };
}
