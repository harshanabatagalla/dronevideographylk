import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Do not tell every visitor which framework runs the site.
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // The browser must trust the declared file type, never guess one.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Only this site may put its own pages in a frame (stops clickjacking).
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  // Old addresses that moved; keep the links working.
  async redirects() {
    return [
      { source: "/fleet/skymaster-pro", destination: "/fleet/dji-air-3", permanent: true },
      { source: "/fleet/cinema-drone", destination: "/fleet/dji-air-3", permanent: true },
      { source: "/fleet/coastal-cruiser", destination: "/fleet/dji-mini-2", permanent: true },
      { source: "/fleet/compact-drone", destination: "/fleet/dji-mini-2", permanent: true },
      { source: "/fleet/summit-explorer", destination: "/fleet/dji-mavic-4-pro", permanent: true },
      { source: "/fleet/long-range-6k-drone", destination: "/fleet/dji-mavic-4-pro", permanent: true },
      { source: "/fleet/dji-mavic-2-pro", destination: "/fleet", permanent: true },
      // The drone shop closed on 2026-12-31 so the site can focus on filming. Its old pages
      // (the list, the cart and every product) send visitors to the services instead.
      { source: "/shop", destination: "/services", permanent: true },
      { source: "/shop/:path*", destination: "/services", permanent: true },
      { source: "/agent/shop", destination: "/agent/services", permanent: true },
      { source: "/agent/shop/:path*", destination: "/agent/services", permanent: true },
    ];
  },
  images: {
    // Default deviceSizes tops out at 3840 (4K), which nothing on this site
    // ever needs: the widest any <Image> is ever rendered is 100vw on a
    // mobile/tablet breakpoint or 50vw on desktop, so even a 3x-DPR phone
    // never legitimately requests past ~2048px. Dropping the 3840 tier
    // removes a wasted candidate from every responsive image's srcset.
    // 1440 and 1600 cover common laptop widths, which otherwise jumped straight
    // from 1200 to 1920.
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1600, 1920, 2048],
    // 448 and 512 fill the gap between 384 and 640, so grid photos rendered at
    // about 440 to 500 device pixels no longer download a 640px file.
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 448, 512],
    // 60 is used for the hero poster (under a dark gradient overlay) and for grid
    // thumbnails; full-size views use the default 75.
    qualities: [60, 75],
    // Keep optimized images for 31 days instead of the 4 hour default. This
    // max-age is also sent to Cloudflare and browsers, so repeat visitors stop
    // revalidating every photo. Safe because source files never change in
    // place: repo media is replaced under a new name and admin uploads get a
    // random UUID filename.
    minimumCacheTTL: 2678400,
    // Allow optimized remote images. Replace/extend with your CDN (Bunny,
    // Cloudflare R2, Cloudinary) when wiring real media in Phase 2.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
      // Uploads are stored on this site. If they move to Supabase Storage, add
      // the project's own host here, never "*.supabase.co": that would let this
      // site resize and serve pictures from anyone's project.
    ],
  },
};

export default nextConfig;
