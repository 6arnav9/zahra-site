import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  HardHat,
  ShieldCheck,
} from "lucide-react";
import {
  ClosingCtaBand,
  FaqAccordion,
  PageBannerHeader,
  PageContainer,
  Reveal,
  Section,
  SectionHeader,
  StructuredData,
} from "../components/ui";
import { CORE_SECTORS, SITE_BRAND } from "../lib/siteData";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Industries We Supply | Gulf & Europe | Al Zahra HR",
  description:
    "Al Zahra HR recruits for four core industries—Construction, Facilities Management, Engineering, and Security—plus specialist sectors on request.",
  path: "/industries",
});

const SECTOR_ICONS = {
  construction: HardHat,
  "facilities-management": Building2,
  engineering: Compass,
  security: ShieldCheck,
} as const;

const ON_REQUEST_DETAILS = [
  {
    name: "Healthcare",
    summary:
      "Clinical support and operational staff recruited when requested by medical and care employers.",
  },
  {
    name: "Hospitality",
    summary:
      "Service, housekeeping, and kitchen support roles supplied on request for hospitality operators.",
  },
  {
    name: "Office & Admin",
    summary:
      "Administrative, reception, and coordination personnel recruited to match specific office requirements.",
  },
  {
    name: "Transportation",
    summary:
      "Commercial drivers and transport support personnel supplied when required by fleet operators.",
  },
] as const;

const INDUSTRIES_FAQS = [
  {
    question: "Which sectors do you recruit for across the Gulf and Europe?",
    answer:
      "Our core sectors are Construction, Facilities Management, Engineering, and Security. We also supply workers for Healthcare, Hospitality, Office & Admin, and Transportation on request.",
  },
  {
    question:
      "Can employers request full project crews as well as individual trades?",
    answer: "Yes. Employers can request individual trades or full project crews.",
  },
];

const INDUSTRIES_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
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
          name: "Industries",
          item: "https://alzahrahr.com/industries",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: INDUSTRIES_FAQS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function IndustriesHubPage() {
  return (
    <>
      <StructuredData data={INDUSTRIES_SCHEMA} />

      {/* 1. BANNER SLOT */}
      <PageBannerHeader
        id="industries-hero"
        variant="photo"
        bannerSrc="/images/industries-banner.jpg"
        bannerAlt="Multi-story commercial construction site with tower cranes and structural scaffolding"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries" },
        ]}
        eyebrow="Two-Tier Sector Coverage"
        title="Industries We Supply Across the Gulf & Europe"
        lead={
          <>
            {SITE_BRAND.legalName} focuses on four core industrial and commercial
            sectors, and supplies four additional categories when employers
            request them.
          </>
        }
      />

      {/* 2. TIER 1 — FOUR CORE SECTORS */}
      <Section id="core-industries" bg="white" paddingSize="lg">
        <PageContainer>
          <SectionHeader
            eyebrow="Tier 1 · Core Sectors"
            title="Four Primary Sectors We Recruit For"
            description="Open any core sector below to view approved job categories and deployment services."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_SECTORS.map((sector, idx) => {
              const Icon = SECTOR_ICONS[sector.slug];
              return (
                <Reveal key={sector.slug} delayMs={idx * 60} className="h-full">
                  <Link
                    href={sector.href}
                    className="group arrow-nudge-group card-lift flex flex-col justify-between h-full bg-[#F7F5F0] rounded-[8px] border border-[#E2DDD3] hover:border-[#185D33] p-6 sm:p-8 transition-colors"
                  >
                    <div>
                      <div className="w-11 h-11 rounded-[6px] bg-[#EFF4F0] border border-[#DCEADF] text-[#185D33] flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h2 className="font-serif text-2xl font-bold text-[#1A1D1A] mb-2.5 group-hover:text-[#185D33] transition-colors">
                        {sector.title}
                      </h2>
                      <p className="text-base text-[#4E544F] leading-relaxed">
                        {sector.summary}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 mt-6 text-base font-semibold text-[#185D33]">
                      View {sector.title} roles{" "}
                      <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </PageContainer>
      </Section>

      {/* 3. TIER 2 — ALSO SUPPLIED ON REQUEST (SMALLER WEIGHT, NO STATS/ROLES/CLAIMS) */}
      <Section id="on-request-sectors" bg="tint" paddingSize="md">
        <PageContainer>
          <div className="max-w-3xl mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#185D33] mb-1.5">
              Tier 2 · Additional Categories
            </p>
            <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
              Also Supplied on Request
            </h2>
            <p className="mt-2 text-base text-[#4E544F] leading-relaxed">
              We also supply workers for Healthcare, Hospitality, Office &amp; Admin, and Transportation when requested by employers alongside or separate from our core sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ON_REQUEST_DETAILS.map((item, idx) => (
              <Reveal key={item.name} delayMs={idx * 60} className="h-full">
                <div
                  className="h-full bg-white rounded-[6px] border border-[#E2DDD3] p-5"
                >
                  <h3 className="font-serif text-lg font-bold text-[#1A1D1A] mb-1.5">
                    {item.name}
                  </h3>
                  <p className="text-base text-[#4E544F] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </PageContainer>
      </Section>

      {/* 4. INDUSTRIES FAQS */}
      <Section id="industries-faqs" bg="white" paddingSize="lg">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#185D33] mb-2">
                Common Questions
              </p>
              <h2 className="font-serif text-[clamp(1.6rem,2.8vw,2.15rem)] font-bold text-[#1A1D1A] leading-tight">
                Sector &amp; Crew Requests
              </h2>
              <p className="mt-3 text-base text-[#4E544F] leading-relaxed">
                Want to see how candidates move from screening to departure?{" "}
                <Link
                  href="/services#process"
                  className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                >
                  View six-step process &rarr;
                </Link>
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={INDUSTRIES_FAQS} />
            </div>
          </div>
        </PageContainer>
      </Section>

      {/* 5. CLOSING REQUEST MANPOWER CTA */}
      <ClosingCtaBand />
    </>
  );
}
