/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['via.placeholder.com', 'images.unsplash.com'],
    unoptimized: false,
  },
  env: {
    NEXT_PUBLIC_MONGODB_URI: process.env.MONGODB_URI,
    NEXT_PUBLIC_SITE_NAME: 'Sri Renuka Enterprises',
  },
};

module.exports = nextConfig;
