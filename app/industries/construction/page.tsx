import type { Metadata } from "next";
import { SectorDetailTemplate } from "../../components/industries/SectorDetailTemplate";
import { SITE_BRAND } from "../../lib/siteData";

export const metadata: Metadata = {
  title: "Construction Manpower & Roles | Al Zahra HR",
  description:
    "Construction recruitment across the Gulf and Europe for 23 roles spanning engineers, MEP trades, structural, finishing, equipment, and labour.",
};

const CONSTRUCTION_ROLE_GROUPS = [
  {
    heading: "Engineers and Supervision",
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
    roles: ["Electricians", "Plumbers", "HVAC Technicians"],
  },
  {
    heading: "Structural and Finishing Trades",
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
    roles: ["Equipment Operators", "Heavy Vehicle Drivers"],
  },
  {
    heading: "Labour",
    roles: ["Helpers", "Construction Labourers"],
  },
] as const;

export default function ConstructionIndustryPage() {
  return (
    <SectorDetailTemplate
      slug="construction"
      breadcrumbLabel="Construction"
      eyebrow="Core Sector 01 · Civil & Building Projects"
      h1="Construction Sector Recruitment & Roles"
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
