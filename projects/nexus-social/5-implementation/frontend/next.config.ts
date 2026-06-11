import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    domains: ['cdn.nexussocial.app', 's3.amazonaws.com'],
  },
  async rewrites() {
    return [];
  },
};

export default nextConfig;
