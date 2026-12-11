import type { ClientLogoItem } from "../components/ui";

export const SITE_BRAND = {
  legalName: "Al Zahra Human Resource Consultancy",
  shortName: "Al Zahra HR",
  email: "info@alzahrahr.com",
  whatsappDisplay: "+971 55 999 6543",
  whatsappUrl: "https://wa.me/971559996543",
  dubaiPhoneDisplay: "+971 4 580 8141",
  dubaiPhoneHref: "tel:+97145808141",
  branchLicenceNote:
    "Licensed recruitment agencies in our branch offices. Licence details available on request.",
} as const;

export const HOMEPAGE_CLIENTS: ClientLogoItem[] = [
  { name: "Cleanco", src: "/logos/cleanco.png" },
  { name: "Dussmann Facilities Management", src: "/logos/dussmann.png" },
  { name: "Al Shafar General Contracting (ASGC)", src: "/logos/asgc.svg" },
  { name: "Imtiaz Developments", src: "/logos/imtiaz.png" },
  { name: "Trojan Group", src: "/logos/trojan.png" },
  { name: "Arabian Gulf Facility Management (AGFM)", src: "/logos/agfm.png" },
  { name: "SAMANA Developers", src: "/logos/samana.png" },
  { name: "Ginco Contracting Sharjah", src: "/logos/ginco.png" },
  { name: "Profile Recruitment", src: "/logos/profile-recruitment.png" },
  { name: "Green Oasis", src: "/logos/green-oasis.png" },
];

export const CORE_SECTORS = [
  {
    slug: "construction",
    title: "Construction",
    href: "/industries/construction",
    summary:
      "Skilled trades, engineers, and site workers across the Gulf and Europe—available as individual trades or full project crews.",
  },
  {
    slug: "facilities-management",
    title: "Facilities Management",
    href: "/industries/facilities-management",
    summary:
      "Technical, maintenance, cleaning, and supervisory teams for commercial, residential, hospitality, healthcare, retail, industrial, airport, and educational sites.",
  },
  {
    slug: "engineering",
    title: "Engineering",
    href: "/industries/engineering",
    summary:
      "Engineering professionals and technical support staff matched to your project requirements, from individual specialists to multi-discipline teams.",
  },
  {
    slug: "security",
    title: "Security",
    href: "/industries/security",
    summary:
      "Screened guards, control-room operators, and supervisors matched to commercial, residential, industrial, and site operations.",
  },
] as const;

export const ON_REQUEST_SECTORS = [
  "Healthcare",
  "Hospitality",
  "Office & Admin",
  "Transportation",
] as const;

export const APPROVED_SERVICES = [
  {
    slug: "international-recruitment",
    title: "International Recruitment",
    href: "/services/international-recruitment",
    description: "Sourcing overseas workers for Gulf and Europe employers.",
  },
  {
    slug: "turnkey-solutions",
    title: "Turnkey Solutions",
    href: "/services/turnkey-solutions",
    description: "Complete recruitment handled from sourcing through to deployment.",
  },
  {
    slug: "construction-recruitment",
    title: "Construction Recruitment",
    href: "/services/construction-recruitment",
    description:
      "Supplying skilled trades, full project crews, and site staff for construction firms.",
  },
  {
    slug: "europe-staffing",
    title: "Europe Staffing",
    href: "/services/europe-staffing",
    description:
      "Dedicated overseas recruitment for employers in Cyprus, Croatia, Romania, Malta, Greece, Russia, and Serbia.",
  },
  {
    slug: "deputation-manpower",
    title: "Deputation Manpower",
    href: "/services/deputation-manpower",
    description: "Placing workers on temporary or project assignments.",
  },
  {
    slug: "national-recruitment",
    title: "National Recruitment",
    href: "/services/national-recruitment",
    description: "Hiring candidates already inside the destination country.",
  },
] as const;

export const SOURCING_REGIONS = [
  {
    region: "Own Recruitment Offices",
    countries: ["India", "Nepal"],
  },
  {
    region: "South Asia (Partner Agencies)",
    countries: ["Pakistan", "Bangladesh", "Sri Lanka"],
  },
  {
    region: "Southeast Asia (Partner Agencies)",
    countries: ["Philippines", "Indonesia", "Vietnam"],
  },
  {
    region: "Africa (Partner Agencies)",
    countries: ["Kenya", "Uganda", "Ghana", "Nigeria", "Ethiopia", "Egypt"],
  },
] as const;

export const EUROPE_STAFFING_COUNTRIES = [
  "Cyprus",
  "Croatia",
  "Romania",
  "Malta",
  "Greece",
  "Russia",
  "Serbia",
] as const;
