import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Building2, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  Breadcrumbs,
  ClosingCtaBand,
  CountUpStat,
  FaqAccordion,
  PageContainer,
  Section,
  SectionHeader,
  StructuredData,
} from "../components/ui";
import { ABOUT_FAQS, OFFICE_LOCATIONS, SITE_BRAND } from "../lib/siteData";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us | Al Zahra HR",
  description:
    "Founded in 2001 by Mr Ashish Kumar Singh, Al Zahra HR connects Gulf and Europe employers with talent through offices in Dubai, India, and Nepal.",
  path: "/about",
});

const ABOUT_SCHEMA = {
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
          name: "About",
          item: "https://alzahrahr.com/about",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: ABOUT_FAQS.map((item) => ({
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

const LEADERSHIP_MESSAGES = [
  {
    name: "Mr Ashish Kumar Singh",
    role: "Founder and CEO",
    photo: "/images/ashish-kumar-singh.jpg",
    photoWidth: 830,
    photoHeight: 1037,
    paragraphs: [
      "At Al Zahra Human Resource Consultancy, we believe that the success of any business begins with the right people. Since our inception in 2001, we’ve dedicated ourselves to building lasting partnerships between employers and professionals across industries.",
      "Over the years, our mission has remained simple — to provide ethical, efficient, and reliable recruitment solutions that bring real value to both our clients and candidates. Through innovation, collaboration, and trust, we continue to grow as a bridge connecting skilled individuals from India and Nepal to opportunities across the Gulf and beyond.",
      "Our commitment to quality and transparency is what sets Al Zahra apart, and I look forward to continuing this journey of empowering people and shaping successful futures.",
    ],
  },
  {
    name: "Kshitij Dhungana",
    role: "Chairman",
    photo: "/images/kshitij-dhungana.jpg",
    photoWidth: 1000,
    photoHeight: 1250,
    paragraphs: [
      "Al Zahra Human Resource Consultancy was founded with a vision to redefine recruitment standards through trust, professionalism, and dedication. What began as a modest agency has now evolved into a respected name in overseas recruitment, proudly serving a diverse clientele across multiple regions.",
      "We attribute our success to the confidence of our partners and the unwavering hard work of our teams in Dubai, India, and Nepal. Every achievement is a reflection of our shared values — integrity, respect, and a genuine desire to create positive outcomes for both employers and job seekers.",
      "As we move forward, our focus remains on continuous improvement, sustainable partnerships, and maintaining the highest ethical standards that our clients have come to expect from Al Zahra.",
    ],
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <StructuredData data={ABOUT_SCHEMA} />

      {/* 1. PAGE HEADER & PROOF NUMBERS */}
      <Section id="about-hero" bg="parchment" paddingSize="md">
        <PageContainer>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About" },
            ]}
          />

          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#185D33] mb-2">
              Headquartered in Dubai Since 2001
            </p>
            <h1 className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#1A1D1A] mb-4">
              About {SITE_BRAND.legalName}
            </h1>
            <p className="text-base sm:text-[18px] leading-[1.65] text-[#4E544F]">
              An overseas recruitment and manpower supply company headquartered in Dubai, serving employers across the Gulf and Europe through our recruitment offices in India and Nepal and partner agencies in wider source countries.
            </p>
          </div>

          <div className="mt-8 bg-white rounded-[8px] border border-[#E2DDD3] p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-[#E2DDD3]">
              <div className="pt-0 md:pr-6">
                <p className="font-serif text-3xl font-bold text-[#185D33] tabular-nums">
                  Since 2001
                </p>
                <p className="text-base text-[#4E544F] mt-1.5">
                  Founded by Mr Ashish Kumar Singh with global headquarters in Dubai.
                </p>
              </div>
              <div className="pt-5 md:pt-0 md:px-6">
                <p className="font-serif text-3xl font-bold text-[#185D33]">
                  <CountUpStat target={500000} suffix="+" />
                </p>
                <p className="text-base text-[#4E544F] mt-1.5">
                  Workers deployed across client operations, sites, and projects.
                </p>
              </div>
              <div className="pt-5 md:pt-0 md:pl-6">
                <p className="font-serif text-3xl font-bold text-[#185D33]">
                  <CountUpStat target={13} suffix="+" />
                </p>
                <p className="text-base text-[#4E544F] mt-1.5">
                  Countries served across the Gulf and Europe.
                </p>
              </div>
            </div>
          </div>
        </PageContainer>
      </Section>

      {/* 2. OUR STORY */}
      <Section id="our-story" bg="white" paddingSize="lg">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#185D33] mb-2">
                Our Story
              </p>
              <h2 className="font-serif text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.18] text-[#1A1D1A]">
                Built on Long-Term Employer Partnerships Since 2001
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5 max-w-[65ch] text-base leading-[1.7] text-[#1A1D1A]">
              <p>
                Founded in 2001 by Mr Ashish Kumar Singh,{" "}
                {SITE_BRAND.legalName} is an established partner in overseas recruitment and workforce supply. With our headquarters in Dubai and dedicated recruitment offices in India and Nepal, we connect businesses across the Gulf and Europe with qualified talent across Construction, Facilities Management, Engineering, Security, and specialist trades requested by employers.
              </p>
              <p>
                Our team of experienced recruiters combines regional market knowledge with a client-focused approach to source and screen suitable candidates for each role. By understanding the practical requirements of every employer, we strive to deliver timely, ethical, and reliable staffing solutions built around professionalism and long-term partnerships.
              </p>
              <p className="text-[#4E544F]">
                We operate our own recruitment offices in Dubai, India, and Nepal, alongside approved partner agencies in additional sourcing countries.{" "}
                <Link
                  href="/where-we-source-serve"
                  className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                >
                  See where we source and serve &rarr;
                </Link>
              </p>

              <div
                id="facts-at-a-glance"
                className="mt-6 bg-[#F7F5F0] rounded-[8px] border border-[#E2DDD3] p-5 sm:p-6"
              >
                <h3 className="font-serif text-lg font-bold text-[#1A1D1A] mb-2">
                  Facts at a Glance
                </h3>
                <p className="text-base text-[#1A1D1A] leading-relaxed">
                  {SITE_BRAND.legalName} is a Dubai-headquartered overseas
                  recruitment and manpower supply company established in 2001.
                  It operates its own recruitment offices in India and Nepal and
                  works with partner agencies in other countries to source
                  workers for employers across the Gulf and Europe. The company
                  supplies construction, facilities management, engineering, and
                  security workers, with 500,000+ workers deployed.
                </p>
              </div>
            </div>
          </div>
        </PageContainer>
      </Section>

      {/* 3. LEADERSHIP MESSAGES (EXACT WORDING PRESERVED) */}
      <Section id="leadership" bg="tint" paddingSize="lg">
        <PageContainer>
          <SectionHeader
            eyebrow="Leadership"
            title="Messages From Our Leadership"
            description="Guiding principles shared by our founder and chairman."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {LEADERSHIP_MESSAGES.map((leader) => (
              <article
                key={leader.name}
                className="bg-white rounded-[8px] border border-[#E2DDD3] p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-5 mb-5 border-b border-[#E2DDD3]">
                    <div className="relative w-40 aspect-[4/5] rounded-[6px] overflow-hidden border border-[#E2DDD3] bg-[#EFF4F0] shrink-0">
                      <Image
                        src={leader.photo}
                        alt={`${leader.name}, ${leader.role}`}
                        width={leader.photoWidth}
                        height={leader.photoHeight}
                        sizes="160px"
                        quality={85}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-[#1A1D1A]">
                        {leader.name}
                      </h3>
                      <p className="text-base font-medium text-[#185D33]">
                        {leader.role}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 text-base leading-[1.7] text-[#1A1D1A]">
                    {leader.paragraphs.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <footer className="mt-6 pt-4 border-t border-[#E2DDD3]">
                  <p className="text-base font-semibold text-[#1A1D1A]">
                    {leader.name}
                  </p>
                  <p className="text-base text-[#4E544F]">
                    {leader.role}, {SITE_BRAND.legalName}
                  </p>
                </footer>
              </article>
            ))}
          </div>
        </PageContainer>
      </Section>

      {/* 4. THREE OFFICES & BRANCH LICENCES */}
      <Section id="offices" bg="white" paddingSize="lg">
        <PageContainer>
          <SectionHeader
            eyebrow="Our Offices"
            title="Three Recruitment Offices Across the UAE, India & Nepal"
            description="Employers and partners can reach all offices through our shared email address below."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {OFFICE_LOCATIONS.map((office) => (
              <div
                key={office.name}
                className="bg-[#F7F5F0] rounded-[8px] border border-[#E2DDD3] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#185D33] mb-2">
                    <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold uppercase tracking-[0.06em]">
                      {office.role}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#1A1D1A] mb-3">
                    {office.name}
                  </h3>
                  <p className="flex items-start gap-2.5 text-base text-[#4E544F] leading-relaxed">
                    <MapPin className="w-4 h-4 text-[#185D33] shrink-0 mt-1" aria-hidden="true" />
                    <span>{office.address}</span>
                  </p>
                </div>

                {"phoneDisplay" in office && office.phoneDisplay ? (
                  <p className="flex items-center gap-2.5 mt-5 pt-4 border-t border-[#E2DDD3] text-base font-semibold text-[#1A1D1A]">
                    <Phone className="w-4 h-4 text-[#185D33] shrink-0" aria-hidden="true" />
                    <a
                      href={office.phoneHref}
                      className="text-[#185D33] hover:text-[#114425] underline underline-offset-4 tabular-nums"
                    >
                      {office.phoneDisplay}
                    </a>
                  </p>
                ) : (
                  <p className="mt-5 pt-4 border-t border-[#E2DDD3] text-base text-[#4E544F]">
                    Inquiries:{" "}
                    <a
                      href={`mailto:${SITE_BRAND.email}`}
                      className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                    >
                      {SITE_BRAND.email}
                    </a>
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 bg-[#EFF4F0] rounded-[8px] border border-[#DCEADF] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="w-5 h-5 text-[#185D33] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-base font-medium text-[#1A1D1A]">
                {SITE_BRAND.branchLicenceNote}
              </p>
            </div>
            <Link
              href="/contact"
              className="text-base font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4 shrink-0"
            >
              Contact our team &rarr;
            </Link>
          </div>
        </PageContainer>
      </Section>

      {/* 5. ABOUT FAQS */}
      <Section id="about-faqs" bg="tint" paddingSize="lg">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#185D33] mb-2">
                Common Questions
              </p>
              <h2 className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-[1.18] text-[#1A1D1A]">
                Hiring With {SITE_BRAND.shortName}
              </h2>
              <p className="mt-3 text-base text-[#4E544F] leading-relaxed">
                Looking for process timelines or visa responsibilities?{" "}
                <Link
                  href="/services#process"
                  className="font-semibold text-[#185D33] hover:text-[#114425] underline underline-offset-4"
                >
                  See our six-step recruitment process &rarr;
                </Link>
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={[...ABOUT_FAQS]} />
            </div>
          </div>
        </PageContainer>
      </Section>

      {/* 6. CLOSING CTA BAND */}
      <ClosingCtaBand />
    </>
  );
}
