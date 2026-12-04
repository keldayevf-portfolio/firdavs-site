import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: { ignoreDuringBuilds: true },
  images: { unoptimized: true },
  allowedDevOrigins: [
    "pqmxmmrtqp-3000.agent37.app",
    "pv-c965a8c333a2-a37l-fb005a12-7282-4dba-8b27-4c730072e5fa.freebuff.site",
  ],
  serverExternalPackages: ["node:sqlite"],
  experimental: {
    serverActions: {
      bodySizeLimit: "12mb",
      allowedOrigins: [
        "localhost:3000",
        "127.0.0.1:3000",
        "pqmxmmrtqp-3000.agent37.app",
        "pv-c965a8c333a2-a37l-fb005a12-7282-4dba-8b27-4c730072e5fa.freebuff.site",
      ],
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
