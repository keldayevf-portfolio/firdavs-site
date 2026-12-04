import type { MetadataRoute } from "next";
import { listArticles, listProjects } from "@/lib/data";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL || "http://localhost:3000";
  const staticRoutes = ["", "/projects", "/lab", "/journal", "/about", "/resume", "/contact"].map(
    (route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    }),
  );

  let dynamicRoutes: MetadataRoute.Sitemap = [];
  try {
    dynamicRoutes = [
      ...listProjects().map((project) => ({
        url: `${base}/projects/${project.slug}`,
        lastModified: new Date(project.created_at),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
      ...listArticles().map((article) => ({
        url: `${base}/journal/${article.slug}`,
        lastModified: new Date(article.published_at),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ];
  } catch {
    dynamicRoutes = [];
  }

  return [...staticRoutes, ...dynamicRoutes];
}
