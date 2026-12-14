import type { Metadata } from "next";
import { SectorDetailTemplate } from "../../components/industries/SectorDetailTemplate";
import { SITE_BRAND } from "../../lib/siteData";

import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Facilities Management Recruitment | Al Zahra HR",
  description:
    "Facilities management staffing across the Gulf and Europe for 18 roles covering technical, MEP, maintenance, cleaning, and supervisory teams.",
  path: "/industries/facilities-management",
});

const FACILITY_TYPES = [
  "Commercial",
  "Residential",
  "Hospitality",
  "Healthcare",
  "Retail",
  "Industrial",
  "Airport",
  "Educational",
] as const;

const FM_ROLE_GROUPS = [
  {
    heading: "Management & Supervision",
    icon: "clipboard" as const,
    roles: [
      "Facility Managers",
      "Technical Supervisors",
      "Operations Supervisors",
      "Facilities Coordinators",
      "Facilities Helpdesk Staff",
    ],
  },
  {
    heading: "MEP & Technical",
    icon: "zap" as const,
    roles: [
      "MEP Engineers",
      "Electrical Engineers",
      "HVAC Technicians",
      "Mechanical Technicians",
      "Electricians",
      "Plumbers",
      "Multi-Skilled Technicians",
    ],
  },
  {
    heading: "Building Maintenance",
    icon: "wrench" as const,
    roles: [
      "Building Maintenance Technicians",
      "Civil Maintenance Workers",
      "General Maintenance Workers",
    ],
  },
  {
    heading: "Cleaning & Support",
    icon: "cleaning" as const,
    roles: [
      "Cleaning Supervisors",
      "Housekeeping Staff",
      "General Facility Support Workers",
    ],
  },
] as const;

export default function FacilitiesManagementIndustryPage() {
  return (
    <SectorDetailTemplate
      slug="facilities-management"
      breadcrumbLabel="Facilities Management"
      eyebrow="Core Sector 02 · Hard & Soft Services"
      icon="building"
      h1="Facilities Management Recruitment & Roles"
      lead="Technical, MEP, maintenance, cleaning, and supervisory teams across eight commercial and operational facility environments."
      overviewParagraphs={[
        `${SITE_BRAND.legalName} supplies facilities management teams across the Gulf and Europe for commercial, residential, hospitality, healthcare, retail, industrial, airport, and educational sites.`,
        "Through our India and Nepal offices and partner agencies, we screen and deploy technical, maintenance, cleaning, and supervisory staff matched to your site needs—handling both bulk facility team requests and specialist or managerial placements.",
      ]}
      facilityTypes={FACILITY_TYPES}
      roleGroups={FM_ROLE_GROUPS}
      relatedServices={[
        {
          title: "International Recruitment",
          href: "/services/international-recruitment",
          note: "Overseas sourcing from India, Nepal, and partner agencies across wider source countries.",
        },
        {
          title: "Deputation Manpower",
          href: "/services/deputation-manpower",
          note: "Project and fixed-duration staffing for shutdowns and seasonal maintenance peaks.",
        },
        {
          title: "National Recruitment",
          href: "/services/national-recruitment",
          note: "Recruiting candidates already inside the destination country when faster mobilisation is needed.",
        },
      ]}
      canonicalUrl="https://alzahrahr.com/industries/facilities-management"
    />
  );
}
