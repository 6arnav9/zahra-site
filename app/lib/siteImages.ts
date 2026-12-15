export type OverlayStrength = "light" | "medium" | "strong";

export type SiteBannerKey =
  | "home-hero"
  | "about"
  | "our-clients"
  | "services"
  | "industries"
  | "where-we-source-serve"
  | "careers"
  | "partner"
  | "contact"
  | "service-international"
  | "service-turnkey"
  | "service-construction"
  | "service-europe"
  | "service-deputation"
  | "service-national"
  | "industry-construction"
  | "industry-facilities-management"
  | "industry-engineering"
  | "industry-security"
  | "privacy-policy"
  | "terms";

export type SitePortraitKey = "leader-ashish" | "leader-kshitij";

export type SiteImageKey = SiteBannerKey | SitePortraitKey;

export interface SiteBannerImageConfig {
  key: SiteBannerKey;
  kind: "banner";
  src: string;
  alt: string;
  objectPosition: string;
  overlayStrength: OverlayStrength;
  placeholder: boolean;
}

export interface SitePortraitImageConfig {
  key: SitePortraitKey;
  kind: "portrait";
  src: string;
  alt: string;
  objectPosition: string;
  width: number;
  height: number;
  placeholder: boolean;
}

export type SiteImageConfig = SiteBannerImageConfig | SitePortraitImageConfig;

/**
 * Single source of truth for all hero, page banner, and leadership photos.
 * Decorative banners use empty alt text (`""`).
 */
export const SITE_IMAGES: Record<SiteImageKey, SiteImageConfig> = {
  "home-hero": {
    key: "home-hero",
    kind: "banner",
    src: "/images/banners/home-hero.jpg",
    alt: "",
    objectPosition: "50% 45%",
    overlayStrength: "strong",
    placeholder: false,
  },
  about: {
    key: "about",
    kind: "banner",
    src: "/images/banners/about.jpg",
    alt: "",
    objectPosition: "50% 45%",
    overlayStrength: "strong",
    placeholder: false,
  },
  "our-clients": {
    key: "our-clients",
    kind: "banner",
    src: "/images/banners/our-clients.jpg",
    alt: "",
    objectPosition: "50% 55%",
    overlayStrength: "strong",
    placeholder: false,
  },
  services: {
    key: "services",
    kind: "banner",
    src: "/images/banners/services.jpg",
    alt: "",
    objectPosition: "50% 45%",
    overlayStrength: "light",
    placeholder: false,
  },
  industries: {
    key: "industries",
    kind: "banner",
    src: "/images/banners/industries.jpg",
    alt: "",
    objectPosition: "50% 50%",
    overlayStrength: "light",
    placeholder: false,
  },
  "where-we-source-serve": {
    key: "where-we-source-serve",
    kind: "banner",
    src: "/images/banners/where-we-source-serve.jpg",
    alt: "",
    objectPosition: "50% 50%",
    overlayStrength: "medium",
    placeholder: true,
  },
  careers: {
    key: "careers",
    kind: "banner",
    src: "/images/banners/careers.jpg",
    alt: "",
    objectPosition: "50% 50%",
    overlayStrength: "medium",
    placeholder: true,
  },
  partner: {
    key: "partner",
    kind: "banner",
    src: "/images/banners/partner.jpg",
    alt: "",
    objectPosition: "50% 50%",
    overlayStrength: "medium",
    placeholder: true,
  },
  contact: {
    key: "contact",
    kind: "banner",
    src: "/images/banners/contact.jpg",
    alt: "",
    objectPosition: "50% 50%",
    overlayStrength: "medium",
    placeholder: true,
  },
  "service-international": {
    key: "service-international",
    kind: "banner",
    src: "/images/banners/service-international.jpg",
    alt: "",
    objectPosition: "50% 50%",
    overlayStrength: "medium",
    placeholder: true,
  },
  "service-turnkey": {
    key: "service-turnkey",
    kind: "banner",
    src: "/images/banners/service-turnkey.jpg",
    alt: "",
    objectPosition: "50% 50%",
    overlayStrength: "medium",
    placeholder: true,
  },
  "service-construction": {
    key: "service-construction",
    kind: "banner",
    src: "/images/banners/service-construction.jpg",
    alt: "",
    objectPosition: "50% 50%",
    overlayStrength: "medium",
    placeholder: true,
  },
  "service-europe": {
    key: "service-europe",
    kind: "banner",
    src: "/images/banners/service-europe.jpg",
    alt: "",
    objectPosition: "50% 50%",
    overlayStrength: "medium",
    placeholder: true,
  },
  "service-deputation": {
    key: "service-deputation",
    kind: "banner",
    src: "/images/banners/service-deputation.jpg",
    alt: "",
    objectPosition: "50% 50%",
    overlayStrength: "medium",
    placeholder: true,
  },
  "service-national": {
    key: "service-national",
    kind: "banner",
    src: "/images/banners/service-national.jpg",
    alt: "",
    objectPosition: "50% 50%",
    overlayStrength: "medium",
    placeholder: true,
  },
  "industry-construction": {
    key: "industry-construction",
    kind: "banner",
    src: "/images/banners/industry-construction.jpg",
    alt: "",
    objectPosition: "50% 50%",
    overlayStrength: "medium",
    placeholder: true,
  },
  "industry-facilities-management": {
    key: "industry-facilities-management",
    kind: "banner",
    src: "/images/banners/industry-facilities-management.jpg",
    alt: "",
    objectPosition: "50% 50%",
    overlayStrength: "medium",
    placeholder: true,
  },
  "industry-engineering": {
    key: "industry-engineering",
    kind: "banner",
    src: "/images/banners/industry-engineering.jpg",
    alt: "",
    objectPosition: "50% 50%",
    overlayStrength: "medium",
    placeholder: true,
  },
  "industry-security": {
    key: "industry-security",
    kind: "banner",
    src: "/images/banners/industry-security.jpg",
    alt: "",
    objectPosition: "50% 50%",
    overlayStrength: "medium",
    placeholder: true,
  },
  "privacy-policy": {
    key: "privacy-policy",
    kind: "banner",
    src: "/images/banners/privacy-policy.jpg",
    alt: "",
    objectPosition: "50% 50%",
    overlayStrength: "medium",
    placeholder: true,
  },
  terms: {
    key: "terms",
    kind: "banner",
    src: "/images/banners/terms.jpg",
    alt: "",
    objectPosition: "50% 50%",
    overlayStrength: "medium",
    placeholder: true,
  },
  "leader-ashish": {
    key: "leader-ashish",
    kind: "portrait",
    src: "/images/ashish-kumar-singh.jpg",
    alt: "Mr Ashish Kumar Singh, Founder and CEO",
    objectPosition: "50% 0%",
    width: 830,
    height: 1037,
    placeholder: false,
  },
  "leader-kshitij": {
    key: "leader-kshitij",
    kind: "portrait",
    src: "/images/kshitij-dhungana.jpg",
    alt: "Kshitij Dhungana, Chairman",
    objectPosition: "50% 0%",
    width: 1000,
    height: 1250,
    placeholder: false,
  },
};

const OVERLAY_STOPS: Record<
  OverlayStrength,
  { left: number; mid: number; right: number; mobileBottom: number }
> = {
  light: { left: 0.78, mid: 0.62, right: 0.16, mobileBottom: 0.58 },
  medium: { left: 0.84, mid: 0.68, right: 0.22, mobileBottom: 0.64 },
  strong: { left: 0.88, mid: 0.74, right: 0.3, mobileBottom: 0.7 },
};

export function getBannerOverlayGradients(strength: OverlayStrength): {
  desktop: string;
  mobile: string;
} {
  const { left, mid, right, mobileBottom } = OVERLAY_STOPS[strength];
  return {
    desktop: `linear-gradient(90deg, rgba(26, 29, 26, ${left}) 0%, rgba(26, 29, 26, ${mid}) 48%, rgba(24, 93, 51, ${right}) 100%)`,
    mobile: `linear-gradient(180deg, rgba(26, 29, 26, ${left}) 0%, rgba(26, 29, 26, ${mid}) 62%, rgba(24, 93, 51, ${mobileBottom}) 100%)`,
  };
}

export const PLACEHOLDER_BANNER_GRADIENT =
  "linear-gradient(115deg, #1A1D1A 0%, #163923 55%, #185D33 100%)";

let parsedBannerVersions: Record<string, number> = {};
try {
  if (process.env.NEXT_PUBLIC_BANNER_VERSIONS) {
    parsedBannerVersions = JSON.parse(process.env.NEXT_PUBLIC_BANNER_VERSIONS) as Record<
      string,
      number
    >;
  }
} catch {
  parsedBannerVersions = {};
}

export function getBannerSrc(config: SiteBannerImageConfig): string {
  const v = parsedBannerVersions[config.src];
  return v ? `${config.src}?v=${v}` : config.src;
}

export function getBannerConfig(key: SiteBannerKey): SiteBannerImageConfig {
  return SITE_IMAGES[key] as SiteBannerImageConfig;
}

export function getPortraitConfig(key: SitePortraitKey): SitePortraitImageConfig {
  return SITE_IMAGES[key] as SitePortraitImageConfig;
}
