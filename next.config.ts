import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" }
        ]
      },
      {
        source: "/:dir(images|videos)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }]
      }
    ];
  },
  async redirects() {
    return [
      {
        source: "/booking",
        destination: "/book",
        permanent: true
      },
      {
        source: "/about-us",
        destination: "/about",
        permanent: true
      },
      {
        source: "/2025/01/22/hello-world",
        destination: "/",
        permanent: true
      }
    ];
  }
};

export default nextConfig;
