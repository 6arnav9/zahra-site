import type { Metadata } from "next";
import { SITE_BRAND } from "./siteData";

const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://alzahrahr.com";

export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, "");

export const IS_INDEXABLE =
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production") &&
  process.env.NOINDEX_SITE !== "true";

export const DEFAULT_OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${SITE_BRAND.legalName} logo`,
} as const;

export function buildPageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const allowIndex = IS_INDEXABLE && !noindex;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    robots: allowIndex
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: SITE_BRAND.shortName,
      title,
      description,
      url: canonicalPath,
      locale: "en_US",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
