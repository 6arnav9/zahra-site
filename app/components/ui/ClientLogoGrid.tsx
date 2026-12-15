import React from "react";
import Image from "next/image";

export interface ClientLogoItem {
  name: string;
  src: string;
}

interface ClientLogoGridProps {
  items: ClientLogoItem[];
  showNames?: boolean;
}

const BYPASS_OPTIMIZER_PATHS = new Set([
  "/logos/saleh-constructions.png",
  "/logos/aroma.png",
  "/logos/orient-irrigation.png",
]);

export function ClientLogoGrid({ items, showNames = true }: ClientLogoGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
      {items.map((item) => {
        const bypassOptimizer =
          item.src.toLowerCase().endsWith(".svg") ||
          BYPASS_OPTIMIZER_PATHS.has(item.src);
        return (
          <div
            key={item.name}
            className="card-lift bg-white border border-[#E2DDD3] hover:border-[#185D33] hover:shadow-[0_6px_16px_rgba(26,29,26,0.06)] rounded-[8px] p-4 flex flex-col items-center justify-center text-center gap-2.5 min-h-[120px] transition-all duration-150"
          >
            <div className="relative w-full max-w-[140px] h-12 flex items-center justify-center">
              <Image
                src={item.src}
                alt={`${item.name} logo`}
                fill
                sizes="140px"
                loading="eager"
                unoptimized={bypassOptimizer}
                className="object-contain p-1"
              />
            </div>
            {showNames && (
              <span className="text-sm font-medium text-[#4E544F] leading-snug">
                {item.name}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
