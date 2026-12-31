import type { NextConfig } from "next";

// GitHub Pages project sites are served from /<repo-name>/, so the deploy
// workflow sets NEXT_PUBLIC_BASE_PATH=/carspec-library. Local builds and a
// future custom domain leave it unset and serve from the root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
};

export default nextConfig;
