import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // No eslint config is included in this scaffold — add one and flip this
    // back on whenever you want lint-on-build.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
