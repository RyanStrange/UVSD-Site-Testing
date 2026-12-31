// The site's public address, for absolute links in the sitemap and social previews.
// Set SITE_URL (for example https://uvsd.ca) on the real site's Vercel project.
// Setting it also lets search engines index the site; see src/app/robots.ts.
export const canonicalUrl = process.env.SITE_URL?.replace(/\/$/, "");

export const siteUrl =
  canonicalUrl ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
