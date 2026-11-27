import type { MetadataRoute } from "next";
import { siteConfig } from "@/src/config/site";
import { countries } from "@/src/data/countries";
import { services } from "@/src/data/services";
import { blogPosts } from "@/src/data/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    "/",
    "/about/",
    "/destinations/",
    "/services/",
    "/study/",
    "/work/",
    "/visit/",
    "/coaching/",
    "/eligibility/",
    "/testimonials/",
    "/blog/",
    "/contact/",
    "/privacy-policy/",
    "/terms-and-conditions/",
    "/refund-policy/",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));

  countries.forEach((c) => {
    entries.push({
      url: `${base}/destinations/${c.slug}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  });

  services.forEach((s) => {
    entries.push({
      url: `${base}/services/${s.slug}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  });

  blogPosts.forEach((p) => {
    entries.push({
      url: `${base}/blog/${p.slug}/`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  });

  return entries;
}
