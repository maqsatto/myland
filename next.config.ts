import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.8.7",
    "100.103.32.81",
    "localhost",
  ],
};

export default nextConfig;
