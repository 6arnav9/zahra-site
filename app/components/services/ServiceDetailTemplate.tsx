import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  ClosingCtaBand,
  FaqAccordion,
  PageBannerHeader,
  PageContainer,
  Reveal,
  Section,
  StructuredData,
} from "../ui";
import type { FaqItem, IconName } from "../ui";
import { APPROVED_SERVICES, SITE_BRAND } from "../../lib/siteData";
import type { SiteBannerKey } from "../../lib/siteImages";

const SERVICE_BANNER_KEYS: Record<string, SiteBannerKey> = {
  "international-recruitment": "service-international",
  "turnkey-solutions": "service-turnkey",
  "construction-recruitment": "service-construction",
  "europe-staffing": "service-europe",
  "deputation-manpower": "service-deputation",
  "national-recruitment": "service-national",
};

interface ServiceSectionBlock {
  heading: string;
  body: React.ReactNode;
}

export interface ServiceDetailTemplateProps {
  slug: string;
  breadcrumbLabel: string;
  eyebrow: string;
  h1: string;
  lead: React.ReactNode;
  icon?: IconName;
  whoItsFor: string[];
  whatsIncluded: string[];
  extraSection?: ServiceSectionBlock;
  processIntro: string;
  faqs: FaqItem[];
  serviceType: string;
  areaServed: string[];
  canonicalUrl: string;
}

export function ServiceDetailTemplate({
  slug,
  breadcrumbLabel,
  eyebrow,
  h1,
  lead,
  icon,
  whoItsFor,
  whatsIncluded,
  extraSection,
  processIntro,
  faqs,
  serviceType,
  areaServed,
  canonicalUrl,
}: ServiceDetailTemplateProps) {
  const otherServices = APPROVED_SERVICES.filter((s) => s.slug !== slug);

  const schemaData = {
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
          {
            "@type": "ListItem",
            position: 3,
            name: breadcrumbLabel,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "Service",
        name: breadcrumbLabel,
        serviceType,
        url: canonicalUrl,
        provider: {
          "@type": "EmploymentAgency",
          name: SITE_BRAND.legalName,
          url: "https://alzahrahr.com",
        },
        areaServed,
      },
      ...(faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <StructuredData data={schemaData} />

      {/* 1. COMPACT SERVICE BANNER */}
      <PageBannerHeader
        id="service-hero"
        variant="photo"
        bannerSize="compact"
        imageKey={SERVICE_BANNER_KEYS[slug] ?? "services"}
        icon={icon}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: breadcrumbLabel },
        ]}
        eyebrow={eyebrow}
        title={h1}
        lead={lead}
      />

      {/* 2. WHO IT'S FOR & WHAT'S INCLUDED */}
      <Section id="service-scope" bg="white" paddingSize="lg">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Reveal delayMs={0} className="h-full">
              <div className="h-full bg-[#F7F5F0] rounded-[8px] border border-[#E2DDD3] p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-bold text-[#1A1D1A] mb-4">
                  Who It&apos;s For
                </h2>
                <div className="space-y-4 text-base leading-[1.7] text-[#1A1D1A]">
                  {whoItsFor.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={60} className="h-full">
              <div className="h-full bg-[#F7F5F0] rounded-[8px] border border-[#E2DDD3] p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-bold text-[#1A1D1A] mb-4">
                  What&apos;s Included
                </h2>
                <div className="space-y-4 text-base leading-[1.7] text-[#1A1D1A]">
                  {whatsIncluded.map((p, idx) => (
                    <p key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-5 h-5 text-[#185D33] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{p}</span>
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </PageContainer>
      </Section>

      {/* 3. OPTIONAL SERVICE-SPECIFIC COVERAGE */}
      {extraSection && (
        <Section id="service-details" bg="tint" paddingSize="lg">
          <PageContainer>
            <h2 className="font-serif text-[clamp(1.6rem,3vw,2.2rem)] font-bold text-[#1A1D1A] mb-6">
              {extraSection.heading}
            </h2>
            {extraSection.body}
          </PageContainer>
        </Section>
      )}

      {/* 4. LINK TO SIX-STEP PROCESS & OTHER SERVICES */}
      <Section
        id="service-process-link"
        bg={extraSection ? "white" : "tint"}
        paddingSize="md"
      >
        <PageContainer>
          <div className="bg-[#EFF4F0] rounded-[8px] border border-[#DCEADF] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#185D33] mb-1.5">
                How the Process Works
              </p>
              <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
                Structured Across Six Recruitment Stages
              </h2>
              <p className="mt-2 text-base text-[#4E544F] leading-relaxed">
                {processIntro}
              </p>
            </div>
            <Link
              href="/services#process"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[4px] bg-[#185D33] text-white font-semibold text-base hover:bg-[#114425] transition-colors shrink-0"
            >
              <span>See our six-step process</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </PageContainer>
      </Section>

      {/* 5. FAQS */}
      <Section
        id="service-faqs"
        bg={extraSection ? "tint" : "white"}
        paddingSize="lg"
      >
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#185D33] mb-2">
                Common Questions
              </p>
              <h2 className="font-serif text-[clamp(1.6rem,2.8vw,2.15rem)] font-bold text-[#1A1D1A] leading-tight">
                {breadcrumbLabel} FAQs
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={faqs} />
            </div>
          </div>
        </PageContainer>
      </Section>

      {/* 6. EXPLORE OTHER SERVICES */}
      <Section id="related-services" bg="parchment" paddingSize="md">
        <PageContainer>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
              Other Recruitment Services
            </h2>
            <Link
              href="/services"
              className="text-base font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
            >
              All six services &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherServices.map((svc) => (
              <Link
                key={svc.slug}
                href={svc.href}
                className="bg-white rounded-[6px] border border-[#E2DDD3] hover:border-[#185D33] p-4 transition-colors flex flex-col justify-between"
              >
                <span className="font-serif text-base font-bold text-[#1A1D1A]">
                  {svc.title}
                </span>
                <span className="mt-2 text-base font-semibold text-[#185D33]">
                  View &rarr;
                </span>
              </Link>
            ))}
          </div>
        </PageContainer>
      </Section>

      {/* 7. CLOSING REQUEST MANPOWER CTA */}
      <ClosingCtaBand />
    </>
  );
}
