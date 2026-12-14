import type { Metadata } from "next";
import Link from "next/link";
import { PartnerEnquiryForm } from "../components/forms";
import {
  PageBannerHeader,
  PageContainer,
  Section,
  StructuredData,
} from "../components/ui";
import { SITE_BRAND } from "../lib/siteData";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Partner Agency Enquiry | Source Countries | Al Zahra HR",
  description:
    "Partner agency enquiry for licensed recruitment agencies and trade centers in source countries looking to work with Al Zahra HR.",
  path: "/partner",
});

const PARTNER_SCHEMA = {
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
      name: "Partner",
      item: "https://alzahrahr.com/partner",
    },
  ],
};

export default function PartnerPage() {
  return (
    <>
      <StructuredData data={PARTNER_SCHEMA} />

      {/* 1. BANNER SLOT (SHORT TWO-SENTENCE INTRO ONLY) */}
      <PageBannerHeader
        id="partner-hero"
        variant="photo"
        bannerSize="compact"
        imageKey="partner"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Partner" },
        ]}
        eyebrow="Source-Country Agencies & Trade Centers"
        icon="users"
        title="Recruitment Agency & Trade Center Partners"
        lead={
          <>
            This page is for recruitment agencies and trade centers in India and
            our wider source countries who want to partner with{" "}
            {SITE_BRAND.legalName} to source candidates. It is not for
            employers requesting workers or individual job seekers.
          </>
        }
      />

      {/* 2. PARTNER ENQUIRY FORM */}
      <Section id="partner-form-section" bg="parchment" paddingSize="lg">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <PartnerEnquiryForm />
            </div>

            <div className="lg:col-span-4 space-y-5">
              <div className="bg-white rounded-[8px] border border-[#E2DDD3] p-6 space-y-3">
                <h2 className="font-serif text-xl font-bold text-[#1A1D1A]">
                  Other Enquiries
                </h2>
                <p className="text-base text-[#4E544F] leading-relaxed">
                  Employers looking to hire workers should submit a{" "}
                  <Link
                    href="/contact"
                    className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                  >
                    manpower request on our Contact page
                  </Link>
                  .
                </p>
                <p className="text-base text-[#4E544F] leading-relaxed">
                  Individual candidates should visit{" "}
                  <Link
                    href="/careers"
                    className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                  >
                    Careers
                  </Link>{" "}
                  to email their CV to {SITE_BRAND.email}.
                </p>
              </div>
            </div>
          </div>
        </PageContainer>
      </Section>
    </>
  );
}
