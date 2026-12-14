import type { Metadata } from "next";
import Link from "next/link";
import { ServiceDetailTemplate } from "../../components/services/ServiceDetailTemplate";
import {
  EUROPE_STAFFING_COUNTRIES,
  SITE_BRAND,
  SOURCING_REGIONS,
} from "../../lib/siteData";

import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Europe Staffing Agency for Workers | Al Zahra HR",
  description:
    "Europe staffing agency connecting employers in Cyprus, Croatia, Romania, Malta, Greece, Russia, and Serbia with screened overseas workers.",
  path: "/services/europe-staffing",
});

const EUROPE_FAQS = [
  {
    question: "Which European countries do you supply workers to?",
    answer:
      "We supply overseas workers for employers in Cyprus, Croatia, Romania, Malta, Greece, Russia, and Serbia.",
  },
  {
    question: "Where do you source candidates for European employers?",
    answer:
      "Candidates are sourced through our own recruitment offices in India and Nepal and partner agencies in Pakistan, Bangladesh, Sri Lanka, the Philippines, Indonesia, Vietnam, Kenya, Uganda, Ghana, Nigeria, Ethiopia, and Egypt.",
  },
];

export default function EuropeStaffingPage() {
  return (
    <ServiceDetailTemplate
      slug="europe-staffing"
      breadcrumbLabel="Europe Staffing"
      eyebrow="Service 04 · European Workforce Supply"
      icon="compass"
      h1="Europe Staffing Agency for Overseas Workers"
      lead={
        <>
          {SITE_BRAND.legalName} operates as a{" "}
          <strong className="font-semibold text-[#1A1D1A]">
            Europe staffing agency
          </strong>{" "}
          headquartered in Dubai since 2001, connecting employers in seven
          European destination markets with screened workers from our offices in
          India and Nepal and wider partner agencies.
        </>
      }
      whoItsFor={[
        "Employers based in Cyprus, Croatia, Romania, Malta, Greece, Russia, and Serbia requiring overseas workers across Construction, Facilities Management, Engineering, Security, and requested sectors.",
        "Contractors and operational teams seeking structured trade testing and direct client selection before workers travel.",
      ]}
      whatsIncluded={[
        "Dedicated recruitment coordination from our Dubai headquarters paired with on-the-ground sourcing through India, Nepal, and partner agencies.",
        "Supply of both individual trade roles and full project crews for construction and industrial assignments.",
        "Structured screening, client interviews, trade verification, and visa coordination aligned with destination requirements.",
      ]}
      extraSection={{
        heading: "European Countries Served & Sourcing Coverage",
        body: (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-[8px] border border-[#E2DDD3] p-6">
              <h3 className="font-serif text-xl font-bold text-[#1A1D1A] mb-3">
                European Markets We Serve
              </h3>
              <p className="text-base text-[#4E544F] leading-relaxed mb-4">
                We supply overseas workers for employers across these European destinations:
              </p>
              <ul className="grid grid-cols-2 gap-2.5 text-base font-medium text-[#1A1D1A]">
                {EUROPE_STAFFING_COUNTRIES.map((country) => (
                  <li
                    key={country}
                    className="bg-[#F7F5F0] border border-[#E2DDD3] rounded-[6px] px-3.5 py-2"
                  >
                    {country}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-[8px] border border-[#E2DDD3] p-6">
              <h3 className="font-serif text-xl font-bold text-[#1A1D1A] mb-3">
                Sourcing Regions for European Placements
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
              <p className="mt-4 pt-3 border-t border-[#E2DDD3] text-base text-[#4E544F]">
                Need construction crews in Europe?{" "}
                <Link
                  href="/services/construction-recruitment"
                  className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                >
                  See Construction Recruitment &rarr;
                </Link>
              </p>
            </div>
          </div>
        ),
      }}
      processIntro="See how each European requirement moves from role specification to screening, employer interview, visas, and scheduled departure."
      faqs={EUROPE_FAQS}
      serviceType="Europe Staffing Agency"
      areaServed={[...EUROPE_STAFFING_COUNTRIES]}
      canonicalUrl="https://alzahrahr.com/services/europe-staffing"
    />
  );
}
