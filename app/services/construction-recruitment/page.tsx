import type { Metadata } from "next";
import { ServiceDetailTemplate } from "../../components/services/ServiceDetailTemplate";
import { SITE_BRAND } from "../../lib/siteData";

export const metadata: Metadata = {
  title: "Construction Manpower Supplier UAE & Gulf | Al Zahra HR",
  description:
    "Construction manpower supplier in the UAE, Gulf, and Europe. Request full project crews or individual trades across 23 vetted construction roles.",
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

const CONSTRUCTION_FAQS = [
  {
    question:
      "Can employers request full construction project crews instead of single hires?",
    answer:
      "Yes. Employers can request individual construction trades or full multi-discipline project crews from one team.",
  },
  {
    question: "Do you supply construction workers outside the UAE?",
    answer:
      "Yes. Alongside our work in the UAE and wider Gulf region, we also deploy construction placements for employers across Europe.",
  },
];

export default function ConstructionRecruitmentPage() {
  return (
    <ServiceDetailTemplate
      slug="construction-recruitment"
      breadcrumbLabel="Construction Recruitment"
      eyebrow="Service 03 · Site Crews & Trades"
      h1="Construction Manpower Supplier in the UAE, Gulf and Europe"
      lead={
        <>
          {SITE_BRAND.legalName} serves contractors as a{" "}
          <strong className="font-semibold text-[#1A1D1A]">
            construction manpower supplier UAE
          </strong>{" "}
          and regional projects rely on across the Gulf and Europe. Through our
          India and Nepal offices and partner agencies, we screen and deploy
          workers matched to your project.
        </>
      }
      whoItsFor={[
        "Civil contracting firms, infrastructure builders, MEP subcontractors, and engineering contractors across the UAE, Gulf, and Europe.",
        "Project teams needing either targeted individual trades or complete, coordinated construction site crews from a single recruitment partner.",
      ]}
      whatsIncluded={[
        "Sourcing and trade screening across 23 core engineering, supervision, MEP, structural, finishing, equipment, and site labour roles.",
        "Flexibility to mobilise individual specialists or full project crews aligned to your construction schedule.",
        "Support for construction placements in the UAE, wider Gulf states, and Europe.",
      ]}
      extraSection={{
        heading: "Construction Roles We Supply",
        body: (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CONSTRUCTION_ROLE_GROUPS.map((group) => (
              <div
                key={group.heading}
                className="bg-white rounded-[8px] border border-[#E2DDD3] p-6"
              >
                <h3 className="font-serif text-xl font-bold text-[#1A1D1A] mb-3 pb-2.5 border-b border-[#E2DDD3]">
                  {group.heading}
                </h3>
                <ul className="space-y-1.5 text-base text-[#4E544F]">
                  {group.roles.map((role) => (
                    <li key={role}>{role}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ),
      }}
      processIntro="Every construction requirement runs through six clear steps—from trade criteria to client interviews, selection, visas, and scheduled departure."
      faqs={CONSTRUCTION_FAQS}
      serviceType="Construction Recruitment"
      areaServed={["United Arab Emirates", "Gulf Cooperation Council", "Europe"]}
      canonicalUrl="https://alzahrahr.com/services/construction-recruitment"
    />
  );
}
