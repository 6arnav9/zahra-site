import React from "react";
import { CountUpStat } from "./CountUpStat";
import { SITE_BRAND } from "../../lib/siteData";

interface ProofStatStripProps {
  showLicenceNote?: boolean;
  className?: string;
}

export function ProofStatStrip({
  showLicenceNote = false,
  className = "",
}: ProofStatStripProps) {
  return (
    <div
      className={`bg-white rounded-[8px] border border-[#E2DDD3] p-6 sm:p-8 ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-[#E2DDD3]">
        <div className="pt-0 md:pr-6">
          <p className="font-serif text-3xl sm:text-[34px] font-bold text-[#185D33] leading-tight tabular-nums">
            Since 2001
          </p>
          <p className="text-base text-[#4E544F] mt-2 leading-relaxed">
            Headquartered in Dubai with dedicated recruitment offices in India
            and Nepal.
          </p>
        </div>

        <div className="pt-5 md:pt-0 md:px-6">
          <p className="font-serif text-3xl sm:text-[34px] font-bold text-[#185D33] leading-tight">
            <CountUpStat target={500000} suffix="+" />
          </p>
          <p className="text-base text-[#4E544F] mt-2 leading-relaxed">
            Workers deployed across projects, facilities, and client
            operations.
          </p>
        </div>

        <div className="pt-5 md:pt-0 md:pl-6">
          <p className="font-serif text-3xl sm:text-[34px] font-bold text-[#185D33] leading-tight">
            <CountUpStat target={13} suffix="+" />
          </p>
          <p className="text-base text-[#4E544F] mt-2 leading-relaxed">
            Countries served across the Gulf and Europe through offices and
            partner agencies.
          </p>
        </div>
      </div>

      {showLicenceNote && (
        <p className="mt-6 pt-5 border-t border-[#E2DDD3] text-base text-[#4E544F]">
          {SITE_BRAND.branchLicenceNote}
        </p>
      )}
    </div>
  );
}
