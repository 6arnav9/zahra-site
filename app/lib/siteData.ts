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
  { name: "Al Shafar General Contracting (ASGC)", src: "/logos/asgc-logo.svg" },
  { name: "Imtiaz Developments", src: "/logos/imtiazlogo2.svg" },
  { name: "Trojan Group", src: "/logos/trojanlogo2.png" },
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

export const ALL_CLIENTS: ClientLogoItem[] = [
  { name: "Al Shafar General Contracting (ASGC)", src: "/logos/asgc-logo.svg" },
  { name: "Imtiaz Developments", src: "/logos/imtiazlogo2.svg" },
  { name: "Ginco Contracting Sharjah (GCC)", src: "/logos/ginco.png" },
  { name: "Trojan Group", src: "/logos/trojanlogo2.png" },
  { name: "SAMANA Developers", src: "/logos/samana.png" },
  { name: "Al Basti & Mukhta LLC", src: "/logos/al-basti-mukhta.png" },
  { name: "Arabian Gulf Facility Management (AGFM)", src: "/logos/agfm.png" },
  { name: "Saleh Constructions", src: "/logos/saleh-constructions.png" },
  { name: "Dussmann Facilities Management", src: "/logos/dussmann.png" },
  { name: "AROMA Contracting", src: "/logos/aroma.png" },
  { name: "Orient Irrigation Services", src: "/logos/orient-irrigation.png" },
  { name: "Parkway International Contracting", src: "/logos/parkway.png" },
  { name: "Green Oasis Contracting", src: "/logos/green-oasis.png" },
  { name: "Profile Recruitment", src: "/logos/profile-recruitment.png" },
  { name: "Discovery Group", src: "/logos/discovery-group.png" },
  { name: "Clairvoyant", src: "/logos/clairvoyant.png" },
  { name: "Spartan Security Services", src: "/logos/spartan-security.png" },
  { name: "Power Group Facility Management", src: "/logos/power-group-fm.png" },
  { name: "Ultraaction General Contracting", src: "/logos/ultraaction.png" },
  { name: "World Star Holding", src: "/logos/world-star-holding.png" },
  { name: "Sawaeed Employment", src: "/logos/sawaeed.png" },
  { name: "Evan Lim Penta", src: "/logos/evan-lim-penta.png" },
  { name: "Tamayaz Employment Services", src: "/logos/tamayaz-employment.png" },
  { name: "MIRA Developments", src: "/logos/mira-developments.png" },
  { name: "Integrade BKC Group of Companies", src: "/logos/integrade-bkc.png" },
  { name: "Qurum Business Group", src: "/logos/qurum-business-group.png" },
  { name: "Power Recruitment", src: "/logos/powerlogo2.jpg" },
  { name: "Best Security Services", src: "/logos/best-security-services.png" },
  { name: "Electro-Mechanical Co. WLL (Qatar)", src: "/logos/electromechanical-qatar.png" },
  { name: "Entire Electromechanical Contracting", src: "/logos/entirelogo2.jpeg" },
  { name: "Cleanco", src: "/logos/cleanco.png" },
  { name: "Al Thuriah", src: "/logos/al-thuriah.png" },
  { name: "Lamprell", src: "/logos/lamprell.png" },
  { name: "ASAK", src: "/logos/asaklogo2.png" },
];

export const OFFICE_LOCATIONS = [
  {
    name: "Dubai Head Office",
    role: "Global Headquarters",
    address: "401, NGI Building, Port Saeed, Deira, Dubai, UAE",
    phoneDisplay: "+971 4 580 8141",
    phoneHref: "tel:+97145808141",
  },
  {
    name: "India Office",
    role: "Own Recruitment Office",
    address: "714, Ellora Olearise, Kopar Khairane MIDC, Navi Mumbai, India",
  },
  {
    name: "Nepal Office",
    role: "Own Recruitment Office",
    address: "Thapagaun-10, New Baneshwor, Kathmandu, Nepal",
  },
] as const;

export const ABOUT_FAQS = [
  {
    question: "How can an employer hire workers from India or Nepal?",
    answer:
      "We recruit directly through our India and Nepal offices, and through partner agencies in our wider source countries. Contact us or message WhatsApp to start Step 1.",
  },
  {
    question: "What information does a manpower request need?",
    answer:
      "Share the trades needed, worker count, destination country, target start date, your company name, and contact details.",
  },
] as const;
