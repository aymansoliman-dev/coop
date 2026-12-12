import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.1.6"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatar.vercel.sh",
      },
      {
        protocol: "https",
        hostname: "2gt3gio2sceffbql.public.blob.vercel-storage.com",
      },
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
      },
      {
        protocol: "https",
        hostname: "cdn.simpleicons.org",
      },
    ],
    qualities: [75, 100],
  },
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "header", key: "user-agent", value: ".*CoopMobile.*" }],
        destination: "/login",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
