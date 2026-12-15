import type { MetadataRoute } from "next";
import { projects } from "@/data/content";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const home: MetadataRoute.Sitemap[number] = {
    url: base,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
  };

  const caseStudies: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${base}/work/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "yearly",
    priority: 0.8,
  }));

  return [home, ...caseStudies];
}
