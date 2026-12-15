import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`bg-white border border-[#E2DDD3] rounded-[8px] p-6 ${className}`}
    >
      {children}
    </div>
  );
}
