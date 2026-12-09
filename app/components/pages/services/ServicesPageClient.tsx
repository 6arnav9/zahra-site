"use client";

import React from "react";
import ServicesHero from "./ServicesHero";
import ServicesGrid from "./ServicesGrid";
import { useViewport } from "../../../hooks/useViewport";

export default function ServicesPageClient() {
  const { mounted, isSmallPhone } = useViewport();

  if (!mounted) {
    return (
      <div className="bg-[#050505] text-white min-h-screen flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-[#006837] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div
      className={`bg-[#050505] text-white font-body min-h-screen w-full overflow-x-hidden pt-24 sm:pt-28 lg:pt-32 ${
        isSmallPhone ? "text-sm" : ""
      }`}
    >
      {/* 1. Top Section: Exclusive Recruitment Services for Diverse Needs */}
      <ServicesHero />

      {/* 2. Services Grid: Our Services (12 Exact Cards) */}
      <ServicesGrid />
    </div>
  );
}
