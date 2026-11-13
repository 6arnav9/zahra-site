"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  Copy,
  Check,
  Compass,
  Building2,
} from "lucide-react";

interface OfficeLocation {
  id: string;
  city: string;
  country: string;
  address: string;
  floor: string;
  phone?: string;
  phoneLink?: string;
  email: string;
  hours: string;
  mapQueryUrl: string;
  directionsUrl: string;
  isHQ?: boolean;
}

const OFFICES: OfficeLocation[] = [
  {
    id: "dubai",
    city: "Dubai",
    country: "United Arab Emirates",
    address: "2701, Prime Tower, Business Bay, Dubai, United Arab Emirates",
    floor: "27th Floor, Suite 2701",
    phone: "+971 55 999 6543",
    phoneLink: "tel:+971559996543",
    email: "info@alzahrahr.com",
    hours: "Mon – Fri: 08:30 – 18:00 (GST)",
    mapQueryUrl:
      "https://maps.google.com/maps?q=The%20Prime%20Tower%2C%20Business%20Bay%2C%20Dubai&t=&z=16&ie=UTF8&iwloc=&output=embed",
    directionsUrl: "https://maps.google.com/?q=The+Prime+Tower+Business+Bay+Dubai",
    isHQ: true,
  },
  {
    id: "mumbai",
    city: "Mumbai & Delhi",
    country: "India",
    address: "Bandra Kurla Complex (BKC), Mumbai & Connaught Place, New Delhi",
    floor: "Regional Office",
    email: "partners.in@alzahrahr.com",
    hours: "Mon – Sat: 09:30 – 18:30 (IST)",
    mapQueryUrl:
      "https://maps.google.com/maps?q=Bandra%20Kurla%20Complex%2C%20Mumbai%2C%20Maharashtra&t=&z=14&ie=UTF8&iwloc=&output=embed",
    directionsUrl: "https://maps.google.com/?q=Bandra+Kurla+Complex+Mumbai",
  },
  {
    id: "kathmandu",
    city: "Kathmandu",
    country: "Nepal",
    address: "Sinamangal, Ring Road, Kathmandu, Nepal",
    floor: "Regional Office",
    email: "partners.np@alzahrahr.com",
    hours: "Sun – Fri: 09:30 – 17:30 (NPT)",
    mapQueryUrl:
      "https://maps.google.com/maps?q=Sinamangal%2C%20Kathmandu%2C%20Nepal&t=&z=15&ie=UTF8&iwloc=&output=embed",
    directionsUrl: "https://maps.google.com/?q=Sinamangal+Kathmandu+Nepal",
  },
];

export default function ContactOffices() {
  const [activeOfficeId, setActiveOfficeId] = useState<string>("dubai");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeOffice =
    OFFICES.find((o) => o.id === activeOfficeId) || OFFICES[0];

  const handleCopy = (key: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  return (
    <section
      id="contact-offices-map"
      className="relative w-full bg-[#050505] text-white py-10 sm:py-14 lg:py-20 border-t border-white/10 overflow-hidden"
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
        className="absolute bottom-0 right-1/4 w-[500px] h-[320px] bg-[#006837]/10 rounded-full blur-[140px] pointer-events-none z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Simple & Clean Header */}
        <div className="text-center max-w-xl mx-auto mb-6 sm:mb-8">
          <h2 className="font-headline italic text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-medium tracking-tight text-white leading-[1.15] mb-2 sm:mb-3 [text-wrap:balance]">
            Our Offices
          </h2>
          <p className="font-body text-sm sm:text-base text-white/75 max-w-[50ch] mx-auto leading-[1.6] [text-wrap:pretty]">
            Visit our offices in Dubai, India, and Nepal, or get in touch directly.
          </p>
        </div>

        {/* ─── LOCATION SELECTOR SWITCHER (Top Buttons) ─── */}
        <div className="w-full mb-4 sm:mb-6">
          <div
            role="tablist"
            aria-label="Select office location"
            className="grid grid-cols-3 gap-1.5 p-1 bg-[#0a0a0a] border border-white/10 rounded-lg max-w-md mx-auto"
          >
            {OFFICES.map((office) => {
              const isSelected = office.id === activeOfficeId;
              return (
                <button
                  key={office.id}
                  id={`office-tab-${office.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`office-panel-${office.id}`}
                  onClick={() => setActiveOfficeId(office.id)}
                  className={`py-2.5 px-2 rounded-md font-label text-xs sm:text-sm font-semibold tracking-[0.03em] transition-all duration-200 min-h-[44px] flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006837] ${
                    isSelected
                      ? "bg-[#006837] text-white shadow-md shadow-[#006837]/30"
                      : "text-white/70 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span className="truncate">{office.city.split("&")[0].trim()}</span>
                  {office.isHQ && (
                    <span className="text-[10px] font-mono uppercase tracking-wider text-white/90 hidden xs:inline px-1 py-0.5 rounded bg-white/15">
                      HQ
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ─── MAP & INFORMATION CONTAINER ─── */}
        <div className="bg-[#0a0a0a] border border-white/10 rounded-xl overflow-hidden shadow-2xl relative">
          {/* Subtle Gold Architectural Hairline */}
          <div
            className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent pointer-events-none z-10"
            aria-hidden="true"
          />

          {/* ─── EMBEDDED MAP VIEW (Dark Mode) ─── */}
          <div className="relative w-full h-[280px] xs:h-[320px] sm:h-[400px] lg:h-[460px] bg-[#050505] overflow-hidden">
            <iframe
              src={activeOffice.mapQueryUrl}
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter: "invert(92%) hue-rotate(180deg) contrast(115%) brightness(88%)",
              }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Al Zahra HR ${activeOffice.city} Office Map`}
              className="w-full h-full block"
            />

            {/* Directions Link Overlay (Bottom Right of Map) */}
            <div className="absolute bottom-3 right-3 z-10">
              <a
                href={activeOffice.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#006837] hover:bg-[#004d29] text-white font-label font-bold text-xs uppercase tracking-[0.08em] transition-colors shadow-lg shadow-black/50 border border-white/10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39B54A]"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Directions</span>
                <ExternalLink className="w-3 h-3 text-white/70" />
              </a>
            </div>
          </div>

          {/* ─── DETAILS PANEL ─── */}
          <div
            id={`office-panel-${activeOffice.id}`}
            role="tabpanel"
            aria-labelledby={`office-tab-${activeOffice.id}`}
            className="p-4 sm:p-6 lg:p-8 bg-[#0c0c0c] border-t border-white/10"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {/* Column 1: Address */}
              <div className="space-y-2">
                <div className="font-label text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#d4af37] flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Address</span>
                </div>
                <p className="font-body text-xs sm:text-sm text-white/90 leading-[1.6] font-normal [text-wrap:pretty]">
                  {activeOffice.address}
                </p>
                <div className="pt-1 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(`${activeOffice.id}-address`, activeOffice.address)
                    }
                    className="inline-flex items-center gap-1 font-body text-[11px] sm:text-xs text-white/60 hover:text-white transition-colors tracking-[0.01em] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#006837] rounded"
                  >
                    {copiedKey === `${activeOffice.id}-address` ? (
                      <>
                        <Check className="w-3 h-3 text-[#39B54A]" />
                        <span className="text-[#39B54A]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Column 2: Contact Details */}
              <div className="space-y-2.5">
                <div className="font-label text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#d4af37] flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Contact Details</span>
                </div>

                {activeOffice.phone && activeOffice.phoneLink && (
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#39B54A] flex-shrink-0" />
                      <a
                        href={activeOffice.phoneLink}
                        className="font-body text-xs sm:text-sm text-white hover:text-[#39B54A] font-semibold tabular-nums tracking-wide transition-colors flex items-center gap-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#006837] rounded"
                      >
                        <span>{activeOffice.phone}</span>
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(`${activeOffice.id}-phone`, activeOffice.phone || "")
                      }
                      className="inline-flex items-center gap-1 text-[11px] text-white/50 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#006837] rounded"
                      title="Copy phone number"
                    >
                      {copiedKey === `${activeOffice.id}-phone` ? (
                        <>
                          <Check className="w-3 h-3 text-[#39B54A]" />
                          <span className="text-[#39B54A]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span className="hidden xs:inline">Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                  <div className="flex items-center gap-2 truncate">
                    <Mail className="w-3.5 h-3.5 text-white/50 flex-shrink-0" />
                    <a
                      href={`mailto:${activeOffice.email}`}
                      className="font-body text-xs sm:text-sm text-white hover:text-[#39B54A] transition-colors truncate tracking-[0.01em] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#006837] rounded"
                    >
                      {activeOffice.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(`${activeOffice.id}-email`, activeOffice.email)
                    }
                    className="inline-flex items-center gap-1 text-[11px] text-white/50 hover:text-white transition-colors flex-shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#006837] rounded"
                    title="Copy email address"
                  >
                    {copiedKey === `${activeOffice.id}-email` ? (
                      <>
                        <Check className="w-3 h-3 text-[#39B54A]" />
                        <span className="text-[#39B54A]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span className="hidden xs:inline">Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Column 3: Office Hours */}
              <div className="space-y-2">
                <div className="font-label text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#d4af37] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Office Hours</span>
                </div>
                <p className="font-body text-xs sm:text-sm text-white/90 font-normal tabular-nums leading-relaxed">
                  {activeOffice.hours}
                </p>
                <div className="pt-2">
                  <a
                    href={activeOffice.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-white/5 hover:bg-white/10 text-white font-label font-bold text-xs uppercase tracking-[0.08em] border border-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006837]"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#006837]" />
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3 text-white/50" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
