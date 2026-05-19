/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Emotion JSX pragma support
  compiler: {
    emotion: true,
  },
  // Transpile packages that need it
  transpilePackages: ['@mui/material', '@mui/system', '@mui/icons-material', '@emotion/react', '@emotion/styled'],
}

module.exports = nextConfig
