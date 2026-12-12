import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://trinextechnologies.com";
  const now = new Date();

  const routes = [
    "",
    "/services",
    "/services/qa-strategy",
    "/services/web-automation",
    "/services/mobile-testing",
    "/services/api-testing",
    "/services/performance-testing",
    "/services/ai-assisted-qa",
    "/projects",
    "/about",
    "/contact",
    "/privacy",
  ];

  const entries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
  }));

  projects
    .filter((project) =>
      project.publicVisibility &&
      project.publicationPermission !== "pending" &&
      project.confidentialityStatus !== "client-confidential",
    )
    .forEach((project) => {
      entries.push({
        url: `${baseUrl}/projects/${project.slug}`,
        lastModified: now,
      });
    });

  return entries;
}
