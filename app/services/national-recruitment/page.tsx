import type { Metadata } from "next";
import { ServiceDetailTemplate } from "../../components/services/ServiceDetailTemplate";
import { SITE_BRAND } from "../../lib/siteData";

import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Local Recruitment Agency UAE | National Hiring | Al Zahra HR",
  description:
    "Local recruitment agency in the UAE for candidates already in the country, typically quicker to start.",
  path: "/services/national-recruitment",
});

const NATIONAL_FAQS = [
  {
    question: "How does local hiring differ from overseas recruitment?",
    answer:
      "We recruit from candidates already inside the country, avoiding overseas travel and typically enabling a quicker start.",
  },
  {
    question: "Can I combine local and overseas hiring?",
    answer:
      "Yes. Local recruitment is usually handled separately from overseas recruitment, but we can combine the two when you need both.",
  },
];

export default function NationalRecruitmentPage() {
  return (
    <ServiceDetailTemplate
      slug="national-recruitment"
      breadcrumbLabel="National Recruitment"
      eyebrow="Service 06 · In-Country Sourcing"
      icon="map-pin"
      h1="Local Recruitment Agency in the UAE"
      lead={
        <>
          As a{" "}
          <strong className="font-semibold text-[#1A1D1A]">
            local recruitment agency in the UAE
          </strong>
          , {SITE_BRAND.legalName} helps employers hire candidates who are
          already based in the destination country.
        </>
      }
      whoItsFor={[
        "Employers who need workers already inside the country rather than waiting for international travel.",
        "Companies balancing immediate local site needs alongside longer-term international hiring.",
      ]}
      whatsIncluded={[
        "Local candidate recruitment across the same job categories we recruit overseas when requested by clients.",
        "No overseas travel required, meaning local hiring is typically quicker to start.",
        "Option to handle local hiring separately or combine it with overseas recruitment when a requirement calls for both.",
      ]}
      processIntro="Review our screening, interview, and selection standards on our six-step recruitment process page."
      faqs={NATIONAL_FAQS}
      serviceType="National Recruitment"
      areaServed={["United Arab Emirates", "Gulf Cooperation Council"]}
      canonicalUrl="https://alzahrahr.com/services/national-recruitment"
    />
  );
}
