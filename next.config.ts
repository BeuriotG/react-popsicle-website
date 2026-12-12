import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don't let `next dev` write AGENTS.md (docs pointer is in CLAUDE.md instead).
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    // Every <Image> uses quality={80}; Next 16 only allows 75 by default.
    qualities: [80],
    // AVIF first (about 40 % lighter than WebP here), WebP for older browsers.
    formats: ["image/avif", "image/webp"],
  },
  // The gallery used to be one page with ?tab=photos|videos: keep old links working.
  async redirects() {
    return [
      {
        source: "/gallery",
        has: [{ type: "query", key: "tab", value: "videos" }],
        destination: "/gallery/videos",
        permanent: true,
      },
      {
        source: "/gallery",
        destination: "/gallery/photos",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
