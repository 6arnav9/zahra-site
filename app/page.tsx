import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Card,
  ClientLogoGrid,
  ClosingCtaBand,
  PageContainer,
  RECRUITMENT_STEPS,
  Section,
  SectionHeader,
  WhatsAppButton,
} from "./components/ui";
import { ManpowerQuickForm } from "./components/forms";
import {
  APPROVED_SERVICES,
  CORE_SECTORS,
  EUROPE_STAFFING_COUNTRIES,
  HOMEPAGE_CLIENTS,
  ON_REQUEST_SECTORS,
  SITE_BRAND,
  SOURCING_REGIONS,
} from "./lib/siteData";

export const metadata: Metadata = {
  title: "Overseas Recruitment Agency for the Gulf and Europe | Al Zahra HR",
  description:
    "Overseas recruitment agency for the Gulf and Europe, headquartered in Dubai since 2001. Supplying Construction, FM, Engineering, and Security.",
};

export default function HomePage() {
  return (
    <>
      {/* 1. Hero + Quick Manpower Request */}
      <Section bg="parchment" paddingSize="md">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5 pt-2">
              <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#1A1D1A]">
                Overseas Recruitment Agency for the Gulf and Europe
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-[#185D33]">
                Headquartered in Dubai since 2001
              </p>
              <p className="text-base text-[#4E544F] leading-relaxed max-w-[60ch]">
                {SITE_BRAND.legalName} is a worldwide overseas recruitment operation serving client companies across the Gulf and Europe in Construction, Facilities Management, Engineering, and Security.
              </p>
              <div className="pt-1">
                <WhatsAppButton
                  label={`WhatsApp (${SITE_BRAND.whatsappDisplay})`}
                  variant="outline"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <ManpowerQuickForm />
            </div>
          </div>
        </PageContainer>
      </Section>

      {/* 2. Single Editorial Photo Band (tracked in content/photo-todo.md) */}
      <Section bg="parchment" paddingSize="none" className="pb-12 sm:pb-16">
        <PageContainer>
          <div className="overflow-hidden rounded-[8px] border border-[#E2DDD3] bg-white">
            <Image
              src="/images/home-banner.jpg"
              alt="Urban skyline and construction cranes at dusk"
              width={1376}
              height={768}
              priority
              className="w-full h-[220px] sm:h-[320px] lg:h-[380px] object-cover"
            />
          </div>
        </PageContainer>
      </Section>

      {/* 3. Proof Strip & 10-Logo Client Strip */}
      <Section bg="white" paddingSize="md">
        <PageContainer>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-10 mb-10 border-b border-[#E2DDD3]">
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-[#185D33]">
                Since 2001
              </p>
              <p className="mt-1 text-sm text-[#4E544F]">
                Operating from our Dubai headquarters
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-[#185D33] tabular-nums">
                500,000+
              </p>
              <p className="mt-1 text-sm text-[#4E544F]">
                Workers deployed, and counting
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-[#185D33] tabular-nums">
                13+
              </p>
              <p className="mt-1 text-sm text-[#4E544F]">
                Countries served across the Gulf and Europe
              </p>
            </div>
          </div>

          <SectionHeader
            title="Our Clients & Partners"
            description="Selected client companies and partner agencies. Names and logos are shown with permission."
            layout="split"
            actions={
              <Link
                href="/our-clients"
                className="inline-flex items-center gap-1.5 font-semibold text-[#185D33] hover:text-[#114425] transition-colors"
              >
                <span>View all 34 Clients &amp; Partners</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            }
          />

          <ClientLogoGrid items={HOMEPAGE_CLIENTS} showNames />

          <p className="mt-6 text-sm text-[#4E544F]">
            {SITE_BRAND.branchLicenceNote}
          </p>
        </PageContainer>
      </Section>

      {/* 4. Sectors We Supply (Two Tiers) */}
      <Section bg="parchment" paddingSize="md">
        <PageContainer>
          <SectionHeader
            title="Core Sectors We Supply"
            description="Primary workforce sectors across the Gulf and Europe, available for individual trades or full project crews."
            layout="split"
            actions={
              <Link
                href="/industries"
                className="inline-flex items-center gap-1.5 font-semibold text-[#185D33] hover:text-[#114425] transition-colors"
              >
                <span>Explore all sectors</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_SECTORS.map((sector) => (
              <Card key={sector.slug} className="flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#1A1D1A] mb-2">
                    {sector.title}
                  </h3>
                  <p className="text-base text-[#4E544F] leading-relaxed">
                    {sector.summary}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#E2DDD3]">
                  <Link
                    href={sector.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#185D33] hover:text-[#114425] transition-colors"
                  >
                    <span>View {sector.title} roles</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-8 bg-white border border-[#E2DDD3] rounded-[8px] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-[#4E544F]">
              <strong className="text-[#1A1D1A]">Also supplied on request:</strong>{" "}
              {ON_REQUEST_SECTORS.join(", ")}.
            </p>
            <Link
              href="/industries#on-request"
              className="text-sm font-semibold text-[#185D33] hover:text-[#114425] shrink-0"
            >
              See details →
            </Link>
          </div>
        </PageContainer>
      </Section>

      {/* 5. Six Services & Six-Step Process */}
      <Section bg="white" paddingSize="md">
        <PageContainer>
          <SectionHeader
            title="Recruitment Services"
            description="Six focused recruitment models tailored to project scope, location, and assignment duration."
            layout="split"
            actions={
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 font-semibold text-[#185D33] hover:text-[#114425] transition-colors"
              >
                <span>All services &amp; process</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {APPROVED_SERVICES.map((service) => (
              <div
                key={service.slug}
                className="bg-[#F7F5F0] border border-[#E2DDD3] rounded-[8px] p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#1A1D1A] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-base text-[#4E544F] leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#185D33] hover:text-[#114425] transition-colors"
                  >
                    <span>Learn more</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[#E2DDD3]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <h3 className="font-serif text-2xl font-bold text-[#1A1D1A]">
                Six-Step Recruitment Process
              </h3>
              <Link
                href="/services#process"
                className="text-sm font-semibold text-[#185D33] hover:text-[#114425]"
              >
                Read full process →
              </Link>
            </div>
            <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {RECRUITMENT_STEPS.map((step) => (
                <li
                  key={step.number}
                  className="bg-[#F7F5F0] border border-[#E2DDD3] rounded-[8px] p-3.5"
                >
                  <span className="block text-xs font-semibold text-[#185D33] mb-1">
                    {step.number}
                  </span>
                  <span className="text-sm font-semibold text-[#1A1D1A] leading-snug block">
                    {step.title}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </PageContainer>
      </Section>

      {/* 6. Where We Source & Serve */}
      <Section bg="parchment" paddingSize="md">
        <PageContainer>
          <SectionHeader
            title="Where We Source & Serve"
            description="Our recruitment network in Asia and Africa is separate from the Gulf and European markets where our client companies operate."
            layout="split"
            actions={
              <Link
                href="/where-we-source-serve"
                className="inline-flex items-center gap-1.5 font-semibold text-[#185D33] hover:text-[#114425] transition-colors"
              >
                <span>View sourcing &amp; service regions</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <h3 className="font-serif text-xl font-bold text-[#1A1D1A] mb-3">
                Candidate Sourcing Network
              </h3>
              <div className="space-y-3 text-sm text-[#4E544F]">
                {SOURCING_REGIONS.map((group) => (
                  <p key={group.region}>
                    <strong className="text-[#1A1D1A]">{group.region}:</strong>{" "}
                    {group.countries.join(", ")}
                  </p>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="font-serif text-xl font-bold text-[#1A1D1A] mb-3">
                Client Markets Served (13+ Countries)
              </h3>
              <p className="text-base text-[#4E544F] leading-relaxed mb-3">
                Headquartered in Dubai, we serve client companies across the Gulf and Europe.
              </p>
              <p className="text-sm text-[#4E544F]">
                <strong className="text-[#1A1D1A]">Europe Staffing Markets:</strong>{" "}
                {EUROPE_STAFFING_COUNTRIES.join(", ")}.
              </p>
            </Card>
          </div>
        </PageContainer>
      </Section>

      {/* 7. Closing Request Manpower CTA Band */}
      <ClosingCtaBand />
    </>
  );
}
