import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  agentRules: false,
  async redirects() {
    return [
      { source: "/products/plain-cut-off-wheels", destination: "/products/straight-wheels", permanent: true },
      { source: "/products/plain-cut-off-wheels/:sku", destination: "/products/straight-wheels/:sku", permanent: true },
      // sizes retired when the catalogue was re-photographed: send them to the closest current page
      { source: "/products/chop-saw-cutting-wheels/300x2-5x25-4", destination: "/products/chop-saw-cutting-wheels/305x3x25-4", permanent: true },
      { source: "/products/chop-saw-cutting-wheels/500x5x40", destination: "/products/chop-saw-cutting-wheels", permanent: true },
      { source: "/products/cutting-wheels/125x1-2x22-23-wa46r", destination: "/products/cutting-wheels/125x1-2x22-23", permanent: true },
      { source: "/products/cutting-wheels/125x1-2x22-23-wa60t", destination: "/products/cutting-wheels/125x1-2x22-23", permanent: true },
      { source: "/products/cutting-wheels/125x3x22-23", destination: "/products/cutting-wheels", permanent: true },
      { source: "/products/cutting-wheels/250x1-5x25-4", destination: "/products/cutting-wheels/250x1-5x31-75", permanent: true },
      { source: "/products/cutting-wheels/180x3x22-23-stainless", destination: "/products/cutting-wheels/180x3x22-23", permanent: true },
      { source: "/products/depressed-centre-grinding-wheels/180x6-6x22-23", destination: "/products/depressed-centre-grinding-wheels/180x6x22-23", permanent: true },
      { source: "/products/swing-frame-grinding-wheels/400", destination: "/products/swing-frame-grinding-wheels/400x65x152-4", permanent: true },
    ];
  },
};

export default nextConfig;
