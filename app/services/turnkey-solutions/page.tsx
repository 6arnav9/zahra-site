import type { Metadata } from "next";
import { ServiceDetailTemplate } from "../../components/services/ServiceDetailTemplate";
import { SITE_BRAND } from "../../lib/siteData";

import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Turnkey Workforce Deployment | Al Zahra HR",
  description:
    "Turnkey workforce deployment from sourcing to departure, with one team and one point of contact across our six recruitment steps.",
  path: "/services/turnkey-solutions",
});

const TURNKEY_FAQS = [
  {
    question: "What does turnkey deployment cover?",
    answer:
      "It covers all six steps of our recruitment process, handled under one point of contact from sourcing through to deployment.",
  },
  {
    question: "Can we still interview candidates?",
    answer:
      "Yes. Your team takes part in the client interview step before final selection.",
  },
];

export default function TurnkeySolutionsPage() {
  return (
    <ServiceDetailTemplate
      slug="turnkey-solutions"
      breadcrumbLabel="Turnkey Solutions"
      eyebrow="Service 02 · End-to-End Coordination"
      icon="layers"
      h1="Turnkey Workforce Deployment, from Sourcing to Departure"
      lead={
        <>
          {SITE_BRAND.legalName} provides{" "}
          <strong className="font-semibold text-[#1A1D1A]">
            turnkey workforce deployment
          </strong>{" "}
          for employers across the Gulf and Europe, handling complete recruitment
          from sourcing through to deployment.
        </>
      }
      whoItsFor={[
        "Employers with a project who want one team to handle recruitment from start to finish instead of coordinating several providers.",
        "This approach suits employers launching a new project, mobilising a site, or assembling a complete team who prefer a single coordinator instead of managing multiple recruitment providers across separate stages.",
      ]}
      whatsIncluded={[
        "Complete recruitment handled from initial candidate sourcing through to final deployment.",
        "One dedicated recruitment team and one point of contact across the steps of our six-stage process.",
        "Structured client interviews and trade verification before visa processing and scheduled departure.",
      ]}
      processIntro="Explore all six stages—from client requirement through pre-screening, client interview, selection, visa processing, and departure."
      faqs={TURNKEY_FAQS}
      serviceType="Turnkey Workforce Deployment"
      areaServed={["Gulf Cooperation Council", "Europe"]}
      canonicalUrl="https://alzahrahr.com/services/turnkey-solutions"
    />
  );
}
