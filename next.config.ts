import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Lets app/global-not-found.tsx serve unknown addresses, since the site and
    // the studio have separate root layouts.
    globalNotFound: true,
  },

  images: {
    // Images uploaded in the studio are served from Sanity's CDN.
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },

  // Addresses of the old pages, sent on to the pages that replaced them.
  async redirects() {
    return [
      { source: "/team", destination: "/about/team", permanent: true },
      { source: "/alumni", destination: "/about/team", permanent: true },
      { source: "/facilities", destination: "/about/facilities", permanent: true },
      { source: "/careers", destination: "/opportunities", permanent: true },
    ];
  },
};

export default nextConfig;
