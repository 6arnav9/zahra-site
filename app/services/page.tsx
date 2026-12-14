import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  ClosingCtaBand,
  FaqAccordion,
  PageBannerHeader,
  PageContainer,
  ProcessSteps,
  Reveal,
  Section,
  SectionHeader,
  StructuredData,
} from "../components/ui";
import { APPROVED_SERVICES, SITE_BRAND } from "../lib/siteData";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Services & Recruitment Process | Al Zahra HR",
  description:
    "An overseas recruitment agency in the Gulf and Europe offering six workforce models and a six-step process from sourcing through to departure.",
  path: "/services",
});

const SERVICES_HUB_FAQS = [
  {
    question: "What does an overseas recruitment agency do?",
    answer:
      "We help facilitate employers in the hiring process by sourcing, selecting, and deploying suitable, high-quality candidates from foreign countries.",
  },
  {
    question: "How long does overseas recruitment take?",
    answer: "In the range of 15–25 days post selection.",
  },
  {
    question: "Who handles visa processing and departure?",
    answer:
      "Generally, the employer provides the visa, with full assistance from Al Zahra Human Resource Consultancy on local processes in the country where candidates are selected. Departure is handled based on the agreement between Al Zahra and the employer.",
  },
];

const SERVICES_HUB_SCHEMA = {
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
          name: "Services",
          item: "https://alzahrahr.com/services",
        },
      ],
    },
    {
      "@type": "CollectionPage",
      name: `Recruitment Services | ${SITE_BRAND.legalName}`,
      url: "https://alzahrahr.com/services",
      about: {
        "@type": "EmploymentAgency",
        name: SITE_BRAND.legalName,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: SERVICES_HUB_FAQS.map((item) => ({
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

export default function ServicesHubPage() {
  return (
    <>
      <StructuredData data={SERVICES_HUB_SCHEMA} />

      {/* 1. SERVICES HUB BANNER */}
      <PageBannerHeader
        id="services-hero"
        variant="photo"
        bannerSrc="/images/services-banner.jpg"
        bannerAlt="Project engineer wearing a safety helmet reviewing architectural floor plans"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
        eyebrow="Workforce Solutions Since 2001"
        title="Overseas Recruitment Agency in the Gulf and Europe"
        lead={
          <>
            {SITE_BRAND.legalName} supplies workers, full project crews, and
            local candidates through six defined recruitment services backed by
            our offices in Dubai, India, and Nepal and partner agencies across
            wider source countries.
          </>
        }
      />

      {/* 2. SIX APPROVED SERVICES */}
      <Section id="services-list" bg="white" paddingSize="lg">
        <PageContainer>
          <SectionHeader
            eyebrow="Service Models"
            title="Six Ways We Supply Your Workforce"
            description="Select a recruitment model below to review scope, sourcing coverage, and service FAQs."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {APPROVED_SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delayMs={idx * 60} className="h-full">
                <Link
                  href={service.href}
                  className="group arrow-nudge-group card-lift flex flex-col justify-between h-full bg-[#F7F5F0] rounded-[8px] border border-[#E2DDD3] hover:border-[#185D33] p-6 transition-colors"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#185D33] mb-2 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </p>
                    <h2 className="font-serif text-xl font-bold text-[#1A1D1A] mb-2.5 group-hover:text-[#185D33] transition-colors">
                      {service.title}
                    </h2>
                    <p className="text-base text-[#4E544F] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 mt-5 text-base font-semibold text-[#185D33]">
                    Explore service{" "}
                    <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </PageContainer>
      </Section>

      {/* 3. SIX-STEP RECRUITMENT PROCESS (TARGET FOR /services#process) */}
      <Section id="process" bg="tint" paddingSize="lg">
        <PageContainer>
          <SectionHeader
            eyebrow="How We Work"
            title="Our Six-Step Recruitment Process"
            description="Every overseas deployment follows a transparent workflow from initial workforce brief through to scheduled departure."
          />

          <ProcessSteps withAnchor={false} />
        </PageContainer>
      </Section>

      {/* 4. SERVICES HUB FAQS */}
      <Section id="services-faqs" bg="white" paddingSize="lg">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#185D33] mb-2">
                Frequently Asked Questions
              </p>
              <h2 className="font-serif text-[clamp(1.6rem,2.8vw,2.15rem)] font-bold text-[#1A1D1A] leading-tight">
                How Overseas Recruitment Works
              </h2>
              <p className="mt-3 text-base text-[#4E544F] leading-relaxed">
                Looking for office addresses or hiring from India and Nepal?{" "}
                <Link
                  href="/about"
                  className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                >
                  Visit our About page &rarr;
                </Link>
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={SERVICES_HUB_FAQS} />
            </div>
          </div>
        </PageContainer>
      </Section>

      {/* 5. CLOSING CTA BAND */}
      <ClosingCtaBand />
    </>
  );
}
