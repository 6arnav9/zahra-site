import type { Metadata } from "next";
import Link from "next/link";
import { ServiceDetailTemplate } from "../../components/services/ServiceDetailTemplate";
import { IconTile, Reveal, type IconName } from "../../components/ui";
import { SITE_BRAND } from "../../lib/siteData";

import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Construction Manpower Supplier UAE & Gulf | Al Zahra HR",
  description:
    "Construction manpower supplier in the UAE, Gulf, and Europe. Request full project crews or individual trades across 23 construction roles.",
  path: "/services/construction-recruitment",
});

const CONSTRUCTION_TRADE_CATEGORIES: readonly {
  heading: string;
  icon: IconName;
  summary: string;
}[] = [
  {
    heading: "Engineers and Supervision",
    icon: "clipboard",
    summary:
      "Site leadership, project planning, quality assurance, safety supervision, and surveying staff for active builds.",
  },
  {
    heading: "MEP Trades",
    icon: "zap",
    summary:
      "Electrical, plumbing, and heating/ventilation installation and site maintenance trades.",
  },
  {
    heading: "Structural and Finishing Trades",
    icon: "hammer",
    summary:
      "Structural steel, fabrication, masonry, carpentry, tiling, and finishing trades for building packages.",
  },
  {
    heading: "Equipment and Driving",
    icon: "truck",
    summary:
      "Site machinery operators and heavy transport drivers supporting civil and logistics operations.",
  },
  {
    heading: "Labour",
    icon: "users",
    summary:
      "Site helpers and general construction labourers supporting daily site crews.",
  },
];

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
      icon="hard-hat"
      h1="Construction Manpower Supplier in the UAE, Gulf and Europe"
      lead={
        <>
          {SITE_BRAND.legalName} serves contractors as a{" "}
          <strong>construction manpower supplier UAE</strong> and regional
          projects rely on across the Gulf and Europe. Through our India and
          Nepal offices and partner agencies, we screen and deploy workers
          matched to your project.
        </>
      }
      whoItsFor={[
        "Civil contracting firms, infrastructure builders, MEP subcontractors, and engineering contractors across the UAE, Gulf, and Europe.",
        "Project teams needing either targeted individual trades or complete, coordinated construction site crews from a single recruitment partner.",
      ]}
      whatsIncluded={[
        "Sourcing and trade screening across five construction trade categories covering engineering supervision through site labour.",
        "Flexibility to mobilise individual specialists or full project crews aligned to your construction schedule.",
        "Support for construction placements in the UAE, wider Gulf states, and Europe.",
      ]}
      extraSection={{
        heading: "Trade Groups Covered",
        body: (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {CONSTRUCTION_TRADE_CATEGORIES.map((group, idx) => (
                <Reveal key={group.heading} delayMs={idx * 60} className="h-full">
                  <div
                    className="h-full bg-white rounded-[8px] border border-[#E2DDD3] p-6"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <IconTile name={group.icon} size="sm" surface="tint" />
                      <h3 className="font-serif text-xl font-bold text-[#1A1D1A]">
                        {group.heading}
                      </h3>
                    </div>
                    <p className="text-base text-[#4E544F] leading-relaxed">
                      {group.summary}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="bg-white rounded-[8px] border border-[#E2DDD3] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-base text-[#1A1D1A]">
                Want to review all 23 specific construction roles we supply?
              </p>
              <Link
                href="/industries/construction"
                className="text-base font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4 shrink-0"
              >
                See full Construction role list &rarr;
              </Link>
            </div>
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
