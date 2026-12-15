import type { Metadata } from "next";
import { SectorDetailTemplate } from "../../components/industries/SectorDetailTemplate";
import { SITE_BRAND } from "../../lib/siteData";

import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Construction Roles We Recruit | Al Zahra HR",
  description:
    "Construction roles we recruit across the Gulf and Europe—23 engineering, MEP, structural, finishing, equipment, and site labour positions.",
  path: "/industries/construction",
});

const CONSTRUCTION_ROLE_GROUPS = [
  {
    heading: "Engineers and Supervision",
    icon: "clipboard" as const,
    roles: [
      "Civil Engineers",
      "Site Engineers",
      "Project Engineers",
      "Planning Engineers",
      "QA/QC Engineers",
      "Safety Officers",
      "Supervisors",
      "Surveyors",
      "Foremen",
    ],
  },
  {
    heading: "MEP Trades",
    icon: "zap" as const,
    roles: ["Electricians", "Plumbers", "HVAC Technicians"],
  },
  {
    heading: "Structural and Finishing Trades",
    icon: "hammer" as const,
    roles: [
      "Welders",
      "Fabricators",
      "Steel Fixers",
      "Carpenters",
      "Masons",
      "Tile Fixers",
      "Painters",
    ],
  },
  {
    heading: "Equipment and Driving",
    icon: "truck" as const,
    roles: ["Equipment Operators", "Heavy Vehicle Drivers"],
  },
  {
    heading: "Labour",
    icon: "users" as const,
    roles: ["Helpers", "Construction Labourers"],
  },
] as const;

export default function ConstructionIndustryPage() {
  return (
    <SectorDetailTemplate
      slug="construction"
      breadcrumbLabel="Construction"
      eyebrow="Core Sector 01 · Civil & Building Projects"
      icon="hard-hat"
      h1="Construction Roles We Recruit"
      lead="Overseas sourcing for civil contracting, infrastructure, and MEP site teams across the Gulf and Europe."
      overviewParagraphs={[
        `${SITE_BRAND.legalName} supplies construction workers across the Gulf and Europe. Through our India and Nepal offices and partner agencies, we screen and deploy workers matched to your project.`,
        "Employers can request individual trade positions or full multi-discipline project crews coordinated through one recruitment workflow.",
      ]}
      roleGroups={CONSTRUCTION_ROLE_GROUPS}
      relatedServices={[
        {
          title: "Construction Recruitment",
          href: "/services/construction-recruitment",
          note: "Dedicated trade sourcing and project crew mobilisation for contractors.",
        },
        {
          title: "Turnkey Solutions",
          href: "/services/turnkey-solutions",
          note: "Single-team management from sourcing through visa processing and departure.",
        },
        {
          title: "Europe Staffing",
          href: "/services/europe-staffing",
          note: "Overseas construction placements across Cyprus, Croatia, Romania, Malta, Greece, Russia, and Serbia.",
        },
      ]}
      canonicalUrl="https://alzahrahr.com/industries/construction"
    />
  );
}
