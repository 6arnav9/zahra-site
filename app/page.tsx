import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  HardHat,
  ShieldCheck,
} from "lucide-react";
import {
  ClientLogoGrid,
  ClosingCtaBand,
  CountUpStat,
  ProcessSteps,
  Reveal,
  Section,
  SectionHeader,
} from "./components/ui";
import { ManpowerQuickForm } from "./components/forms/ManpowerQuickForm";
import { buildPageMetadata } from "./lib/seo";
import {
  APPROVED_SERVICES,
  CORE_SECTORS,
  EUROPE_STAFFING_COUNTRIES,
  HOMEPAGE_CLIENTS,
  ON_REQUEST_SECTORS,
  SITE_BRAND,
  SOURCING_REGIONS,
} from "./lib/siteData";

export const metadata: Metadata = buildPageMetadata({
  title: "Overseas Recruitment Agency Gulf & Europe | Al Zahra HR",
  description:
    "Dubai HQ since 2001. Overseas recruitment agency for the Gulf and Europe supplying Construction, Facilities Management, Engineering, and Security.",
  path: "/",
});

const SECTOR_ICONS = {
  construction: HardHat,
  "facilities-management": Building2,
  engineering: Compass,
  security: ShieldCheck,
} as const;

export default function HomePage() {
  return (
    <>
      {/* 1. HERO WITH FULL-BLEED PHOTO ON DESKTOP, PHOTO-TOP + OVERLAPPING FORM CARD ON MOBILE */}
      <section id="home-hero" className="relative bg-[#F7F5F0]">
        <div className="relative lg:overflow-hidden">
          <div className="lg:max-w-[1200px] lg:mx-auto lg:px-8 lg:pt-14 lg:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-10 items-start">
              {/* Left column: on <lg, `relative` scopes the image behind headline + intro only; on `lg:`, `lg:static` expands the image across the full hero */}
              <div className="relative lg:static lg:col-span-7 px-4 sm:px-6 lg:px-0 pt-10 pb-16 lg:py-4 text-white">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <Image
                    src="/images/home-banner.jpg"
                    alt="Skilled construction and site workers in safety gear on a commercial project"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                  {/* Desktop directional gradient overlay */}
                  <div
                    className="hidden lg:block absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(26, 29, 26, 0.90) 0%, rgba(26, 29, 26, 0.78) 52%, rgba(24, 93, 51, 0.72) 100%)",
                    }}
                  />
                  {/* Mobile vertical gradient overlay */}
                  <div
                    className="lg:hidden absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(26, 29, 26, 0.90) 0%, rgba(26, 29, 26, 0.78) 65%, rgba(24, 93, 51, 0.78) 100%)",
                    }}
                  />
                </div>

                <div className="relative z-10 hero-settle">
                  <p className="text-base font-semibold tracking-[0.02em] text-[#E3EFE6] mb-3">
                    Headquartered in Dubai since 2001
                  </p>
                  <h1 className="font-serif text-[clamp(2rem,4vw,3.125rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white mb-5">
                    Overseas Recruitment Agency for the Gulf and Europe
                  </h1>
                  <p className="text-base sm:text-[17px] leading-[1.65] text-[#F7F5F0] max-w-[56ch]">
                    An established overseas recruitment agency in the Gulf and Europe connecting
                    employers in Construction, Facilities Management, Engineering, and Security
                    with screened workers through our offices in India and Nepal and partner
                    agencies across 13+ countries.
                  </p>
                </div>
              </div>

              {/* Right column: white quick-request card */}
              <div className="relative z-10 lg:col-span-5 px-4 sm:px-6 lg:px-0 -mt-8 lg:mt-0">
                <div className="bg-white rounded-[8px] border border-[#E2DDD3] shadow-[0_12px_32px_rgba(26,29,26,0.14)] p-6 sm:p-7 text-[#1A1D1A]">
                  <ManpowerQuickForm />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. PROMINENT PROOF STRIP OVERLAPPING BOTTOM EDGE OF DESKTOP HERO */}
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 lg:-mt-12 relative z-20 pb-8 lg:pb-10">
          <div className="bg-white rounded-[8px] border border-[#E2DDD3] shadow-[0_8px_24px_rgba(26,29,26,0.08)] p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-[#E2DDD3]">
              <div className="pt-0 md:pr-6">
                <p className="font-serif text-3xl sm:text-[34px] font-bold text-[#185D33] leading-tight tabular-nums">
                  Since 2001
                </p>
                <p className="text-base text-[#4E544F] mt-2 leading-relaxed">
                  Headquartered in Dubai with dedicated recruitment offices in India and Nepal.
                </p>
              </div>
              <div className="pt-5 md:pt-0 md:px-6">
                <p className="font-serif text-3xl sm:text-[34px] font-bold text-[#185D33] leading-tight">
                  <CountUpStat target={500000} suffix="+" />
                </p>
                <p className="text-base text-[#4E544F] mt-2 leading-relaxed">
                  Workers deployed across projects, facilities, and client operations.
                </p>
              </div>
              <div className="pt-5 md:pt-0 md:pl-6">
                <p className="font-serif text-3xl sm:text-[34px] font-bold text-[#185D33] leading-tight">
                  <CountUpStat target={13} suffix="+" />
                </p>
                <p className="text-base text-[#4E544F] mt-2 leading-relaxed">
                  Sourcing countries supported through our offices and partner agency network.
                </p>
              </div>
            </div>
            <p className="mt-6 pt-5 border-t border-[#E2DDD3] text-base text-[#4E544F]">
              {SITE_BRAND.branchLicenceNote}
            </p>
          </div>
        </div>
      </section>

      {/* 3. CLIENT LOGOS */}
      <Section id="clients-strip" bg="parchment" paddingSize="md">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#185D33] mb-2">
                Our Clients &amp; Partners
              </p>
              <h2 className="font-serif text-[clamp(1.6rem,2.6vw,2.15rem)] font-bold text-[#1A1D1A] leading-tight">
                Employers Who Have Recruited With Us
              </h2>
            </div>
            <Link
              href="/our-clients"
              className="text-base font-semibold text-[#185D33] hover:text-[#124726] underline underline-offset-4 shrink-0"
            >
              View all 34 clients &rarr;
            </Link>
          </div>

          <ClientLogoGrid items={HOMEPAGE_CLIENTS} />
        </div>
      </Section>

      {/* 4. CORE SECTORS (LIGHT GREEN TINT BACKGROUND) */}
      <Section id="core-sectors" bg="tint" paddingSize="lg">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Industries We Supply"
            title="Four Core Sectors, Plus Specialist Trades on Request"
            description="Employers can request individual trades or full project crews across the Gulf and Europe."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {CORE_SECTORS.map((sector, idx) => {
              const Icon = SECTOR_ICONS[sector.slug];
              return (
                <Reveal key={sector.slug} delayMs={idx * 60}>
                  <Link
                    href={sector.href}
                    className="group arrow-nudge-group card-lift flex flex-col justify-between h-full bg-white rounded-[6px] border border-[#E2DDD3] hover:border-[#185D33] p-5 sm:p-6 transition-colors"
                  >
                    <div>
                      <div className="flex sm:block items-center gap-3 mb-2 sm:mb-4">
                        <div className="w-10 h-10 rounded-[6px] bg-[#EFF4F0] border border-[#DCEADF] text-[#185D33] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1A1D1A] sm:mt-4 group-hover:text-[#185D33] transition-colors">
                          {sector.title}
                        </h3>
                      </div>
                      <p className="text-base text-[#4E544F] leading-relaxed line-clamp-1 sm:line-clamp-none">
                        {sector.summary}
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex items-center gap-1.5 mt-5 text-base font-semibold text-[#185D33]">
                      View roles{" "}
                      <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-6 bg-white rounded-[6px] border border-[#E2DDD3] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-base text-[#1A1D1A]">
              <span className="font-semibold">Also supplied on request:</span>{" "}
              <span className="text-[#4E544F]">{ON_REQUEST_SECTORS.join(" · ")}</span>
            </p>
            <Link
              href="/industries"
              className="text-base font-semibold text-[#185D33] hover:text-[#124726] underline underline-offset-4 shrink-0"
            >
              All industries &rarr;
            </Link>
          </div>

          <div
            id="facts-at-a-glance"
            className="mt-6 bg-white rounded-[6px] border border-[#E2DDD3] p-6"
          >
            <h3 className="font-serif text-lg font-bold text-[#1A1D1A] mb-2">
              Facts at a Glance
            </h3>
            <p className="text-base text-[#4E544F] leading-relaxed">
              {SITE_BRAND.legalName} is a Dubai-headquartered overseas
              recruitment and manpower supply company established in 2001. With
              its own recruitment offices in India and Nepal and partner
              agencies in other countries, it works to source workers for
              employers across the Gulf and Europe for Construction, Facilities
              Management, Engineering, and Security, with 500,000+ workers
              deployed.
            </p>
          </div>
        </div>
      </Section>

      {/* 5. SIX SERVICES (WHITE BACKGROUND) */}
      <Section id="services-overview" bg="white" paddingSize="lg">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            layout="split"
            eyebrow="Our Services"
            title="Six Recruitment & Workforce Models"
            description="Choose international sourcing, turnkey project deployment, local hiring, or deputation assignments."
            actions={
              <Link
                href="/services"
                className="text-base font-semibold text-[#185D33] hover:text-[#124726] underline underline-offset-4"
              >
                Explore all services &rarr;
              </Link>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {APPROVED_SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delayMs={idx * 60}>
                <Link
                  href={service.href}
                  className="group arrow-nudge-group card-lift flex flex-col justify-between h-full bg-[#F7F5F0] rounded-[6px] border border-[#E2DDD3] hover:border-[#185D33] p-5 sm:p-6 transition-colors"
                >
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1A1D1A] mb-2 group-hover:text-[#185D33] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-base text-[#4E544F] leading-relaxed line-clamp-1 sm:line-clamp-none">
                      {service.description}
                    </p>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 mt-5 text-base font-semibold text-[#185D33]">
                    Learn more{" "}
                    <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <div
            id="facts-at-a-glance"
            className="mt-6 bg-white rounded-[6px] border border-[#E2DDD3] p-6"
          >
            <h3 className="font-serif text-lg font-bold text-[#1A1D1A] mb-2">
              Facts at a Glance
            </h3>
            <p className="text-base text-[#4E544F] leading-relaxed">
              {SITE_BRAND.legalName} is a Dubai-headquartered overseas
              recruitment and manpower supply company established in 2001. With
              its own recruitment offices in India and Nepal and partner
              agencies in other countries, it works to source workers for
              employers across the Gulf and Europe for Construction, Facilities
              Management, Engineering, and Security, with 500,000+ workers
              deployed.
            </p>
          </div>
        </div>
      </Section>

      {/* 6. SIX-STEP RECRUITMENT PROCESS (LIGHT GREEN TINT BACKGROUND) */}
      <Section id="recruitment-process" bg="tint" paddingSize="lg">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            layout="split"
            eyebrow="How We Work"
            title="Our Six-Step Recruitment Process"
            description="Every overseas requirement moves through one structured workflow from requirement brief to scheduled departure."
            actions={
              <Link
                href="/services#process"
                className="text-base font-semibold text-[#185D33] hover:text-[#124726] underline underline-offset-4"
              >
                Full process details &rarr;
              </Link>
            }
          />

          <ProcessSteps withAnchor={false} />
        </div>
      </Section>

      {/* 7. WHERE WE SOURCE & SERVE (PARCHMENT BACKGROUND) */}
      <Section id="where-we-operate" bg="parchment" paddingSize="lg">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            layout="split"
            eyebrow="Where We Source & Serve"
            title="Sourcing Hubs in Asia & Africa. Employers Across the Gulf & Europe."
            actions={
              <Link
                href="/where-we-source-serve"
                className="text-base font-semibold text-[#185D33] hover:text-[#124726] underline underline-offset-4"
              >
                Full country coverage &rarr;
              </Link>
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-[6px] border border-[#E2DDD3] p-6">
              <h3 className="font-serif text-xl font-bold text-[#1A1D1A] mb-4">
                Where We Recruit Candidates From
              </h3>
              <dl className="space-y-4">
                {SOURCING_REGIONS.map((item) => (
                  <div
                    key={item.region}
                    className="border-b border-[#E2DDD3] last:border-b-0 pb-3 last:pb-0"
                  >
                    <dt className="text-base font-semibold text-[#185D33]">
                      {item.region}
                    </dt>
                    <dd className="text-base text-[#4E544F] mt-1">
                      {item.countries.join(", ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-white rounded-[6px] border border-[#E2DDD3] p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#1A1D1A]">
                  Employers We Serve
                </h3>
                <div>
                  <p className="text-base font-semibold text-[#185D33]">
                    Gulf Region (Headquartered in Dubai)
                  </p>
                  <p className="text-base text-[#4E544F] mt-1 leading-relaxed">
                    Supporting employers across the UAE, Saudi Arabia, Qatar, Oman, Kuwait,
                    and Bahrain from our Dubai headquarters.
                  </p>
                </div>
                <div className="pt-3 border-t border-[#E2DDD3]">
                  <p className="text-base font-semibold text-[#185D33]">Europe Staffing</p>
                  <p className="text-base text-[#4E544F] mt-1 leading-relaxed">
                    Supplying screened workers for employers in{" "}
                    {EUROPE_STAFFING_COUNTRIES.join(", ")}.
                  </p>
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-[#E2DDD3] flex flex-wrap gap-5">
                <Link
                  href="/services/europe-staffing"
                  className="text-base font-semibold text-[#185D33] hover:text-[#124726] underline underline-offset-4"
                >
                  Europe Staffing service &rarr;
                </Link>
                <Link
                  href="/partner"
                  className="text-base font-semibold text-[#185D33] hover:text-[#124726] underline underline-offset-4"
                >
                  Agency partner enquiry &rarr;
                </Link>
              </div>
            </div>
          </div>

          <div
            id="facts-at-a-glance"
            className="mt-6 bg-white rounded-[6px] border border-[#E2DDD3] p-6"
          >
            <h3 className="font-serif text-lg font-bold text-[#1A1D1A] mb-2">
              Facts at a Glance
            </h3>
            <p className="text-base text-[#4E544F] leading-relaxed">
              {SITE_BRAND.legalName} is a Dubai-headquartered overseas
              recruitment and manpower supply company established in 2001. With
              its own recruitment offices in India and Nepal and partner
              agencies in other countries, it works to source workers for
              employers across the Gulf and Europe for Construction, Facilities
              Management, Engineering, and Security, with 500,000+ workers
              deployed.
            </p>
          </div>
        </div>
      </Section>

      {/* 8. CLOSING CTA BAND */}
      <ClosingCtaBand />
    </>
  );
}
