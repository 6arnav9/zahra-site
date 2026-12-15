import type { Metadata } from "next";
import Link from "next/link";
import { Mail, FileText } from "lucide-react";
import {
  PageBannerHeader,
  PageContainer,
  Section,
  StructuredData,
} from "../components/ui";
import { CORE_SECTORS, SITE_BRAND } from "../lib/siteData";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Careers & Job Seeker CVs | Al Zahra HR",
  description:
    "Send your CV by email to info@alzahrahr.com to be considered for overseas roles matched to client requirements at Al Zahra HR.",
  path: "/careers",
});

const CAREERS_SCHEMA = {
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
      name: "Careers",
      item: "https://alzahrahr.com/careers",
    },
  ],
};

export default function CareersPage() {
  const cvMailto = `mailto:${SITE_BRAND.email}?subject=${encodeURIComponent(
    "Application: [your trade]"
  )}`;

  return (
    <>
      <StructuredData data={CAREERS_SCHEMA} />

      {/* 1. BANNER SLOT */}
      <PageBannerHeader
        id="careers-hero"
        variant="photo"
        bannerSize="compact"
        imageKey="careers"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Careers" },
        ]}
        eyebrow="For Job Seekers"
        icon="clipboard"
        title="Careers for Job Seekers"
        lead={
          <>
            This page is for individual job seekers looking for opportunities
            through {SITE_BRAND.legalName}. Employers looking to hire workers
            should visit our Contact page.
          </>
        }
      />

      {/* 2. HOW TO SUBMIT YOUR CV */}
      <Section id="cv-submission" bg="white" paddingSize="lg">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-[#F7F5F0] rounded-[8px] border border-[#E2DDD3] p-6 sm:p-8 space-y-5">
              <div className="w-11 h-11 rounded-[6px] bg-[#EFF4F0] border border-[#DCEADF] text-[#185D33] flex items-center justify-center">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1D1A]">
                Send Your CV by Email
              </h2>

              <p className="text-base text-[#1A1D1A] leading-relaxed">
                Please email your current CV and trade details directly to{" "}
                <a
                  href={cvMailto}
                  className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                >
                  {SITE_BRAND.email}
                </a>
                . We do not list individual job openings online or accept CV
                uploads through website forms.
              </p>

              <div className="bg-white rounded-[6px] border border-[#E2DDD3] p-4 sm:p-5 space-y-2">
                <p className="text-sm font-semibold uppercase tracking-[0.06em] text-[#185D33]">
                  Suggested Email Format
                </p>
                <p className="text-base text-[#1A1D1A]">
                  <span className="font-semibold">To:</span> {SITE_BRAND.email}
                </p>
                <p className="text-base text-[#1A1D1A]">
                  <span className="font-semibold">Subject line:</span>{" "}
                  Application: [your trade]
                </p>
              </div>

              <div className="pt-1 flex flex-wrap gap-3">
                <a
                  href={cvMailto}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-[4px] bg-[#185D33] text-white font-semibold text-base hover:bg-[#114425] transition-colors"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Email Your CV</span>
                </a>
              </div>

              <p className="pt-4 border-t border-[#E2DDD3] text-base text-[#4E544F] leading-relaxed">
                Any CV or personal information you send by email is handled as
                personal data—read our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                >
                  Privacy Policy
                </Link>{" "}
                for details on how emailed CVs are handled and how to request
                deletion.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="bg-[#EFF4F0] rounded-[8px] border border-[#DCEADF] p-6">
                <h2 className="font-serif text-xl font-bold text-[#1A1D1A] mb-3">
                  Primary Industries We Recruit For
                </h2>
                <ul className="space-y-2 text-base text-[#1A1D1A]">
                  {CORE_SECTORS.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={s.href}
                        className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4 rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#185D33]"
                      >
                        {`${s.title} roles \u2192`}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-[8px] border border-[#E2DDD3] p-6 space-y-2">
                <h3 className="font-serif text-lg font-bold text-[#1A1D1A]">
                  Are You an Employer or Partner Agency?
                </h3>
                <p className="text-base text-[#4E544F] leading-relaxed">
                  Employers can{" "}
                  <Link
                    href="/contact"
                    className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                  >
                    request manpower here
                  </Link>
                  , and partner agencies can reach us on our{" "}
                  <Link
                    href="/partner"
                    className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                  >
                    Partner page
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </PageContainer>
      </Section>
    </>
  );
}
