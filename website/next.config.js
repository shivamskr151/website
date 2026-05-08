/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  distDir: '.next',
  images: {
    unoptimized: true,
  },
  // Ensure trailing slashes are used
  trailingSlash: true,
  // Disable source maps in production
  productionBrowserSourceMaps: false,
  env: {
    backend_url: process.env.NEXT_PUBLIC_API_URL
  }
};

module.exports = nextConfig;
