import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { getMissionSlugs } from "@/sanity/lib/content";

// Every public page, for search engines. Mission pages come from Sanity, so new
// missions are added automatically (the sitemap revalidates like the pages do).
export const revalidate = 60;

const pages = [
  "/",
  "/missions",
  "/missions/past-projects",
  "/about",
  "/about/team",
  "/about/facilities",
  "/opportunities",
  "/sponsors",
  "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const missions = (await getMissionSlugs()).map((slug) => `/missions/${slug}`);

  return [...pages, ...missions].map((path) => ({ url: `${siteUrl}${path}` }));
}
