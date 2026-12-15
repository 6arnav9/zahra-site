import type { Metadata } from "next";
import { SectorDetailTemplate } from "../../components/industries/SectorDetailTemplate";
import { SITE_BRAND } from "../../lib/siteData";

import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Engineering Sector Recruitment | Al Zahra HR",
  description:
    "Engineering manpower recruitment across the Gulf and Europe covering 13 civil, structural, MEP, mechanical, drafting, and HSE engineering roles.",
  path: "/industries/engineering",
});

const ENGINEERING_ROLE_GROUPS = [
  {
    heading: "Civil & Structural",
    icon: "compass" as const,
    roles: [
      "Civil Engineers",
      "Structural Engineers",
      "Site Engineers",
      "Planning Engineers",
      "QA/QC Engineers",
      "Quantity Surveyors",
    ],
  },
  {
    heading: "MEP & Mechanical",
    icon: "wrench" as const,
    roles: [
      "Mechanical Engineers",
      "Electrical Engineers",
      "MEP Engineers",
      "HVAC Engineers",
    ],
  },
  {
    heading: "Project, Design & Safety",
    icon: "drafting" as const,
    roles: [
      "Project Engineers",
      "CAD / Drafting Technicians",
      "HSE / Safety Engineers",
    ],
  },
] as const;

export default function EngineeringIndustryPage() {
  return (
    <SectorDetailTemplate
      slug="engineering"
      breadcrumbLabel="Engineering"
      eyebrow="Core Sector 03 · Technical Disciplines"
      icon="compass"
      h1="Engineering Sector Recruitment & Roles"
      lead="Overseas manpower recruitment for civil, structural, MEP, mechanical, design, and safety engineering professionals across the Gulf and Europe."
      overviewParagraphs={[
        `${SITE_BRAND.legalName} recruits engineering professionals and technical support staff for employers across the Gulf and Europe.`,
        "From our India and Nepal offices and partner agencies, we source, screen, and deploy engineers matched to your project requirements—whether you need individual specialists or multi-discipline project teams.",
      ]}
      roleGroups={ENGINEERING_ROLE_GROUPS}
      relatedServices={[
        {
          title: "International Recruitment",
          href: "/services/international-recruitment",
          note: "Full overseas candidate sourcing, shortlisting, interviews, and deployment.",
        },
        {
          title: "Turnkey Solutions",
          href: "/services/turnkey-solutions",
          note: "One point of contact handling engineering mobilisation end to end.",
        },
        {
          title: "Europe Staffing",
          href: "/services/europe-staffing",
          note: "Cross-border engineering hiring for European project markets.",
        },
      ]}
      canonicalUrl="https://alzahrahr.com/industries/engineering"
    />
  );
}
