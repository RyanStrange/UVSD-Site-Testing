import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/site";

// Search engines may index the site only where SITE_URL is set (the real site).
// Everywhere else (the test site, preview deploys, local) they're asked to stay
// out, so copies of the site don't compete with the real one in search results.
export default function robots(): MetadataRoute.Robots {
  if (!canonicalUrl) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/studio", "/api"] },
    sitemap: `${canonicalUrl}/sitemap.xml`,
  };
}
