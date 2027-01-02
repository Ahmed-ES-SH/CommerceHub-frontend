import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The demo stores' photos (app/lib/global/sampleStoreLooks.ts) and the category
  // tiles' (app/lib/dashboard/adminCategoryPhotos.ts).
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },
  // The address of the reset page holds a one-time token, and that of the
  // unsubscribe page an email. A page's own referrer tag can arrive late, because
  // metadata is streamed, so the header says it first.
  headers: () =>
    [
      "/:locale/reset-password",
      "/:locale/unsubscribe",
      // An email's link names no language: it lands here before proxy.ts redirects it.
      "/unsubscribe",
    ].map((source) => ({ source, headers: [{ key: "Referrer-Policy", value: "no-referrer" }] })),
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
