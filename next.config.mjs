import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    // Next 16.2 — opt into React ViewTransition navigation support
    viewTransition: true,
  },
  turbopack: {
    root: import.meta.dirname,
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
