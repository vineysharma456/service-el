import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // fully static
  images: { unoptimized: true }, // required for static export
  trailingSlash: true,
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
