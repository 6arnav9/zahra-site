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
 * DRAFT — Privacy Policy wording must be reviewed and approved by Ashish or a lawyer
 * before launch (including email provider name and formal retention period).
 */

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Al Zahra HR",
  description:
    "How Al Zahra Human Resource Consultancy handles contact form submissions, partner agency details, emailed CVs, analytics, and data requests.",
  path: "/privacy-policy",
});

const PRIVACY_SCHEMA = {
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
      name: "Privacy Policy",
      item: "https://alzahrahr.com/privacy-policy",
    },
  ],
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <StructuredData data={PRIVACY_SCHEMA} />

      <PageBannerHeader
        id="privacy-hero"
        variant="photo"
        bannerSize="compact"
        imageKey="privacy-policy"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
        eyebrow="Data Handling Notice"
        title="Privacy Policy"
        lead={`How ${SITE_BRAND.legalName} handles details submitted through our website forms and emailed CVs.`}
      />

      <Section id="privacy-content" bg="white" paddingSize="lg">
        <PageContainer>
          <div className="max-w-[70ch] space-y-8 text-base leading-[1.7] text-[#1A1D1A]">
            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
                1. Information We Collect
              </h2>
              <p>We collect information only when you choose to contact us:</p>
              <ul className="list-disc pl-6 space-y-1.5 text-[#4E544F]">
                <li>
                  <strong className="text-[#1A1D1A]">Employer manpower request forms:</strong>{" "}
                  trades needed, number of workers, destination country, target
                  start date, company name, contact person, email address, phone
                  number, and any optional notes you include.
                </li>
                <li>
                  <strong className="text-[#1A1D1A]">Partner agency enquiry form:</strong>{" "}
                  agency or trade center name, country, city, local licence or
                  registration number, trades or candidate pools supplied, years
                  of operation, contact person, phone or WhatsApp number, and
                  email address.
                </li>
                <li>
                  <strong className="text-[#1A1D1A]">Emailed job seeker CVs:</strong>{" "}
                  CVs, work history, trade qualifications, and contact details
                  that candidates email directly to{" "}
                  <a
                    href={`mailto:${SITE_BRAND.email}`}
                    className="font-semibold text-[#185D33] underline underline-offset-4"
                  >
                    {SITE_BRAND.email}
                  </a>
                  .
                </li>
              </ul>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
                2. Why We Use This Information
              </h2>
              <p className="text-[#4E544F]">
                We use submitted information strictly to review and respond to
                employer workforce requirements, evaluate overseas recruitment
                agency partner enquiries, and consider job seeker CVs matched to
                open client requirements. We do not sell personal data.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
                3. Who Sees Your Information
              </h2>
              <p className="text-[#4E544F]">
                Your enquiry or emailed CV is visible to our internal recruitment
                teams across our Dubai, India, and Nepal offices where relevant
                to your request. Form messages are routed through our website
                email delivery provider strictly for delivering messages to{" "}
                {SITE_BRAND.email} (the specific provider name will be updated
                here once our domain email service is activated).
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
                4. How Long We Keep Information
              </h2>
              <p className="text-[#4E544F]">
                We keep your information only as long as needed to respond and
                for our records.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
                5. Asking for Correction or Deletion
              </h2>
              <p className="text-[#4E544F]">
                You may contact{" "}
                <a
                  href={`mailto:${SITE_BRAND.email}`}
                  className="font-semibold text-[#185D33] underline underline-offset-4"
                >
                  {SITE_BRAND.email}
                </a>{" "}
                at any time to ask what information we hold from your enquiry or
                CV, or to ask us to correct or delete it.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
                6. Cookies &amp; Analytics
              </h2>
              <p className="text-[#4E544F]">
                This website does not set advertising cookies or cross-site
                tracking cookies. No website analytics are enabled until launch;
                if analytics are added, we will use only cookieless analytics
                that do not store personal identifiers across visits.
              </p>
            </section>

            <section className="space-y-2.5 pt-4 border-t border-[#E2DDD3]">
              <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
                7. Contact Us
              </h2>
              <p className="text-[#4E544F]">
                {SITE_BRAND.legalName} — 401, NGI Building, Port Saeed, Deira,
                Dubai, UAE. Email:{" "}
                <a
                  href={`mailto:${SITE_BRAND.email}`}
                  className="font-semibold text-[#185D33] underline underline-offset-4"
                >
                  {SITE_BRAND.email}
                </a>{" "}
                · Phone:{" "}
                <a
                  href={SITE_BRAND.dubaiPhoneHref}
                  className="font-semibold text-[#185D33] underline underline-offset-4 tabular-nums"
                >
                  {SITE_BRAND.dubaiPhoneDisplay}
                </a>
                .
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="text-base font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                >
                  Go to Contact page &rarr;
                </Link>
              </div>
            </section>
          </div>
        </PageContainer>
      </Section>
    </>
  );
}
