import type { NextConfig } from "next";

/**
 * Next.js configuration optimized for performance and Lighthouse scores.
 * 
 * Optimizations:
 * - React strict mode for better development experience
 * - Console removal in production for smaller bundle
 * - Image optimization enabled
 * - Compression enabled
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  // Performance optimizations
  compress: true,
  poweredByHeader: false,
  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60,
  },
  // Experimental features for better performance
  experimental: {
    optimizePackageImports: ["lucide-react", "@radix-ui/react-dialog", "@radix-ui/react-popover", "@radix-ui/react-tooltip"],
  },
};

export default nextConfig;
