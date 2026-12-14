import type { Metadata } from "next";
import { SectorDetailTemplate } from "../../components/industries/SectorDetailTemplate";
import { SITE_BRAND } from "../../lib/siteData";

import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Security Personnel Recruitment | Al Zahra HR",
  description:
    "Security staffing across the Gulf and Europe for 10 roles covering guarding, patrol, CCTV control rooms, event security, and supervisors.",
  path: "/industries/security",
});

const SECURITY_ROLE_GROUPS = [
  {
    heading: "On-Site Guarding & Patrol",
    icon: "shield" as const,
    roles: [
      "Security Guards",
      "Female Security Guards",
      "Patrol Officers",
      "Site Security Officers",
      "Gatehouse & Access Control Officers",
    ],
  },
  {
    heading: "Monitoring & Control",
    icon: "video" as const,
    roles: ["CCTV Operators", "Control Room Operators"],
  },
  {
    heading: "Supervision & Events",
    icon: "users" as const,
    roles: ["Security Supervisors", "Shift Leaders", "Event Security Staff"],
  },
] as const;

export default function SecurityIndustryPage() {
  return (
    <SectorDetailTemplate
      slug="security"
      breadcrumbLabel="Security"
      eyebrow="Core Sector 04 · Site Protection & Operations"
      icon="shield"
      h1="Security Sector Recruitment & Roles"
      lead="Screened security guards, CCTV operators, patrol officers, and shift supervisors across the Gulf and Europe."
      overviewParagraphs={[
        `${SITE_BRAND.legalName} supplies security personnel for commercial, residential, industrial, and site operations across the Gulf and Europe.`,
        "Through our India and Nepal offices and partner agencies, we screen and deploy guards, operators, and supervisors matched to your site rules—supporting individual security roles or full shift teams through one process.",
      ]}
      roleGroups={SECURITY_ROLE_GROUPS}
      relatedServices={[
        {
          title: "International Recruitment",
          href: "/services/international-recruitment",
          note: "Overseas screening and client interviews for commercial and site security roles.",
        },
        {
          title: "Deputation Manpower",
          href: "/services/deputation-manpower",
          note: "Assignment-based security teams for short contracts and seasonal events.",
        },
        {
          title: "National Recruitment",
          href: "/services/national-recruitment",
          note: "In-country recruitment of security personnel already based locally.",
        },
      ]}
      canonicalUrl="https://alzahrahr.com/industries/security"
    />
  );
}
