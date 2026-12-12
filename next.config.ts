import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Every <Image> uses quality={80}; Next 16 only allows 75 by default.
    qualities: [80],
  },
};

export default nextConfig;
