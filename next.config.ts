import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  redirects() {
    return [
      {
        source: "/paket-wisata-jogja",
        destination: "/paket-wisata-jogja/1-hari",
        permanent: true,
      },
      {
        source: "/paket-wisata-jogja/keluarga",
        destination: "/paket-wisata-jogja/1-hari",
        permanent: true,
      },
      {
        source: "/paket-wisata-jogja/study-tour",
        destination: "/paket-wisata-jogja/custom",
        permanent: true,
      },
      {
        source: "/paket-wisata-jogja/paket-study-tour",
        destination: "/paket-wisata-jogja/custom",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
