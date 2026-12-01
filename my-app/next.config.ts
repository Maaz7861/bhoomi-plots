import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-hosted on the Hostinger k3s cluster (Docker image runs `node server.js`).
  output: "standalone",
  async redirects() {
    // The home page lives at "/" now; keep old links to /Home working with one permanent hop.
    return [
      { source: '/Home', destination: '/', permanent: true },
      { source: '/home', destination: '/', permanent: true },
    ];
  },
  async headers() {
    // Files in /public get `max-age=0, must-revalidate` by default, so every visitor and every bot re-asks for each
    // image and video on every page view. These files are not fingerprinted, so keep the cache to a day in the browser
    // and a week at the Cloudflare edge instead of "immutable". Pages (HTML) and /_next/static are not touched here.
    const cache = [{ key: 'Cache-Control', value: 'public, max-age=86400, s-maxage=604800' }];
    return [
      { source: '/assets/:path*', headers: cache },
      { source: '/gallery/:file(.+\\.(?:jpg|jpeg|png|webp|svg|gif))', headers: cache },
      { source: '/projects/:file(.+\\.(?:jpg|jpeg|png|webp|svg|gif))', headers: cache },
    ];
  },
};

export default nextConfig;
