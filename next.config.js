/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Emotion JSX pragma support
  compiler: {
    emotion: true,
  },
  // Transpile packages that need it
  transpilePackages: ['@mui/material', '@mui/system', '@mui/icons-material', '@emotion/react', '@emotion/styled'],
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.optimization.splitChunks.cacheGroups = {
        default: false,
        vendors: false,
      }
    }
    return config
  },
}

module.exports = nextConfig
