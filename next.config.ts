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
    if (!isNonProdDeployment) return [];
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
