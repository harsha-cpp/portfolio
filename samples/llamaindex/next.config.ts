import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  devIndicators: false,
  reactStrictMode: true,
  turbopack: { root: __dirname },
};

export default nextConfig;
