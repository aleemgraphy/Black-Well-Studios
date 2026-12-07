import type { MetadataRoute } from "next";
import { projects, services, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "", priority: 1 },
    { path: "/work", priority: 0.9 },
    { path: "/studio", priority: 0.8 },
    { path: "/services", priority: 0.9 },
    { path: "/contact", priority: 0.8 },
  ];

  const staticEntries = staticRoutes.map((route) => ({
    url: `${site.url}${route.path}`,
    lastModified: new Date("2026-12-01"),
    changeFrequency: "monthly" as const,
    priority: route.priority,
  }));

  const projectEntries = projects.map((project) => ({
    url: `${site.url}/work/${project.slug}`,
    lastModified: new Date("2026-12-01"),
    changeFrequency: "yearly" as const,
    priority: 0.7,
  }));

  const serviceEntries = services.map((service) => ({
    url: `${site.url}/services/${service.slug}`,
    lastModified: new Date("2026-12-01"),
    changeFrequency: "yearly" as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...projectEntries, ...serviceEntries];
}
