import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/portfolio";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://frontend-two-wine-99.vercel.app"
).replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/resume`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: project.isFlagship ? 0.95 : 0.85,
  }));

  return [...staticRoutes, ...projectRoutes];
}
