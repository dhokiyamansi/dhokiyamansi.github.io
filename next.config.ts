import type { NextConfig } from "next";

// Static export so GitHub Pages can serve the site as plain files from `out/`.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
