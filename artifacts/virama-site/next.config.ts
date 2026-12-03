import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  output: "export",
  images: { unoptimized: true },
  allowedDevOrigins: ["*.replit.dev", "*.worf.replit.dev"],
  webpack(config: { resolve: { alias: Record<string, string> } }) {
    config.resolve.alias["@assets"] = path.resolve(__dirname, "../../attached_assets");
    return config;
  },
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
