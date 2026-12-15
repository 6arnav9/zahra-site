import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: "light" | "dark";
  className?: string;
}

export function Breadcrumbs({
  items,
  variant = "light",
  className = "",
}: BreadcrumbsProps) {
  const isDark = variant === "dark";

  return (
    <nav aria-label="Breadcrumb" className={`mb-4 ${className}`}>
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-sm font-medium ${
          isDark ? "text-[#E3EFE6]" : "text-[#4E544F]"
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 ${
                    isDark ? "text-[#DCEADF]" : "text-[#4E544F]"
                  }`}
                  aria-hidden="true"
                />
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`underline underline-offset-4 transition-colors ${
                    isDark
                      ? "text-[#F7F5F0] hover:text-white"
                      : "text-[#185D33] hover:text-[#114425]"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={isDark ? "text-white font-semibold" : "text-[#1A1D1A] font-semibold"}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
