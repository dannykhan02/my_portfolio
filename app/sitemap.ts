import type { MetadataRoute } from "next";
import { projectOrder } from "@/content/site";
import { SITE_URL, projectUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...projectOrder().map((slug, i) => ({
      url: `${SITE_URL}${projectUrl(slug)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: i < 5 ? 0.8 : 0.6,
    })),
  ];
}
