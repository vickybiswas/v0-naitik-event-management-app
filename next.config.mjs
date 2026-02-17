/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  swcMinify: true,
  experimental: {
    optimizePackageImports: ['@/lib'],
  },
  // Force rebuild to clear stale cache
  typescript: {
    tsconfigPath: './tsconfig.json',
  },
  webpack: (config, { isServer }) => {
    return config;
  },
}

export default nextConfig
