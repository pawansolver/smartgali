import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";

const STATIC_ROUTES = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/solutions/residents", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/solutions/businesses", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/solutions/service-partners", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/solutions/societies", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/platform", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/how-it-works", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms-and-conditions", priority: 0.3, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return STATIC_ROUTES.map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
