import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // AVIF first: noticeably smaller screenshots on every device that supports it.
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
