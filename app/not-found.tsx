import type { Metadata } from "next";
import Link from "next/link";
import { Compass } from "lucide-react";
import { IconTile, PageContainer, Section } from "./components/ui";
import { buildPageMetadata } from "./lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Page Not Found | Al Zahra HR",
  description:
    "The page you requested could not be found. Return to Home, Services, Industries, or Contact at Al Zahra HR.",
  path: "/404",
  noindex: true,
});

export default function NotFound() {
  return (
    <Section id="not-found" bg="parchment" paddingSize="xl">
      <PageContainer>
        <div className="max-w-2xl mx-auto bg-white rounded-[8px] border border-[#E2DDD3] shadow-[0_6px_20px_rgba(26,29,26,0.06)] overflow-hidden">
          <div className="h-1.5 w-full bg-[#185D33]" aria-hidden="true" />
          <div className="p-8 sm:p-10 text-center space-y-5">
            <div className="flex justify-center">
              <IconTile name="compass" size="md" surface="tint" />
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#185D33]">
              404 · Page Not Found
            </p>
            <h1 className="font-serif text-[clamp(2rem,4vw,2.75rem)] font-bold leading-tight text-[#1A1D1A]">
              We Couldn&apos;t Find That Page
            </h1>
            <p className="text-base text-[#4E544F] leading-relaxed">
              The link may be outdated or the page may have moved. Choose where
              you would like to go next:
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-[4px] bg-[#185D33] text-white font-semibold text-base hover:bg-[#114425] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#185D33] focus-visible:ring-offset-2"
              >
                Home
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-[4px] border border-[#185D33] bg-white text-[#185D33] font-semibold text-base hover:bg-[#EFF4F0] transition-colors"
              >
                Services
              </Link>
              <Link
                href="/industries"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-[4px] border border-[#185D33] bg-white text-[#185D33] font-semibold text-base hover:bg-[#EFF4F0] transition-colors"
              >
                Industries
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-[4px] border border-[#185D33] bg-white text-[#185D33] font-semibold text-base hover:bg-[#EFF4F0] transition-colors"
              >
                Contact
              </Link>
            </div>
            <span className="sr-only">
              <Compass aria-hidden="true" />
            </span>
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}
