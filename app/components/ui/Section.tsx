import React from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  bg?: "parchment" | "white" | "tint" | "green" | "charcoal" | "ink" | "black" | "transparent";
  showGrid?: boolean;
  gridSize?: "sm" | "md" | "lg";
  showGlow?: boolean;
  glowPosition?: "center" | "right" | "bottom" | "top-right";
  glowColor?: "green";
  paddingSize?: "none" | "sm" | "md" | "lg" | "xl";
  className?: string;
  children: React.ReactNode;
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  (
    {
      id,
      bg = "parchment",
      paddingSize = "md",
      className = "",
      children,
      showGrid: _showGrid,
      gridSize: _gridSize,
      showGlow: _showGlow,
      glowPosition: _glowPosition,
      glowColor: _glowColor,
      ...props
    },
    ref
  ) => {
    const bgClasses = {
      parchment: "bg-[#F7F5F0] text-[#1A1D1A]",
      white: "bg-white text-[#1A1D1A] border-y border-[#E2DDD3]",
      tint: "bg-[#EFF4F0] text-[#1A1D1A] border-y border-[#E2DDD3]",
      green: "bg-[#185D33] text-white",
      charcoal: "bg-[#1A1D1A] text-[#F7F5F0]",
      ink: "bg-[#1A1D1A] text-white",
      black: "bg-[#1A1D1A] text-white",
      transparent: "bg-transparent text-[#1A1D1A]",
    };

    const paddingClasses = {
      none: "py-0",
      sm: "py-10 sm:py-12",
      md: "py-14 sm:py-20",
      lg: "py-16 sm:py-24",
      xl: "py-20 sm:py-28",
    };

    return (
      <section
        ref={ref}
        id={id}
        className={`relative w-full font-sans ${bgClasses[bg]} ${paddingClasses[paddingSize]} ${className}`}
        {...props}
      >
        {children}
      </section>
    );
  }
);

Section.displayName = "Section";
