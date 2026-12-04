import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/admin",
        destination: "/admin/index.html",
      },
      {
        source: "/admin/",
        destination: "/admin/index.html",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/education",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/education.html",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/experience",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/experience.html",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/projects",
        destination: "/research",
        permanent: true,
      },
      {
        source: "/projects.html",
        destination: "/research",
        permanent: true,
      },
      {
        source: "/publications",
        destination: "/research",
        permanent: true,
      },
      {
        source: "/publications.html",
        destination: "/research",
        permanent: true,
      },
      {
        source: "/about.html",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/research.html",
        destination: "/research",
        permanent: true,
      },
      {
        source: "/blog.html",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/contact.html",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
