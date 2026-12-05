import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  // Tailwind ab postcss.config.mjs (@tailwindcss/postcss) se chalta hai — custom turbopack CSS rule hata diya,
  // kyunki dev me us loader ka output purana (stale) reh jaata tha.
};

export default nextConfig;
