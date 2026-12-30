import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 92],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  // Permanent redirects for pages hidden from the nav.
  // Keeps Google/old links from landing on dead-end pages — they bounce
  // to the matching section anchor on the home page instead.
  async redirects() {
    return [
      {
        source: "/services",
        destination: "/#services",
        permanent: true,
      },
      {
        source: "/products",
        destination: "/#products",
        permanent: true,
      },
      {
        source: "/products/:slug*",
        destination: "/#products",
        permanent: true,
      },
      {
        source: "/projects",
        destination: "/",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/",
        permanent: true,
      },
      // Temporary (307): Google indexed these while the pages were briefly live.
      // Remove each one when its pages ship again.
      {
        source: "/blog/:path*",
        destination: "/",
        permanent: false,
      },
      {
        source: "/service-areas/:path*",
        destination: "/#service-areas",
        permanent: false,
      },
      {
        source: "/brands",
        destination: "/",
        permanent: false,
      },
      {
        source: "/reviews",
        destination: "/",
        permanent: false,
      },
      {
        source: "/estimate",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
