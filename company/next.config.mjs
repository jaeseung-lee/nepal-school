import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Next 15 streams metadata on dynamic routes (home, blog), which puts title,
  // canonical and hreflang at the end of <body> for most user agents. Render it
  // in <head> for every request so crawlers that read raw HTML see it.
  htmlLimitedBots: /.*/,
  // The repository root has a small package only for Husky. Keep Next's file
  // tracing rooted at this application so the two lockfiles are unambiguous.
  outputFileTracingRoot: fileURLToPath(new URL("./", import.meta.url)),
  outputFileTracingIncludes: { "/*": ["./content/blog/**/*.md", "./content/blog/image-library.json"] },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "company-iota-murex.vercel.app" }],
        destination: "https://www.jeongwoohrd.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "joongwoohrd.com" }],
        destination: "https://www.jeongwoohrd.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.joongwoohrd.com" }],
        destination: "https://www.jeongwoohrd.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "jeongwoohrd.com" }],
        destination: "https://www.jeongwoohrd.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "nepal-school.vercel.app" }],
        destination: "https://www.jeongwoohrd.com/:path*",
        permanent: true,
      },
      { source: "/study-in-japan", destination: "/services", permanent: true },
      { source: "/:locale(en|ja|ne|vi|lo)/study-in-japan", destination: "/:locale/services", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/downloads/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, noarchive, nosnippet" },
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=31536000, immutable",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
