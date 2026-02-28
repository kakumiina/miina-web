import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/miina-web",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
