import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  serverExternalPackages: ['@prisma/client', 'prisma'],
  // Configure for Vercel deployment
  env: {
    DATABASE_URL: process.env.DATABASE_URL || 'file:./dev.db',
  },
};

export default nextConfig;
