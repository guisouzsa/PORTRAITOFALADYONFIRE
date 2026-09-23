import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { modules } from "@/data/modules";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...modules.map((module) => ({
      url: `${SITE_URL}/atlas/${module.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
