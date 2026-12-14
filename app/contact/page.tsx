import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { EmployerRequestForm } from "../components/forms";
import {
  PageBannerHeader,
  PageContainer,
  Section,
  StructuredData,
  WhatsAppButton,
} from "../components/ui";
import { OFFICE_LOCATIONS, SITE_BRAND } from "../lib/siteData";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Request Manpower | Al Zahra HR",
  description:
    "Send a manpower request to Al Zahra Human Resource Consultancy, message us on WhatsApp, or contact our Dubai, India, and Nepal offices.",
  path: "/contact",
});

const CONTACT_SCHEMA = {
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
          name: "Contact",
          item: "https://alzahrahr.com/contact",
        },
      ],
    },
    {
      "@type": "ContactPage",
      name: `Contact ${SITE_BRAND.legalName}`,
      url: "https://alzahrahr.com/contact",
      mainEntity: {
        "@type": "EmploymentAgency",
        name: SITE_BRAND.legalName,
        email: SITE_BRAND.email,
        telephone: "+97145808141",
      },
    },
  ],
};

export default function ContactPage() {
  const licenceMailto = `mailto:${SITE_BRAND.email}?subject=${encodeURIComponent(
    "Request for Branch Licence Details"
  )}`;

  return (
    <>
      <StructuredData data={CONTACT_SCHEMA} />

      {/* 1. COMPACT FORM BANNER */}
      <PageBannerHeader
        id="contact-hero"
        variant="photo"
        bannerSize="form"
        imageKey="contact"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
        eyebrow="For Employers"
        icon="briefcase"
        title="Contact & Request Manpower"
        lead={
          <>
            Submit your full workforce requirement below or contact our team on
            WhatsApp and email ({SITE_BRAND.email}).
          </>
        }
      />

      {/* 2. EMPLOYER MANPOWER REQUEST FORM + OFFICES & LICENCES */}
      <Section id="contact-main" bg="parchment" paddingSize="md">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <EmployerRequestForm />
            </div>

            <div className="lg:col-span-5 space-y-5">
              {/* Direct Contact Channels */}
              <div className="bg-white rounded-[8px] border border-[#E2DDD3] p-6 space-y-4">
                <h2 className="font-serif text-xl font-bold text-[#1A1D1A]">
                  Direct Contact
                </h2>
                <div className="space-y-2.5 text-base">
                  <p className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#185D33] shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${SITE_BRAND.email}`}
                      className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                    >
                      {SITE_BRAND.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#185D33] shrink-0" aria-hidden="true" />
                    <a
                      href={SITE_BRAND.dubaiPhoneHref}
                      className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4 tabular-nums"
                    >
                      {SITE_BRAND.dubaiPhoneDisplay}
                    </a>
                  </p>
                </div>
                <div className="pt-2">
                  <WhatsAppButton
                    label={`WhatsApp (${SITE_BRAND.whatsappDisplay})`}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Three Offices */}
              <div className="bg-white rounded-[8px] border border-[#E2DDD3] p-6 space-y-4">
                <h2 className="font-serif text-xl font-bold text-[#1A1D1A]">
                  Our Offices
                </h2>
                <div className="space-y-4 divide-y divide-[#E2DDD3]">
                  {OFFICE_LOCATIONS.map((office, idx) => (
                    <div
                      key={office.name}
                      className={idx > 0 ? "pt-4 space-y-1" : "space-y-1"}
                    >
                      <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.06em] text-[#185D33]">
                        <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{office.role}</span>
                      </p>
                      <h3 className="font-serif text-lg font-bold text-[#1A1D1A]">
                        {office.name}
                      </h3>
                      <p className="flex items-start gap-2 text-base text-[#4E544F] leading-relaxed">
                        <MapPin className="w-4 h-4 text-[#185D33] shrink-0 mt-1" aria-hidden="true" />
                        <span>{office.address}</span>
                      </p>
                      {"phoneDisplay" in office && office.phoneDisplay && (
                        <p className="text-base text-[#1A1D1A] pl-6 tabular-nums">
                          <a
                            href={office.phoneHref}
                            className="text-[#185D33] hover:text-[#114425] underline underline-offset-4 font-semibold"
                          >
                            {office.phoneDisplay}
                          </a>
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Approved Branch Licence Note */}
              <div className="bg-[#EFF4F0] rounded-[8px] border border-[#DCEADF] p-6 space-y-3">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="w-5 h-5 text-[#185D33] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-base font-medium text-[#1A1D1A] leading-relaxed">
                    {SITE_BRAND.branchLicenceNote} Clients can request branch
                    licence details directly by email below.
                  </p>
                </div>
                <a
                  href={licenceMailto}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-[4px] border border-[#185D33] bg-white text-base font-semibold text-[#185D33] hover:bg-[#F7F5F0] transition-colors"
                >
                  Request licence details
                </a>
              </div>

              <div className="bg-white rounded-[8px] border border-[#E2DDD3] p-5 text-base text-[#4E544F]">
                Looking to partner as an overseas recruitment agency?{" "}
                <Link
                  href="/partner"
                  className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                >
                  Visit our Partner page &rarr;
                </Link>
              </div>
            </div>
          </div>
        </PageContainer>
      </Section>
    </>
  );
}
