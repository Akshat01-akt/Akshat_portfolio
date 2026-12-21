import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Without this, every Radix component ships to every page.
    optimizePackageImports: ["radix-ui"],
  },
};

export default nextConfig;
