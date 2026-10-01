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
  async headers() {
    return [
      {
        // Content-hashed rasters extracted from the motion panel SVGs.
        source: "/motion/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
