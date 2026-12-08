import type { NextConfig } from "next";
import { packages } from "./src/lib/packages";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Phones (390px at 2x to 3x) get a 780px or 1080px file; desktops up to 2560px.
    deviceSizes: [640, 780, 1080, 1440, 1920, 2560],
    // AVIF first (smallest), WebP fallback: the hotel photos are 200 KB to 1 MB JPEGs.
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Old package URLs from before the Platinum 13 / Signature 20 / Gold 30 rename.
    return [
      ...packages.map((p) => ({
        source: `/hajj-packages-2027/${p.oldSlug}`,
        destination: `/hajj-packages-2027/${p.slug}`,
        statusCode: 301 as const,
      })),
      { source: "/hajj-guide", destination: "/hajj-guide/day-by-day", statusCode: 301 as const },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
