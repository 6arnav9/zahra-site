import type { Metadata } from "next";
import Link from "next/link";
import {
  ClientLogoGrid,
  ClosingCtaBand,
  PageBannerHeader,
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

      {/* 1. PHOTO BANNER & PROOF STRIP */}
      <PageBannerHeader
        id="clients-hero"
        variant="photo"
        bannerSize="hub"
        imageKey="our-clients"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Clients & Partners" },
        ]}
        eyebrow="Trusted Since 2001"
        title="Our Clients & Partners"
        lead={`${SITE_BRAND.legalName} has supported contracting groups, developers, facilities management providers, security companies, and partner recruitment organisations across the Gulf and Europe.`}
      />

      <Section id="clients-proof" bg="parchment" paddingSize="sm">
        <PageContainer>
          <p className="text-base sm:text-[17px] leading-relaxed text-[#4E544F] max-w-3xl">
            We support contracting groups, developers, facilities operators, and
            partner recruitment agencies across the Gulf and Europe through
            direct offices and approved sourcing partners.
          </p>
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
