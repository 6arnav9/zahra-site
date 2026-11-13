"use client";

import React from "react";
import ContactFormSection from "./ContactFormSection";
import ContactOffices from "./ContactOffices";
import { useViewport } from "../../../hooks/useViewport";

export default function ContactPageClient() {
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
      {/* Main Form Section */}
      <ContactFormSection />

      {/* Offices & Map Section */}
      <ContactOffices />
    </div>
  );
}
