import type { MetadataRoute } from "next";
import { projects, siteUrl } from "@data/portfolio";
import { navLinks } from "@/components/layout/nav-links";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...navLinks.map((l) => l.href), ...projects.map((p) => `/projects/${p.slug}`)].map((path) => ({ url: new URL(path, siteUrl).href }));
}
