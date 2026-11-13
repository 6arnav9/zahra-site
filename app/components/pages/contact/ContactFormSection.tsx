"use client";

import React, { useState } from "react";
import {
  Building2,
  Handshake,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Copy,
  Check,
  Phone,
} from "lucide-react";

type FormAudience = "client" | "agency" | "general";

interface FormState {
  // Common
  fullName: string;
  email: string;
  phone: string;
  message: string;
  // Client specific
  companyName: string;
  jobTitle: string;
  industry: string;
  workforceVolume: string;
  deploymentCountry: string;
  // Agency specific
  agencyName: string;
  agencyCountry: string;
  licenseNumber: string;
  agencySpecialties: string[];
  // General specific
  generalCategory: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  email: "",
  phone: "",
  message: "",
  companyName: "",
  jobTitle: "",
  industry: "Construction & Building",
  workforceVolume: "50 - 200",
  deploymentCountry: "United Arab Emirates",
  agencyName: "",
  agencyCountry: "",
  licenseNumber: "",
  agencySpecialties: ["Construction & Trades", "General Labor"],
  generalCategory: "Verify Job Offer / Visa",
};

const INDUSTRY_OPTIONS = [
  "Construction & Building",
  "Hospitality & Cleaning",
  "Healthcare & Medical",
  "Electrical & Mechanical (MEP)",
  "Transportation & Drivers",
  "Security Services",
  "Oil & Gas / Industrial",
  "Other",
];

const VOLUME_OPTIONS = [
  "Under 50",
  "50 - 200",
  "200 - 500",
  "500+",
];

const DEPLOYMENT_COUNTRIES = [
  "United Arab Emirates",
  "Saudi Arabia",
  "Qatar",
  "Oman",
  "Kuwait",
  "Bahrain",
  "Europe (Romania, Poland, etc.)",
  "Other Country",
];

const AGENCY_SPECIALTY_OPTIONS = [
  "Construction & Trades",
  "Electrical & Plumbing",
  "Hospitality & Hotel Staff",
  "Nurses & Medical Staff",
  "Drivers & Logistics",
  "General Labor",
];

export default function ContactFormSection({
  initialAudience = "client",
}: {
  initialAudience?: FormAudience;
}) {
  const [activeAudience, setActiveAudience] = useState<FormAudience>(initialAudience);
  const [formData, setFormData] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [copiedRefId, setCopiedRefId] = useState(false);

  const handleCopyRefId = (text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedRefId(true);
      setTimeout(() => setCopiedRefId(false), 2000);
    }
  };

  // Sync initial tab with URL parameters if present
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const timer = setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab") || params.get("type");
      const hash = window.location.hash.toLowerCase();

      if (
        tab === "agency" ||
        tab === "partner" ||
        hash.includes("partner") ||
        hash.includes("agency")
      ) {
        setActiveAudience("agency");
      } else if (
        tab === "client" ||
        tab === "hire" ||
        hash.includes("client") ||
        hash.includes("hire")
      ) {
        setActiveAudience("client");
      } else if (tab === "general" || hash.includes("general")) {
        setActiveAudience("general");
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const handleAudienceChange = (tab: FormAudience) => {
    setActiveAudience(tab);
    setErrors({});
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const toggleSpecialty = (specialty: string) => {
    setFormData((prev) => {
      const exists = prev.agencySpecialties.includes(specialty);
      return {
        ...prev,
        agencySpecialties: exists
          ? prev.agencySpecialties.filter((s) => s !== specialty)
          : [...prev.agencySpecialties, specialty],
      };
    });
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your name";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number";
    }

    if (activeAudience === "client") {
      if (!formData.companyName.trim()) {
        newErrors.companyName = "Please enter your company name";
      }
    }

    if (activeAudience === "agency") {
      if (!formData.agencyName.trim()) {
        newErrors.agencyName = "Please enter your agency name";
      }
      if (!formData.agencyCountry.trim()) {
        newErrors.agencyCountry = "Please enter your country and city";
      }
      if (!formData.licenseNumber.trim()) {
        newErrors.licenseNumber = "Please enter your license number";
      }
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please write a short message with your requirements";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const generatedRef =
        "AZ-" + Math.floor(100000 + Math.random() * 900000).toString();
      setReferenceId(generatedRef);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const resetForm = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setIsSubmitted(false);
    setReferenceId("");
  };

  return (
    <section
      id="contact-form-section"
      className="relative w-full bg-[#050505] text-white py-6 sm:py-10 lg:py-14 overflow-hidden"
    >
      {/* Subtle Architectural Dot Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none z-0"
        style={{
          backgroundImage: "radial-gradient(#006837 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      {/* Ambient Editorial Emerald Glow */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[360px] bg-[#006837]/10 rounded-full blur-[140px] pointer-events-none z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Display Heading & Narrative */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="font-headline italic text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-medium tracking-tight text-white leading-[1.12] mb-3 sm:mb-4 max-w-3xl mx-auto [text-wrap:balance]">
            Get in Touch with <span className="text-[#006837] not-italic font-semibold">Al Zahra HR</span>
          </h1>
          <p className="font-body text-sm sm:text-base md:text-lg text-white/75 max-w-[55ch] mx-auto leading-[1.65] [text-wrap:pretty]">
            Whether you need to hire workforce for your projects or want to partner with us as a recruitment agency, our team in Dubai is here to help.
          </p>
        </div>

        {/* ─── AUDIENCE SELECTOR PILLS ─── */}
        <div className="w-full mb-6 sm:mb-8">
          <div
            role="tablist"
            aria-label="Choose inquiry type"
            className="grid grid-cols-1 xs:grid-cols-3 gap-2 p-1.5 bg-[#0e0e0e] border border-white/10 rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeAudience === "client"}
              onClick={() => handleAudienceChange("client")}
              className={`flex items-center justify-center gap-2 py-3 px-3 rounded-md font-label text-xs sm:text-[13px] font-semibold tracking-[0.03em] transition-all duration-200 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006837] ${
                activeAudience === "client"
                  ? "bg-[#006837] text-white shadow-md shadow-[#006837]/30"
                  : "text-white/70 hover:text-white hover:bg-white/5"
              }`}
            >
              <Building2 className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">Hire Workers</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeAudience === "agency"}
              onClick={() => handleAudienceChange("agency")}
              className={`flex items-center justify-center gap-2 py-3 px-3 rounded-md font-label text-xs sm:text-[13px] font-semibold tracking-[0.03em] transition-all duration-200 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006837] ${
                activeAudience === "agency"
                  ? "bg-[#006837] text-white shadow-md shadow-[#006837]/30"
                  : "text-white/70 hover:text-white hover:bg-white/5"
              }`}
            >
              <Handshake className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">Partner Agency</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeAudience === "general"}
              onClick={() => handleAudienceChange("general")}
              className={`flex items-center justify-center gap-2 py-3 px-3 rounded-md font-label text-xs sm:text-[13px] font-semibold tracking-[0.03em] transition-all duration-200 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006837] ${
                activeAudience === "general"
                  ? "bg-[#006837] text-white shadow-md shadow-[#006837]/30"
                  : "text-white/70 hover:text-white hover:bg-white/5"
              }`}
            >
              <MessageSquare className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">General Inquiry</span>
            </button>
          </div>
        </div>

        {/* ─── FORM CONTAINER ─── */}
        <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-4 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden">
          {/* Subtle Gold Architectural Hairline */}
          <div
            className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          {isSubmitted ? (
            /* ─── SUBMISSION CONFIRMATION STATE ─── */
            <div className="text-center py-6 sm:py-10 animate-in fade-in duration-500">
              <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-4 rounded-full bg-[#006837]/20 border border-[#006837] flex items-center justify-center text-[#39B54A]">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-white/5 border border-white/10 font-mono text-xs tabular-nums tracking-wider text-white/80 mb-3">
                <span>Reference ID: <strong className="text-[#39B54A] font-bold">{referenceId}</strong></span>
                <button
                  type="button"
                  onClick={() => handleCopyRefId(referenceId)}
                  className="inline-flex items-center gap-1 text-[11px] text-white/60 hover:text-white transition-colors ml-1 pl-2 border-l border-white/10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#006837] rounded"
                  title="Copy Reference ID"
                >
                  {copiedRefId ? (
                    <>
                      <Check className="w-3 h-3 text-[#39B54A]" />
                      <span className="text-[#39B54A]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <h3 className="font-headline italic text-2xl sm:text-3xl lg:text-4xl text-white font-medium mb-2.5 [text-wrap:balance]">
                Thank You! We Received Your Message
              </h3>

              <p className="font-body text-sm sm:text-base text-white/75 max-w-[48ch] mx-auto leading-[1.65] [text-wrap:pretty] mb-6">
                Thank you, <span className="text-white font-semibold">{formData.fullName}</span>. We have received your request. Our team will review your details and get back to you within 24 hours.
              </p>

              <div className="p-4 rounded-lg bg-white/[0.03] border border-white/10 max-w-md mx-auto mb-6 text-left font-body text-xs sm:text-[13px] text-white/80 space-y-2">
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-white/50">Email:</span>
                  <span className="font-medium text-white">{formData.email}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-white/50">Phone:</span>
                  <span className="font-medium text-white tabular-nums">{formData.phone}</span>
                </div>
                {activeAudience === "client" && (
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-white/50">Company:</span>
                    <span className="font-medium text-white">{formData.companyName}</span>
                  </div>
                )}
                {activeAudience === "agency" && (
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-white/50">Agency:</span>
                    <span className="font-medium text-white">{formData.agencyName}</span>
                  </div>
                )}
                <div className="flex justify-between py-1">
                  <span className="text-white/50">Office:</span>
                  <span className="font-medium text-[#d4af37]">Dubai Headquarters</span>
                </div>
              </div>

              <p className="text-xs text-white/50 mb-6 flex items-center justify-center gap-1.5 flex-wrap">
                <span>Need urgent workforce deployment?</span>
                <a
                  href="tel:+971559996543"
                  className="text-[#d4af37] font-semibold hover:underline tabular-nums"
                >
                  Call Dubai HQ directly (+971 55 999 6543)
                </a>
              </p>

              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-white/10 hover:bg-white/15 text-white font-label font-semibold text-xs sm:text-sm uppercase tracking-[0.08em] border border-white/15 transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            /* ─── ACTIVE FORM ─── */
            <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
              {/* 1. CLIENT FIELDS */}
              {activeAudience === "client" && (
                <div className="space-y-4 sm:space-y-5 animate-in fade-in duration-300">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="companyName" className="block font-body text-xs sm:text-[13px] font-medium text-white/90 mb-1.5 tracking-[0.01em]">
                        Company Name <span className="text-[#39B54A] font-bold">*</span>
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        autoComplete="organization"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="e.g. Al Naboodah Construction"
                        className={`w-full font-body text-base sm:text-sm px-3.5 py-3 rounded-md bg-white/[0.04] border ${
                          errors.companyName ? "border-red-500" : "border-white/15 focus:border-[#006837]"
                        } text-white placeholder:text-white/35 font-normal focus:outline-none focus:ring-1 focus:ring-[#006837] min-h-[48px]`}
                      />
                      {errors.companyName && (
                        <p className="mt-1 font-body text-[11px] sm:text-xs text-red-400 font-medium flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.companyName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="jobTitle" className="block font-body text-xs sm:text-[13px] font-medium text-white/90 mb-1.5 tracking-[0.01em]">
                        Your Job Title
                      </label>
                      <input
                        id="jobTitle"
                        name="jobTitle"
                        type="text"
                        autoComplete="organization-title"
                        value={formData.jobTitle}
                        onChange={handleChange}
                        placeholder="e.g. Operations Manager"
                        className="w-full font-body text-base sm:text-sm px-3.5 py-3 rounded-md bg-white/[0.04] border border-white/15 focus:border-[#006837] text-white placeholder:text-white/35 font-normal focus:outline-none focus:ring-1 focus:ring-[#006837] min-h-[48px]"
                      />
                    </div>
                  </div>

                  {/* Industry & Country */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="industry" className="block font-body text-xs sm:text-[13px] font-medium text-white/90 mb-1.5 tracking-[0.01em]">
                        Industry <span className="text-[#39B54A] font-bold">*</span>
                      </label>
                      <select
                        id="industry"
                        name="industry"
                        value={formData.industry}
                        onChange={handleChange}
                        className="w-full font-body text-base sm:text-sm px-3.5 py-3 rounded-md bg-[#0a0a0a] border border-white/15 focus:border-[#006837] text-white focus:outline-none focus:ring-1 focus:ring-[#006837] min-h-[48px]"
                      >
                        {INDUSTRY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#0a0a0a] text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="deploymentCountry" className="block font-body text-xs sm:text-[13px] font-medium text-white/90 mb-1.5 tracking-[0.01em]">
                        Work Location <span className="text-[#39B54A] font-bold">*</span>
                      </label>
                      <select
                        id="deploymentCountry"
                        name="deploymentCountry"
                        value={formData.deploymentCountry}
                        onChange={handleChange}
                        className="w-full font-body text-base sm:text-sm px-3.5 py-3 rounded-md bg-[#0a0a0a] border border-white/15 focus:border-[#006837] text-white focus:outline-none focus:ring-1 focus:ring-[#006837] min-h-[48px]"
                      >
                        {DEPLOYMENT_COUNTRIES.map((country) => (
                          <option key={country} value={country} className="bg-[#0a0a0a] text-white">
                            {country}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Workforce Volume Chips */}
                  <div>
                    <label className="block font-body text-xs sm:text-[13px] font-medium text-white/90 mb-2 tracking-[0.01em]">
                      How many workers do you need?
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {VOLUME_OPTIONS.map((vol) => (
                        <button
                          key={vol}
                          type="button"
                          aria-pressed={formData.workforceVolume === vol}
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, workforceVolume: vol }))
                          }
                          className={`py-2.5 px-3 rounded-md font-body text-xs sm:text-[13px] tabular-nums tracking-[0.02em] border text-center transition-all min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006837] ${
                            formData.workforceVolume === vol
                              ? "bg-[#006837]/30 border-[#006837] text-white font-semibold shadow-sm"
                              : "bg-white/[0.03] border-white/10 text-white/70 hover:border-white/25 hover:text-white font-medium"
                          }`}
                        >
                          {vol}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 2. RECRUITMENT PARTNER AGENCY FIELDS */}
              {activeAudience === "agency" && (
                <div className="space-y-4 sm:space-y-5 animate-in fade-in duration-300">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="agencyName" className="block font-body text-xs sm:text-[13px] font-medium text-white/90 mb-1.5 tracking-[0.01em]">
                        Agency Name <span className="text-[#39B54A] font-bold">*</span>
                      </label>
                      <input
                        id="agencyName"
                        name="agencyName"
                        type="text"
                        autoComplete="organization"
                        value={formData.agencyName}
                        onChange={handleChange}
                        placeholder="e.g. Apex Overseas Ltd."
                        className={`w-full font-body text-base sm:text-sm px-3.5 py-3 rounded-md bg-white/[0.04] border ${
                          errors.agencyName ? "border-red-500" : "border-white/15 focus:border-[#006837]"
                        } text-white placeholder:text-white/35 font-normal focus:outline-none focus:ring-1 focus:ring-[#006837] min-h-[48px]`}
                      />
                      {errors.agencyName && (
                        <p className="mt-1 font-body text-[11px] sm:text-xs text-red-400 font-medium flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.agencyName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="agencyCountry" className="block font-body text-xs sm:text-[13px] font-medium text-white/90 mb-1.5 tracking-[0.01em]">
                        Your Country & City <span className="text-[#39B54A] font-bold">*</span>
                      </label>
                      <input
                        id="agencyCountry"
                        name="agencyCountry"
                        type="text"
                        autoComplete="country-name"
                        value={formData.agencyCountry}
                        onChange={handleChange}
                        placeholder="e.g. India (Mumbai) / Nepal (Kathmandu)"
                        className={`w-full font-body text-base sm:text-sm px-3.5 py-3 rounded-md bg-white/[0.04] border ${
                          errors.agencyCountry ? "border-red-500" : "border-white/15 focus:border-[#006837]"
                        } text-white placeholder:text-white/35 font-normal focus:outline-none focus:ring-1 focus:ring-[#006837] min-h-[48px]`}
                      />
                      {errors.agencyCountry && (
                        <p className="mt-1 font-body text-[11px] sm:text-xs text-red-400 font-medium flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.agencyCountry}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="licenseNumber" className="block font-body text-xs sm:text-[13px] font-medium text-white/90 mb-1.5 tracking-[0.01em]">
                      Government License Number <span className="text-[#39B54A] font-bold">*</span>
                    </label>
                    <input
                      id="licenseNumber"
                      name="licenseNumber"
                      type="text"
                      autoComplete="off"
                      value={formData.licenseNumber}
                      onChange={handleChange}
                      placeholder="e.g. License or Registration ID"
                      className={`w-full font-body text-base sm:text-sm px-3.5 py-3 rounded-md bg-white/[0.04] border ${
                        errors.licenseNumber ? "border-red-500" : "border-white/15 focus:border-[#006837]"
                      } text-white placeholder:text-white/35 font-normal focus:outline-none focus:ring-1 focus:ring-[#006837] min-h-[48px]`}
                    />
                    {errors.licenseNumber && (
                      <p className="mt-1 font-body text-[11px] sm:text-xs text-red-400 font-medium flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.licenseNumber}
                      </p>
                    )}
                  </div>

                  {/* Sourcing Specialties */}
                  <div>
                    <label className="block font-body text-xs sm:text-[13px] font-medium text-white/90 mb-2 tracking-[0.01em]">
                      Types of workers you supply (select all that apply)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {AGENCY_SPECIALTY_OPTIONS.map((spec) => {
                        const isSelected = formData.agencySpecialties.includes(spec);
                        return (
                          <button
                            key={spec}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => toggleSpecialty(spec)}
                            className={`py-2 px-2.5 rounded-md font-body text-xs sm:text-[13px] border text-left transition-all min-h-[40px] flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006837] ${
                              isSelected
                                ? "bg-[#006837]/30 border-[#006837] text-white font-semibold"
                                : "bg-white/[0.03] border-white/10 text-white/70 hover:border-white/20 hover:text-white font-normal"
                            }`}
                          >
                            <span className="truncate">{spec}</span>
                            {isSelected && <span className="text-[#39B54A] text-xs font-bold">✓</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* 3. GENERAL INQUIRY FIELDS */}
              {activeAudience === "general" && (
                <div className="space-y-4 sm:space-y-5 animate-in fade-in duration-300">
                  <div>
                    <label htmlFor="generalCategory" className="block font-body text-xs sm:text-[13px] font-medium text-white/90 mb-1.5 tracking-[0.01em]">
                      What is your message about?
                    </label>
                    <select
                      id="generalCategory"
                      name="generalCategory"
                      value={formData.generalCategory}
                      onChange={handleChange}
                      className="w-full font-body text-base sm:text-sm px-3.5 py-3 rounded-md bg-[#0a0a0a] border border-white/15 focus:border-[#006837] text-white focus:outline-none focus:ring-1 focus:ring-[#006837] min-h-[48px]"
                    >
                      <option value="Verify Job Offer / Visa">Verify Job Offer / Visa</option>
                      <option value="Media & Press">Media & Press</option>
                      <option value="Supplier / Vendor">Supplier / Vendor</option>
                      <option value="Jobs at Al Zahra">Jobs at Al Zahra</option>
                      <option value="General Question">General Question</option>
                    </select>
                  </div>
                </div>
              )}

              {/* ─── COMMON CONTACT DETAILS ─── */}
              <div className="pt-2 border-t border-white/10 space-y-4 sm:space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="fullName" className="block font-body text-xs sm:text-[13px] font-medium text-white/90 mb-1.5 tracking-[0.01em]">
                      Your Name <span className="text-[#39B54A] font-bold">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Tariq Mansoor"
                      className={`w-full font-body text-base sm:text-sm px-3.5 py-3 rounded-md bg-white/[0.04] border ${
                        errors.fullName ? "border-red-500" : "border-white/15 focus:border-[#006837]"
                      } text-white placeholder:text-white/35 font-normal focus:outline-none focus:ring-1 focus:ring-[#006837] min-h-[48px]`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 font-body text-[11px] sm:text-xs text-red-400 font-medium flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-body text-xs sm:text-[13px] font-medium text-white/90 mb-1.5 tracking-[0.01em]">
                      Email Address <span className="text-[#39B54A] font-bold">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. name@company.com"
                      className={`w-full font-body text-base sm:text-sm px-3.5 py-3 rounded-md bg-white/[0.04] border ${
                        errors.email ? "border-red-500" : "border-white/15 focus:border-[#006837]"
                      } text-white placeholder:text-white/35 font-normal focus:outline-none focus:ring-1 focus:ring-[#006837] min-h-[48px]`}
                    />
                    {errors.email && (
                      <p className="mt-1 font-body text-[11px] sm:text-xs text-red-400 font-medium flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block font-body text-xs sm:text-[13px] font-medium text-white/90 mb-1.5 tracking-[0.01em]">
                    Phone / WhatsApp (with country code) <span className="text-[#39B54A] font-bold">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +971 50 123 4567"
                    className={`w-full font-body text-base sm:text-sm px-3.5 py-3 rounded-md bg-white/[0.04] border ${
                      errors.phone ? "border-red-500" : "border-white/15 focus:border-[#006837]"
                    } text-white placeholder:text-white/35 font-normal tabular-nums focus:outline-none focus:ring-1 focus:ring-[#006837] min-h-[48px]`}
                  />
                  {errors.phone && (
                    <p className="mt-1 font-body text-[11px] sm:text-xs text-red-400 font-medium flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block font-body text-xs sm:text-[13px] font-medium text-white/90 mb-1.5 tracking-[0.01em]">
                    {activeAudience === "client"
                      ? "Job Details & Requirements"
                      : activeAudience === "agency"
                      ? "Tell Us About Your Agency"
                      : "Your Message"}{" "}
                    <span className="text-[#39B54A] font-bold">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={
                      activeAudience === "client"
                        ? "Tell us what roles you need, start dates, and any specific requirements..."
                        : activeAudience === "agency"
                        ? "Tell us about your agency's experience, available workers, and specialties..."
                        : "Write your message here..."
                    }
                    className={`w-full font-body text-base sm:text-sm px-3.5 py-3 rounded-md bg-white/[0.04] border ${
                      errors.message ? "border-red-500" : "border-white/15 focus:border-[#006837]"
                    } text-white placeholder:text-white/35 font-normal focus:outline-none focus:ring-1 focus:ring-[#006837]`}
                  />
                  {errors.message && (
                    <p className="mt-1 font-body text-[11px] sm:text-xs text-red-400 font-medium flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.message}
                    </p>
                  )}
                </div>
              </div>

              {/* ─── SUBMIT ACTION & REASSURANCE ─── */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] sm:min-h-[52px] px-6 py-3.5 rounded-md bg-[#006837] hover:bg-[#004d29] disabled:opacity-50 text-white font-label text-xs sm:text-sm font-bold uppercase tracking-[0.14em] transition-all duration-200 flex items-center justify-center gap-2 active:scale-98 shadow-lg shadow-[#006837]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39B54A]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>
                        {activeAudience === "client"
                          ? "Send Request"
                          : activeAudience === "agency"
                          ? "Submit Partnership Request"
                          : "Send Message"}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                {/* Enterprise Trust & SLA Reassurance Strip */}
                <div className="mt-4 pt-3.5 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-white/65">
                  <div className="flex items-center gap-1.5 text-center sm:text-left">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#39B54A] flex-shrink-0" />
                    <span>Direct review by Dubai HQ. Inquiries answered within 24 hours.</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium text-white/80">
                    <span className="text-white/40 hidden sm:inline">•</span>
                    <Phone className="w-3 h-3 text-[#d4af37] flex-shrink-0" />
                    <span>Urgent mobilization:</span>
                    <a
                      href="tel:+971559996543"
                      className="text-[#d4af37] hover:text-[#e5c158] font-semibold tabular-nums underline decoration-white/20 hover:decoration-[#d4af37] transition-colors"
                    >
                      +971 55 999 6543
                    </a>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
