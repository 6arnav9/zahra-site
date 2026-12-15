"use client";

import Link from "next/link";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "text";
  href?: string;
  className?: string;
  children: React.ReactNode;
  showArrow?: boolean;
  fullWidthOnMobile?: boolean;
  size?: "sm" | "md" | "lg";
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  href,
  className = "",
  children,
  showArrow = false,
  fullWidthOnMobile = false,
  size = "md",
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 text-center font-sans font-semibold rounded-[4px] transition-colors duration-150 ease-out whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#185D33] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0] disabled:opacity-60 disabled:cursor-not-allowed";

  const sizeClasses = {
    sm: "min-h-[40px] px-4 py-2 text-sm",
    md: "min-h-[44px] px-6 py-2.5 text-base",
    lg: "min-h-[48px] px-7 py-3 text-base",
  };

  const variantClasses = {
    primary: "bg-[#185D33] text-white hover:bg-[#114425]",
    secondary:
      "bg-white text-[#185D33] border border-[#185D33] hover:bg-[#F7F5F0] hover:border-[#114425] hover:text-[#114425]",
    outline:
      "bg-transparent text-[#185D33] border border-[#185D33] hover:bg-[#185D33] hover:text-white",
    text: "bg-transparent text-[#185D33] hover:text-[#114425] px-0 py-0 min-h-0 underline-offset-4 hover:underline",
  };

  const mobileWidthClass = fullWidthOnMobile ? "w-full sm:w-auto" : "w-fit";
  const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${mobileWidthClass} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && <span aria-hidden="true">→</span>}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {content}
    </button>
  );
};
