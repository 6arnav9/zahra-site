import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Globe2, MapPin } from "lucide-react";
import {
  ClosingCtaBand,
  PageBannerHeader,
  PageContainer,
  Reveal,
  Section,
  SectionHeader,
  StructuredData,
} from "../components/ui";
import { SourceServeCorridorGraphic } from "../components/network/SourceServeCorridorGraphic";
import {
  EUROPE_STAFFING_COUNTRIES,
  SITE_BRAND,
  SOURCING_REGIONS,
} from "../lib/siteData";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Where We Source & Serve | Gulf & Europe | Al Zahra HR",
  description:
    "Al Zahra HR sources through our offices in India and Nepal and partner agencies in 12 countries, serving Gulf and Europe employers across 13+ markets.",
  path: "/where-we-source-serve",
});

const GULF_MARKETS = [
  "United Arab Emirates (Dubai HQ)",
  "Saudi Arabia",
  "Qatar",
  "Oman",
  "Kuwait",
  "Bahrain",
] as const;

const NETWORK_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://alzahrahr.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Where We Source & Serve",
      item: "https://alzahrahr.com/where-we-source-serve",
    },
  ],
};

export default function WhereWeSourceServePage() {
  return (
    <>
      <StructuredData data={NETWORK_SCHEMA} />

      {/* 1. BANNER SLOT */}
      <PageBannerHeader
        id="network-hero"
        variant="photo"
        bannerSize="compact"
        imageKey="where-we-source-serve"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Where We Source & Serve" },
        ]}
        eyebrow="Sourcing Regions & Client Markets"
        icon="globe"
        title="Where We Source & Serve"
        lead={
          <>
            {SITE_BRAND.legalName} recruits candidates from dedicated offices in
            India and Nepal alongside approved partner agencies across South
            Asia, Southeast Asia, and Africa—serving employers across the Gulf
            and Europe.
          </>
        }
      />

      {/* 2. CORRIDOR GRAPHIC & CANDIDATE SOURCING BY REGION */}
      <Section id="sourcing-network" bg="white" paddingSize="lg">
        <PageContainer>
          <SectionHeader
            eyebrow="Candidate Sourcing"
            title="Where We Recruit Candidates From"
            description="We operate our own recruitment offices in India and Nepal, and collaborate with independent partner agencies in the wider source countries listed below."
          />

          <div className="mb-8">
            <Reveal>
              <SourceServeCorridorGraphic />
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SOURCING_REGIONS.map((group, idx) => {
              const isOwn = group.region === "Own Recruitment Offices";
              return (
                <Reveal key={group.region} delayMs={idx * 60}>
                  <div
                    className={`h-full rounded-[8px] border p-6 sm:p-7 ${
                      isOwn
                        ? "bg-[#EFF4F0] border-[#DCEADF]"
                        : "bg-[#F7F5F0] border-[#E2DDD3]"
                    }`}
                  >
                    <div className="flex items-center gap-2 text-[#185D33] mb-2">
                      <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="text-sm font-semibold uppercase tracking-[0.06em]">
                        {isOwn ? "Al Zahra Offices" : "Partner Agency Network"}
                      </span>
                    </div>
                    <h2 className="font-serif text-xl font-bold text-[#1A1D1A] mb-3">
                      {group.region}
                    </h2>
                    <p className="text-base text-[#1A1D1A] font-medium leading-relaxed">
                      {group.countries.join(" · ")}
                    </p>
                    {!isOwn && (
                      <p className="mt-3 text-base text-[#4E544F] leading-relaxed">
                        Candidates in these countries are sourced in coordination
                        with local partner agencies rather than an Al Zahra branch
                        office.
                      </p>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-6 bg-white rounded-[8px] border border-[#E2DDD3] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-base text-[#1A1D1A]">
              Recruitment agency or trade center in a sourcing country?
            </p>
            <Link
              href="/partner"
              className="text-base font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4 shrink-0"
            >
              Submit a partner agency enquiry &rarr;
            </Link>
          </div>
        </PageContainer>
      </Section>

      {/* 3. CLIENTS SERVED ACROSS THE GULF & EUROPE (13+ COUNTRIES SERVED) */}
      <Section id="client-markets" bg="tint" paddingSize="lg">
        <PageContainer>
          <SectionHeader
            eyebrow="13+ Countries Served"
            title="Employers We Supply Across the Gulf & Europe"
            description="Headquartered in Dubai, we supply workforces for client companies operating across the Gulf states and seven European destination markets."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-[8px] border border-[#E2DDD3] p-6 sm:p-7">
              <div className="flex items-center gap-2 text-[#185D33] mb-2">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold uppercase tracking-[0.06em]">
                  Gulf Region
                </span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#1A1D1A] mb-3">
                Gulf Cooperation Council Markets
              </h2>
              <p className="text-base text-[#4E544F] leading-relaxed mb-4">
                Coordinated from our Dubai headquarters for employers across:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-base font-medium text-[#1A1D1A]">
                {GULF_MARKETS.map((market) => (
                  <li
                    key={market}
                    className="bg-[#F7F5F0] border border-[#E2DDD3] rounded-[6px] px-3.5 py-2"
                  >
                    {market}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-[8px] border border-[#E2DDD3] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#185D33] mb-2">
                  <Globe2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold uppercase tracking-[0.06em]">
                    Europe Staffing
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-bold text-[#1A1D1A] mb-3">
                  European Destination Countries
                </h2>
                <p className="text-base text-[#4E544F] leading-relaxed mb-4">
                  We deploy screened overseas workers for employers operating in:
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

              <div className="mt-5 pt-4 border-t border-[#E2DDD3]">
                <Link
                  href="/services/europe-staffing"
                  className="text-base font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                >
                  Learn more on Europe Staffing &rarr;
                </Link>
              </div>
            </div>
          </div>
        </PageContainer>
      </Section>

      {/* 4. CLOSING REQUEST MANPOWER CTA */}
      <ClosingCtaBand />
    </>
  );
}
