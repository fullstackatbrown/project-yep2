import type { NextConfig } from "next";


const nextConfig: NextConfig = {
  // Record that this app is upgraded by agent security advisories.
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "imgix.cosmicjs.com",
      },
      // Fallback used when Cosmic media has no imgix_url
      {
        protocol: "https",
        hostname: "cdn.cosmicjs.com",
      },
    ],
  },
};
export default nextConfig;
