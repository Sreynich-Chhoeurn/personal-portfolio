import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [
    {
      url: "https://your-portfolio.vercel.app",
      lastModified: new Date(),
      priority: 1,
    },
  ];

  return routes.concat(
    projects.map((project) => ({
      url: `https://your-portfolio.vercel.app/projects/${project.slug}`,
      lastModified: new Date(),
      priority: 0.8,
    })),
  );
}
