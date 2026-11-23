import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don't auto-generate AGENTS.md / CLAUDE.md when running `next dev`
  agentRules: false,
  // Record that this app is upgraded by agent security advisories.
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    // Cosmic serves images from Imgix. next/image refuses unknown hosts,
    // so allow the Cosmic domains used by the marketplace objects.
    remotePatterns: [
      { protocol: "https", hostname: "imgix.cosmicjs.com" },
      { protocol: "https", hostname: "cdn.cosmicjs.com" },
    ],
  },
};

export default nextConfig;
