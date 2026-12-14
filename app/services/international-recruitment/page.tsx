import type { Metadata } from "next";
import Link from "next/link";
import { ServiceDetailTemplate } from "../../components/services/ServiceDetailTemplate";
import {
  CORE_SECTORS,
  ON_REQUEST_SECTORS,
  SITE_BRAND,
  SOURCING_REGIONS,
} from "../../lib/siteData";

import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "International Manpower Supply Gulf & Europe | Al Zahra HR",
  description:
    "International manpower supply across the Gulf and Europe. Al Zahra HR sources, screens, and deploys workers from India, Nepal, and partner agencies.",
  path: "/services/international-recruitment",
});

const INTERNATIONAL_FAQS = [
  {
    question: "Which countries do you recruit from?",
    answer:
      "We recruit through our own offices in India and Nepal, and through partner agencies in Pakistan, Bangladesh, Sri Lanka, the Philippines, Indonesia, Vietnam, Kenya, Uganda, Ghana, Nigeria, Ethiopia, and Egypt.",
  },
  {
    question: "Can I choose which candidates to hire?",
    answer:
      "Yes. Shortlisted candidates interview with your team, and you make the final selection.",
  },
];

export default function InternationalRecruitmentPage() {
  return (
    <ServiceDetailTemplate
      slug="international-recruitment"
      breadcrumbLabel="International Recruitment"
      eyebrow="Service 01 · Overseas Sourcing"
      icon="globe"
      h1="International Manpower Supply for the Gulf and Europe"
      lead={
        <>
          {SITE_BRAND.legalName} provides{" "}
          <strong className="font-semibold text-[#1A1D1A]">
            international manpower supply across the Gulf
          </strong>{" "}
          and Europe from our Dubai headquarters, operating since 2001.
        </>
      }
      whoItsFor={[
        "Employers in the Gulf and Europe who need workers recruited from overseas for ongoing operations or site projects.",
        "Organisations looking for structured sourcing and screening across verified trade categories before mobilisation.",
      ]}
      whatsIncluded={[
        "Candidate sourcing through our own recruitment offices in India and Nepal alongside partner agencies across our confirmed source countries.",
        "Pre-screening and shortlisting matched to your job criteria, followed by direct interviews with your hiring team.",
        "Management of the full pathway from your initial manpower brief through candidate selection, visa paperwork, and departure.",
      ]}
      extraSection={{
        heading: "Sectors & Sourcing Network Covered",
        body: (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-[8px] border border-[#E2DDD3] p-6">
              <h3 className="font-serif text-xl font-bold text-[#1A1D1A] mb-3">
                Industries We Supply Internationally
              </h3>
              <p className="text-base text-[#4E544F] leading-relaxed mb-4">
                We recruit internationally across our four core sectors, with additional categories supplied when requested by employers:
              </p>
              <p className="text-base font-semibold text-[#185D33] mb-1">
                Core sectors
              </p>
              <ul className="space-y-1.5 text-base text-[#1A1D1A] mb-4">
                {CORE_SECTORS.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={s.href}
                      className="text-[#185D33] hover:text-[#114425] underline underline-offset-4 font-medium"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="text-base font-semibold text-[#1A1D1A] mb-1">
                Also supplied on request
              </p>
              <p className="text-base text-[#4E544F]">
                {ON_REQUEST_SECTORS.join(", ")}.
              </p>
            </div>

            <div className="bg-white rounded-[8px] border border-[#E2DDD3] p-6">
              <h3 className="font-serif text-xl font-bold text-[#1A1D1A] mb-3">
                Where Candidates Are Sourced
              </h3>
              <dl className="space-y-3">
                {SOURCING_REGIONS.map((item) => (
                  <div
                    key={item.region}
                    className="border-b border-[#E2DDD3] last:border-b-0 pb-2.5 last:pb-0"
                  >
                    <dt className="text-base font-semibold text-[#185D33]">
                      {item.region}
                    </dt>
                    <dd className="text-base text-[#4E544F] mt-0.5">
                      {item.countries.join(", ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        ),
      }}
      processIntro="See every stage from client requirement through pre-screening, interviews, selection, visa processing, and departure."
      faqs={INTERNATIONAL_FAQS}
      serviceType="International Manpower Supply"
      areaServed={["Gulf Cooperation Council", "Europe"]}
      canonicalUrl="https://alzahrahr.com/services/international-recruitment"
    />
  );
}
