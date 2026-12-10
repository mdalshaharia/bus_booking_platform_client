import path from "node:path";
import type { NextConfig } from "next";
import { z } from "zod";

const env = z
  .object({
    API_URL: z.string().url().default("http://localhost:4000"),
  })
  .parse({ API_URL: process.env.API_URL });

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: {
    root: path.resolve(__dirname, "../.."),
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${env.API_URL}/:path*`,
      },
    ];
  },
};

export default nextConfig;
