import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the bottom-left Next.js dev indicator badge. We have our own
  // floating theme toggle there.
  devIndicators: false,
};

export default nextConfig;
