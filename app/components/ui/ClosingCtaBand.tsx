import React from "react";
import Link from "next/link";
import { PageContainer } from "./PageContainer";
import { WhatsAppButton } from "./WhatsAppButton";

interface ClosingCtaBandProps {
  heading?: string;
  description?: string;
}

export function ClosingCtaBand({
  heading = "Ready to Discuss Your Workforce Requirement?",
  description = "Send your required trades, worker count, and destination country, or reach our team directly on WhatsApp.",
}: ClosingCtaBandProps) {
  return (
    <section id="closing-cta" className="w-full bg-[#185D33] text-white py-14 sm:py-16">
      <PageContainer>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-[65ch]">
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.18] text-white">
              {heading}
            </h2>
            <p className="mt-3 text-base text-[#F7F5F0] leading-relaxed">
              {description}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-[4px] bg-white text-[#185D33] font-sans font-semibold text-base hover:bg-[#F7F5F0] hover:text-[#114425] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#185D33]"
            >
              Request Manpower
            </Link>
            <WhatsAppButton
              label="WhatsApp (+971 55 999 6543)"
              variant="outline"
              className="!bg-transparent !text-white !border-white/80 hover:!bg-[#114425] hover:!border-white"
            />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
