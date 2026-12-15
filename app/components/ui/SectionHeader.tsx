import React from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center" | "right";
  layout?: "stacked" | "split";
  actions?: React.ReactNode;
  className?: string;
  isWatch?: boolean;
  isPhone?: boolean;
  isLandscape?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = "left",
  layout = "stacked",
  actions,
  className = "",
}) => {
  const alignmentClasses = {
    left: "text-start items-start",
    center: "text-center items-center mx-auto",
    right: "text-end items-end",
  };

  if (layout === "split") {
    return (
      <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 ${className}`}>
        <div className="max-w-2xl">
          {eyebrow && (
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#185D33] mb-2">
              {eyebrow}
            </p>
          )}
          <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.18] text-[#1A1D1A]">
            {title}
          </h2>
        </div>
        {(description || actions) && (
          <div className="max-w-md space-y-4">
            {description && (
              <p className="text-base text-[#4E544F] leading-relaxed">{description}</p>
            )}
            {actions}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`flex flex-col max-w-[65ch] mb-10 ${alignmentClasses[align]} ${className}`}>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#185D33] mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.18] text-[#1A1D1A]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base text-[#4E544F] leading-relaxed">{description}</p>
      )}
      {actions && <div className="mt-6">{actions}</div>}
    </div>
  );
};
