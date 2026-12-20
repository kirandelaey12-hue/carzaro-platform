import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/carzaro-platform",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
