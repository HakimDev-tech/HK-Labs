import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { buildCanonicalUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/work",
    "/services",
    "/about",
    "/contact",
    ...projects.map((p) => `/work/${p.slug}`),
  ];

  return routes.map((route) => ({
    url: buildCanonicalUrl(route),
    lastModified: new Date(),
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : route === "/work" ? 0.8 : 0.6,
  }));
}
