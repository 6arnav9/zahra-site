import type { Metadata } from "next";
import Link from "next/link";
import {
  Breadcrumbs,
  ClientLogoGrid,
  ClosingCtaBand,
  CountUpStat,
  PageContainer,
  Section,
  SectionHeader,
  StructuredData,
} from "../components/ui";
import { ALL_CLIENTS, SITE_BRAND } from "../lib/siteData";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Clients & Partners | Al Zahra HR",
  description:
    "View the 34 employers and partner organisations across the Gulf and Europe that have recruited through Al Zahra Human Resource Consultancy since 2001.",
  path: "/our-clients",
});

const CLIENTS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: `Our Clients & Partners | ${SITE_BRAND.legalName}`,
  url: "https://alzahrahr.com/our-clients",
  about: {
    "@type": "EmploymentAgency",
    name: SITE_BRAND.legalName,
  },
};

export default function OurClientsPage() {
  return (
    <>
      <StructuredData data={CLIENTS_SCHEMA} />

      {/* 1. PAGE HEADER & PROOF NUMBERS */}
      <Section id="clients-hero" bg="parchment" paddingSize="md">
        <PageContainer>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Our Clients & Partners" },
            ]}
          />

          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#185D33] mb-2">
              Trusted Since 2001
            </p>
            <h1 className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#1A1D1A] mb-4">
              Our Clients &amp; Partners
            </h1>
            <p className="text-base sm:text-[18px] leading-[1.65] text-[#4E544F]">
              {SITE_BRAND.legalName} has supported contracting groups, developers, facilities management providers, security companies, and partner recruitment organisations across the Gulf and Europe.
            </p>
          </div>

          <div className="mt-8 bg-white rounded-[8px] border border-[#E2DDD3] p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-[#E2DDD3]">
              <div className="pt-0 md:pr-6">
                <p className="font-serif text-3xl font-bold text-[#185D33] tabular-nums">
                  Since 2001
                </p>
                <p className="text-base text-[#4E544F] mt-1.5">
                  Headquartered in Dubai with dedicated recruitment offices in India and Nepal.
                </p>
              </div>
              <div className="pt-5 md:pt-0 md:px-6">
                <p className="font-serif text-3xl font-bold text-[#185D33]">
                  <CountUpStat target={500000} suffix="+" />
                </p>
                <p className="text-base text-[#4E544F] mt-1.5">
                  Workers deployed across client operations, sites, and projects.
                </p>
              </div>
              <div className="pt-5 md:pt-0 md:pl-6">
                <p className="font-serif text-3xl font-bold text-[#185D33]">
                  <CountUpStat target={13} suffix="+" />
                </p>
                <p className="text-base text-[#4E544F] mt-1.5">
                  Countries served across the Gulf and Europe.
                </p>
              </div>
            </div>
          </div>
        </PageContainer>
      </Section>

      {/* 2. ALL 34 CLIENT & PARTNER LOGOS (NAMES & LOGOS ONLY) */}
      <Section id="all-clients-grid" bg="white" paddingSize="lg">
        <PageContainer>
          <SectionHeader
            layout="split"
            eyebrow="Client Directory"
            title="34 Employers & Partner Organisations"
            description="Listed by company name and official logo only."
            actions={
              <Link
                href="/contact"
                className="text-base font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
              >
                Request a manpower proposal &rarr;
              </Link>
            }
          />

          <ClientLogoGrid items={ALL_CLIENTS} showNames />
        </PageContainer>
      </Section>

      {/* 3. CLOSING CTA BAND */}
      <ClosingCtaBand />
    </>
  );
}
