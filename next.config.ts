import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the old site's URL style: /about-us/, /services/ and so on.
  trailingSlash: true,
  // The site stays out of search engines until launch. vercel.json sends the
  // same header on Vercel; this covers `next start` and any other host.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
    ];
  },
};

export default nextConfig;
