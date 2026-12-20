import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const ROUTES = [
  "",
  "/about",
  "/capabilities",
  "/b2b",
  "/consumer",
  "/global-reach",
  "/quality",
  "/resources",
  "/contact",
  "/feasibility",
  "/vendors",
  "/join-panel",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ROUTES.map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/feasibility" ? 0.9 : 0.75,
  }));
}
