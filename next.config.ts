import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Sanity CDN and YouTube already serve resized/encoded images.
    // Bypass Vercel's image optimizer to avoid a second transformation
    // and unnecessary Vercel Image Optimization usage.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],
  },
};

export default nextConfig;
