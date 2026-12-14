import React from "react";
import Image from "next/image";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";
import { IconTile, type IconName } from "./IconTile";
import { PageContainer } from "./PageContainer";

interface PageBannerHeaderProps {
  id?: string;
  variant?: "photo" | "tinted";
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  lead: React.ReactNode;
  icon?: IconName;
  bannerSrc?: string;
  bannerAlt?: string;
}

export function PageBannerHeader({
  id = "page-banner",
  variant = "tinted",
  breadcrumbs,
  eyebrow,
  title,
  lead,
  icon,
  bannerSrc = "/images/home-hero-engineers.jpg",
  bannerAlt = "Commercial construction and industrial project site",
}: PageBannerHeaderProps) {
  if (variant === "photo") {
    return (
      <section
        id={id}
        className="relative overflow-hidden bg-[#1A1D1A] text-white py-12 sm:py-14 border-b border-[#2E332E]"
      >
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <Image
            src={bannerSrc}
            alt={bannerAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(26, 29, 26, 0.92) 0%, rgba(26, 29, 26, 0.80) 55%, rgba(24, 93, 51, 0.78) 100%)",
            }}
          />
        </div>

        <PageContainer className="relative z-10 hero-settle">
          <Breadcrumbs items={breadcrumbs} variant="dark" />
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#E3EFE6] mb-2">
              {eyebrow}
            </p>
            <h1 className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white mb-4">
              {title}
            </h1>
            <div className="text-base sm:text-[18px] leading-[1.65] text-[#F7F5F0] [&_strong]:text-white [&_strong]:font-semibold">
              {lead}
            </div>
          </div>
        </PageContainer>
      </section>
    );
  }

  return (
    <section
      id={id}
      className="bg-[#EFF4F0] text-[#1A1D1A] py-10 sm:py-12 border-b border-[#DCEADF]"
    >
      <PageContainer>
        <Breadcrumbs items={breadcrumbs} variant="light" />
        <div className="max-w-3xl">
          <div className="flex items-start gap-4">
            {icon && (
              <IconTile
                name={icon}
                size="md"
                surface="white"
                className="mt-1 hidden sm:flex"
              />
            )}
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#185D33] mb-2">
                {eyebrow}
              </p>
              <h1 className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#1A1D1A] mb-4">
                {title}
              </h1>
              <div className="text-base sm:text-[18px] leading-[1.65] text-[#4E544F] [&_strong]:text-[#1A1D1A] [&_strong]:font-semibold">
                {lead}
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
