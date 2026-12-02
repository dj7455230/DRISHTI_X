import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/sign-in",
        destination: "/login",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    const backendUrl = (process.env.BACKEND_URL || "http://localhost:8000").replace(/\/$/, "");
    return [
      {
        source: "/docs",
        destination: `${backendUrl}/api/docs`,
      },
      {
        source: "/api/docs",
        destination: `${backendUrl}/api/docs`,
      },
      {
        source: "/api/openapi.json",
        destination: `${backendUrl}/api/openapi.json`,
      },
      {
        source: "/uploads/:path*",
        destination: `${backendUrl}/uploads/:path*`,
      },
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
