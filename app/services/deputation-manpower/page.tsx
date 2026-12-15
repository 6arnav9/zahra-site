import type { Metadata } from "next";
import { ServiceDetailTemplate } from "../../components/services/ServiceDetailTemplate";
import { SITE_BRAND } from "../../lib/siteData";

import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Deputation Manpower UAE | Project Staffing | Al Zahra HR",
  description:
    "Deputation manpower in the UAE for defined project durations, shutdowns, seasonal work, and short contracts.",
  path: "/services/deputation-manpower",
});

const DEPUTATION_FAQS = [
  {
    question: "Is deputation manpower permanent hiring?",
    answer:
      "No, it is for a defined assignment or project duration rather than permanent placement.",
  },
  {
    question: "What projects suit deputation manpower?",
    answer:
      "Projects with a defined start and end—such as shutdowns, seasonal work, and short contracts—where headcount needs to match the work.",
  },
];

export default function DeputationManpowerPage() {
  return (
    <ServiceDetailTemplate
      slug="deputation-manpower"
      breadcrumbLabel="Deputation Manpower"
      eyebrow="Service 05 · Assignment-Based Staffing"
      icon="briefcase"
      h1="Deputation Manpower in the UAE for Project Assignments"
      lead={
        <>
          {SITE_BRAND.legalName} provides{" "}
          <strong className="font-semibold text-[#1A1D1A]">
            deputation manpower in the UAE
          </strong>{" "}
          and client sites for employers whose projects require workers for a
          defined period rather than permanent hires.
        </>
      }
      whoItsFor={[
        "Employers whose projects need workers for a defined period rather than permanent placement.",
        "Operations scheduling plant shutdowns, seasonal peaks, or short contracts where workforce size needs to align closely with project duration.",
      ]}
      whatsIncluded={[
        "Al Zahra employs the workers and supplies them to your site for as long as you need them.",
        "Assignment-based deployment so headcount stays aligned with active project milestones.",
        "Screened candidates matched to your required trades and site schedule.",
      ]}
      processIntro="See how candidates are screened, verified, and mobilised across our six-step recruitment process."
      faqs={DEPUTATION_FAQS}
      serviceType="Deputation Manpower"
      areaServed={["United Arab Emirates", "Gulf Cooperation Council"]}
      canonicalUrl="https://alzahrahr.com/services/deputation-manpower"
    />
  );
}
