import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typedRoutes: false,
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    domains: ["wxpmspqhqdfszhcrajei.supabase.co"],
  },
};

export default nextConfig;
