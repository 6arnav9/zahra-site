import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

const isNonProdDeployment =
  Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "production";

function readBannerVersions(): Record<string, number> {
  const dir = path.join(process.cwd(), "public", "images", "banners");
  const versions: Record<string, number> = {};
  try {
    for (const file of fs.readdirSync(dir)) {
      const full = path.join(dir, file);
      if (fs.statSync(full).isFile()) {
        versions[`/images/banners/${file}`] = Math.floor(fs.statSync(full).mtimeMs);
      }
    }
  } catch {
    // Ignore when directory is absent during partial environments
  }
  return versions;
}

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_BANNER_VERSIONS: JSON.stringify(readBannerVersions()),
  },
  images: {
    localPatterns: [
      {
        pathname: "/images/banners/**",
      },
      {
        pathname: "/images/**",
        search: "",
      },
      {
        pathname: "/logos/**",
        search: "",
      },
      {
        pathname: "/**",
        search: "",
      },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/contact/hire",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/contact/partner",
        destination: "/partner",
        permanent: true,
      },
    ];
  },
  async headers() {
    const isDev = process.env.NODE_ENV !== "production";

    // Note: when enabling Umami Cloud in the launch slice, add https://cloud.umami.is
    // to script-src and connect-src below.
    // 'unsafe-eval' and ws:/wss: are enabled ONLY in local development for React/Turbopack HMR.
    const csp = [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'self'",
      "form-action 'self'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "style-src 'self' 'unsafe-inline'",
      isDev
        ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
        : "script-src 'self' 'unsafe-inline'",
      isDev ? "connect-src 'self' ws: wss:" : "connect-src 'self'",
    ].join("; ");

    const securityHeaders = [
      { key: "Content-Security-Policy", value: csp },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
      {
        key: "Strict-Transport-Security",
        value: "max-age=31536000; includeSubDomains",
      },
    ];

    if (isNonProdDeployment) {
      securityHeaders.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
    }

    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
