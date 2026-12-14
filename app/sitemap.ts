import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/seo";

const INDEXABLE_ROUTES = [
  { path: "/", changeFrequency: "weekly" as const, priority: 1.0 },
  { path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/services", changeFrequency: "weekly" as const, priority: 0.9 },
  {
    path: "/services/international-recruitment",
    changeFrequency: "monthly" as const,
    priority: 0.85,
  },
  {
    path: "/services/turnkey-solutions",
    changeFrequency: "monthly" as const,
    priority: 0.85,
  },
  {
    path: "/services/construction-recruitment",
    changeFrequency: "monthly" as const,
    priority: 0.85,
  },
  {
    path: "/services/europe-staffing",
    changeFrequency: "monthly" as const,
    priority: 0.85,
  },
  {
    path: "/services/deputation-manpower",
    changeFrequency: "monthly" as const,
    priority: 0.85,
  },
  {
    path: "/services/national-recruitment",
    changeFrequency: "monthly" as const,
    priority: 0.85,
  },
  { path: "/industries", changeFrequency: "weekly" as const, priority: 0.9 },
  {
    path: "/industries/construction",
    changeFrequency: "monthly" as const,
    priority: 0.85,
  },
  {
    path: "/industries/facilities-management",
    changeFrequency: "monthly" as const,
    priority: 0.85,
  },
  {
    path: "/industries/engineering",
    changeFrequency: "monthly" as const,
    priority: 0.85,
  },
  {
    path: "/industries/security",
    changeFrequency: "monthly" as const,
    priority: 0.85,
  },
  { path: "/our-clients", changeFrequency: "monthly" as const, priority: 0.8 },
  {
    path: "/where-we-source-serve",
    changeFrequency: "monthly" as const,
    priority: 0.8,
  },
  { path: "/careers", changeFrequency: "monthly" as const, priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/partner", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/privacy-policy", changeFrequency: "yearly" as const, priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly" as const, priority: 0.3 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-14T00:00:00Z");

  return INDEXABLE_ROUTES.map((route) => ({
    url: route.path === "/" ? SITE_URL : `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
