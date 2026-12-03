import type { MetadataRoute } from "next";
import { packages } from "@/lib/packages";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-03");
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    page("", 1, "weekly"),
    page("/hajj-packages-2027", 0.9, "weekly"),
    ...packages.map((p) => page(`/hajj-packages-2027/${p.slug}`, 0.9, "weekly")),
    page("/hotels", 0.8),
    page("/hajj-guide/day-by-day", 0.8),
    page("/about", 0.6),
    page("/faq", 0.6),
    page("/contact", 0.7),
    page("/refund-policy", 0.3, "yearly"),
    page("/terms", 0.3, "yearly"),
    page("/privacy-policy", 0.2, "yearly"),
  ];
}
