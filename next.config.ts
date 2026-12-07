import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/',
        destination: '/web',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
