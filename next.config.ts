import type { NextConfig } from "next";

/**
 * Phase 6 — image formats, package import trimming, security/cache headers.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  // Adsterra creatives rotate across partner CDNs — allow HTTPS images/frames so Native Banner thumbnails render.
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://pagead2.googlesyndication.com https://www.googletagservices.com https://www.google.com https://bauval.org https://*.bauval.org https://araplhn.org https://*.araplhn.org https://abscloud.org https://*.abscloud.org https://highperformanceformat.com https://*.highperformanceformat.com https://effectivecpmnetwork.com https://*.effectivecpmnetwork.com",
  "style-src 'self' 'unsafe-inline' https://bauval.org https://*.bauval.org https://abscloud.org https://*.abscloud.org",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https:",
  "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://region1.google-analytics.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://www.google.com https://bauval.org https://*.bauval.org https://araplhn.org https://*.araplhn.org https://abscloud.org https://*.abscloud.org https://highperformanceformat.com https://*.highperformanceformat.com https://effectivecpmnetwork.com https://*.effectivecpmnetwork.com",
  "media-src 'self' https:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https:",
  "frame-ancestors 'self'",
  "frame-src 'self' https://www.youtube-nocookie.com https://www.youtube.com https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://www.google.com https://www.googletagmanager.com https://bauval.org https://*.bauval.org https://araplhn.org https://*.araplhn.org https://abscloud.org https://*.abscloud.org https://highperformanceformat.com https://*.highperformanceformat.com https://effectivecpmnetwork.com https://*.effectivecpmnetwork.com",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // Next 16 requires an explicit allowlist; omit `search` so ?v= cache-bust params work.
    localPatterns: [
      { pathname: "/images/**" },
      { pathname: "/videos/**" },
    ],
    // Explicit qualities used by cinema / ultimate / vintage panels (default stays 75).
    qualities: [75, 90, 100],
  },
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "@react-three/drei",
      "gsap",
      "lenis",
      "three",
      "@react-three/fiber",
    ],
  },
  async redirects() {
    const gone = [
      "/world",
      "/guides",
      "/guides/:slug",
      "/vehicles",
      "/weapons",
      "/wallpapers",
      "/tools",
      "/tools/map",
      "/tools/release-converter",
      "/tools/fps-calculator",
      "/tools/pc-checker",
      "/story",
      "/legal/disclaimer",
      "/characters/cal",
      "/characters/jason",
      "/characters/lucia",
      "/news/trailer-breakdown",
      "/news/vice-city-map-tease",
      "/news/cast-chemistry",
      "/news/welcome-to-vice-city",
      "/news/gameplay-update-2",
      "/news/building-a-living-world",
      "/news/characters-spotlight-lucia",
      "/news/world-exploration",
      "/news/community-event-vice-nights",
      "/guides/getting-started",
      "/guides/pc-performance-mindset",
    ];

    /** Old shortened slugs → title-based slugs (SEO + bookmarks). */
    const blogSlugMoves = [
      {
        source: "/news/how-to-play-gta-6-on-ps5",
        destination: "/news/how-to-start-playing-grand-theft-auto-6-on-ps5",
      },
      {
        source: "/news/gta-6-vs-gta-5",
        destination: "/news/gta-6-vs-gta-5-whats-changed-after-13-years",
      },
      {
        source: "/news/gta-6-map-and-missions",
        destination: "/news/a-beginners-guide-to-the-gta-6-map-and-missions",
      },
      {
        source: "/news/gta-6-features",
        destination: "/news/grand-theft-auto-6-features-that-change-the-series",
      },
      {
        source: "/news/gta-6-online",
        destination: "/news/gta-6-online-what-players-need-before-they-start",
      },
    ];

    return [
      ...gone.map((source) => ({
        source,
        destination: "/",
        permanent: true,
      })),
      ...blogSlugMoves.map((r) => ({ ...r, permanent: true })),
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          {
            key: "Content-Security-Policy",
            value: contentSecurityPolicy,
          },
        ],
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/videos/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_next/static/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/feed.xml",
        headers: [
          {
            key: "Cache-Control",
            value: "public, s-maxage=3600, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
