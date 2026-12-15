import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  ClosingCtaBand,
  IconTile,
  PageBannerHeader,
  PageContainer,
  Reveal,
  Section,
  StructuredData,
} from "../ui";
import type { IconName } from "../ui";
import { CORE_SECTORS, SITE_BRAND } from "../../lib/siteData";
import type { SiteBannerKey } from "../../lib/siteImages";

const SECTOR_BANNER_KEYS: Record<string, SiteBannerKey> = {
  construction: "industry-construction",
  "facilities-management": "industry-facilities-management",
  engineering: "industry-engineering",
  security: "industry-security",
};

export interface RoleGroup {
  heading: string;
  icon?: IconName;
  roles: readonly string[];
}

export interface RelatedServiceLink {
  title: string;
  href: string;
  note: string;
}

export interface SectorDetailTemplateProps {
  slug: string;
  breadcrumbLabel: string;
  eyebrow: string;
  h1: string;
  lead: string;
  icon?: IconName;
  overviewParagraphs: readonly string[];
  facilityTypes?: readonly string[];
  roleGroups: readonly RoleGroup[];
  relatedServices: readonly RelatedServiceLink[];
  canonicalUrl: string;
}

export function SectorDetailTemplate({
  slug,
  breadcrumbLabel,
  eyebrow,
  h1,
  lead,
  icon,
  overviewParagraphs,
  facilityTypes,
  roleGroups,
  relatedServices,
  canonicalUrl,
}: SectorDetailTemplateProps) {
  const otherSectors = CORE_SECTORS.filter((s) => s.slug !== slug);

  const schemaData = {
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
        name: "Industries",
        item: "https://alzahrahr.com/industries",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: breadcrumbLabel,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <StructuredData data={schemaData} />

      {/* 1. COMPACT SECTOR BANNER */}
      <PageBannerHeader
        id="sector-hero"
        variant="photo"
        bannerSize="compact"
        imageKey={SECTOR_BANNER_KEYS[slug] ?? "industries"}
        icon={icon}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: breadcrumbLabel },
        ]}
        eyebrow={eyebrow}
        title={h1}
        lead={lead}
      />

      {/* 2. SECTOR OVERVIEW (+ FACILITY TYPES IF PRESENT) */}
      <Section id="sector-overview" bg="white" paddingSize="lg">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#185D33] mb-2">
                Sector Scope
              </p>
              <h2 className="font-serif text-[clamp(1.65rem,3vw,2.2rem)] font-bold leading-[1.18] text-[#1A1D1A]">
                How {SITE_BRAND.shortName} Supplies This Sector
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-4 max-w-[65ch] text-base leading-[1.7] text-[#1A1D1A]">
              {overviewParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}

              {facilityTypes && facilityTypes.length > 0 && (
                <div className="pt-4 mt-4 border-t border-[#E2DDD3]">
                  <h3 className="font-serif text-lg font-bold text-[#1A1D1A] mb-3">
                    Site Environments Served
                  </h3>
                  <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-base font-medium text-[#1A1D1A]">
                    {facilityTypes.map((site) => (
                      <li
                        key={site}
                        className="bg-[#F7F5F0] border border-[#E2DDD3] rounded-[6px] px-3 py-2 text-center"
                      >
                        {site}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </PageContainer>
      </Section>

      {/* 3. GROUPED ROLES LIST */}
      <Section id="sector-roles" bg="tint" paddingSize="lg">
        <PageContainer>
          <div className="mb-8 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#185D33] mb-2">
              Roles We Supply
            </p>
            <h2 className="font-serif text-[clamp(1.65rem,3vw,2.2rem)] font-bold leading-[1.18] text-[#1A1D1A]">
              Typical {breadcrumbLabel} Categories
            </h2>
            <p className="mt-2 text-base text-[#4E544F] leading-relaxed">
              Employers can request individual positions or coordinated multi-role teams through our{" "}
              <Link
                href="/services#process"
                className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
              >
                six-step recruitment process
              </Link>
              .
            </p>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 ${
              roleGroups.length === 4 ? "lg:grid-cols-2" : "lg:grid-cols-3"
            } gap-5`}
          >
            {roleGroups.map((group, idx) => (
              <Reveal key={group.heading} delayMs={idx * 60} className="h-full">
                <div
                  className="h-full bg-white rounded-[8px] border border-[#E2DDD3] p-6"
                >
                  <div className="flex items-center gap-3 mb-3 pb-3 border-b border-[#E2DDD3]">
                    {group.icon && (
                      <IconTile name={group.icon} size="sm" surface="tint" />
                    )}
                    <h3 className="font-serif text-xl font-bold text-[#1A1D1A]">
                      {group.heading}
                    </h3>
                  </div>
                  <ul className="space-y-1.5 text-base text-[#4E544F]">
                    {group.roles.map((role) => (
                      <li key={role}>{role}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </PageContainer>
      </Section>

      {/* 4. RELEVANT SERVICES & OTHER CORE SECTORS */}
      <Section id="related-services" bg="white" paddingSize="lg">
        <PageContainer>
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#185D33] mb-1.5">
              Deployment Options
            </p>
            <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
              Relevant Recruitment Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedServices.map((svc) => (
              <Link
                key={svc.href}
                href={svc.href}
                className="group arrow-nudge-group card-lift flex flex-col justify-between bg-[#F7F5F0] rounded-[8px] border border-[#E2DDD3] hover:border-[#185D33] p-5 transition-colors"
              >
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#1A1D1A] mb-2 group-hover:text-[#185D33] transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-base text-[#4E544F] leading-relaxed">
                    {svc.note}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 mt-4 text-base font-semibold text-[#185D33]">
                  Explore service{" "}
                  <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[#E2DDD3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-base font-semibold text-[#1A1D1A]">
              Explore other core sectors:
            </p>
            <div className="flex flex-wrap gap-4">
              {otherSectors.map((sector) => (
                <Link
                  key={sector.slug}
                  href={sector.href}
                  className="text-base font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                >
                  {sector.title} &rarr;
                </Link>
              ))}
            </div>
          </div>
        </PageContainer>
      </Section>

      {/* 5. CLOSING REQUEST MANPOWER CTA */}
      <ClosingCtaBand />
    </>
  );
}
