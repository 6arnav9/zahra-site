import type { Metadata } from "next";
import Link from "next/link";
import {
  PageBannerHeader,
  PageContainer,
  Section,
  StructuredData,
} from "../components/ui";
import { SITE_BRAND } from "../lib/siteData";
import { buildPageMetadata } from "../lib/seo";

/*
 * DRAFT — Website Terms of Use wording must be reviewed and approved by Ashish
 * or a lawyer before launch.
 */

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use | Al Zahra HR",
  description:
    "Website Terms of Use for Al Zahra Human Resource Consultancy covering general site information, no placement guarantees, links, and contact.",
  path: "/terms",
});

const TERMS_SCHEMA = {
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
      name: "Terms of Use",
      item: "https://alzahrahr.com/terms",
    },
  ],
};

export default function TermsOfUsePage() {
  return (
    <>
      <StructuredData data={TERMS_SCHEMA} />

      <PageBannerHeader
        id="terms-hero"
        variant="photo"
        bannerSize="compact"
        imageKey="terms"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms of Use" },
        ]}
        eyebrow="Website Notice"
        title="Website Terms of Use"
        lead={`General terms governing access to and use of the ${SITE_BRAND.legalName} website.`}
      />

      <Section id="terms-content" bg="white" paddingSize="lg">
        <PageContainer>
          <div className="max-w-[70ch] space-y-8 text-base leading-[1.7] text-[#1A1D1A]">
            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
                1. General Information
              </h2>
              <p className="text-[#4E544F]">
                The information on this website provides a general overview of{" "}
                {SITE_BRAND.legalName}, our recruitment offices, sectors
                supplied, and ways for employers, partner agencies, and job
                seekers to contact us. While we aim to keep details current,
                website content may be updated without notice.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
                2. No Guarantee of Placement or Availability
              </h2>
              <p className="text-[#4E544F]">
                Submitting a manpower request, partner enquiry, or CV by email
                does not create an employment contract or service agreement, nor
                does it guarantee candidate availability, interview outcomes, visa
                approval, or job placement. Any formal recruitment engagement is
                confirmed separately in writing.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
                3. Content Ownership
              </h2>
              <p className="text-[#4E544F]">
                All text, layout, branding, and {SITE_BRAND.shortName} logos on
                this website belong to {SITE_BRAND.legalName} unless otherwise
                noted. Client and partner company logos displayed on this site
                remain the property of their respective organisations.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
                4. Links to External Sites
              </h2>
              <p className="text-[#4E544F]">
                This website contains links to external platforms such as
                WhatsApp and official social profiles. {SITE_BRAND.legalName} is
                not responsible for the availability, content, or privacy
                practices of third-party websites.
              </p>
            </section>

            <section className="space-y-2.5 pt-4 border-t border-[#E2DDD3]">
              <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
                5. Questions &amp; Contact
              </h2>
              <p className="text-[#4E544F]">
                If you have questions about these terms or our website, please
                email{" "}
                <a
                  href={`mailto:${SITE_BRAND.email}`}
                  className="font-semibold text-[#185D33] underline underline-offset-4"
                >
                  {SITE_BRAND.email}
                </a>{" "}
                or visit our{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                >
                  Contact page
                </Link>
                .
              </p>
            </section>
          </div>
        </PageContainer>
      </Section>
    </>
  );
}
