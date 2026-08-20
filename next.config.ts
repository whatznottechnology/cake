import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Remove X-Powered-By header
  poweredByHeader: false,

  // Redirect www → non-www (permanent 308)
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.happyslices.in" }],
        destination: "https://happyslices.in/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
