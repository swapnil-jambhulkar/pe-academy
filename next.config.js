/** @type {import('next').NextConfig} */
const path = require("path");

const nextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  async redirects() {
    return [
      {
        source: "/apply",
        destination: "https://forms.gle/TAnLstv7bMcbSVHs8",
        permanent: false,
      },
      {
        source: "/apply/:path*",
        destination: "https://forms.gle/TAnLstv7bMcbSVHs8",
        permanent: false,
      },
      {
        source: "/cohort",
        destination: "/apprenticeship",
        permanent: false,
      },
      {
        source: "/cohort/:path*",
        destination: "/apprenticeship",
        permanent: false,
      },
      {
        source: "/starter-kit",
        destination: "/pgp",
        permanent: true,
      },
      {
        source: "/starter-kit/:path*",
        destination: "/pgp",
        permanent: true,
      },
      {
        source: "/resources",
        destination: "/insights",
        permanent: true,
      },
      {
        source: "/resources/:path*",
        destination: "/insights",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

module.exports = nextConfig;
