import React from "react";

export function SourceServeCorridorGraphic() {
  return (
    <figure
      aria-labelledby="corridor-graphic-title corridor-graphic-desc"
      className="bg-white rounded-[8px] border border-[#E2DDD3] p-4 sm:p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-[#E2DDD3]">
        <div>
          <p
            id="corridor-graphic-title"
            className="font-serif text-xl font-bold text-[#1A1D1A]"
          >
            Recruitment Corridors by Region
          </p>
          <p id="corridor-graphic-desc" className="text-base text-[#4E544F]">
            Solid lines show own offices in India and Nepal; dashed lines show
            regional partner agency networks feeding Dubai headquarters for Gulf
            and Europe employers.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-[#4E544F] shrink-0">
          <span className="inline-flex items-center gap-2">
            <span
              className="w-5 h-0.5 bg-[#185D33] inline-block"
              aria-hidden="true"
            />
            Own offices
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              className="w-5 h-0.5 border-t-2 border-dashed border-[#4E544F] inline-block"
              aria-hidden="true"
            />
            Partner agencies
          </span>
        </div>
      </div>

      {/* Desktop horizontal inline-SVG corridor graphic */}
      <svg
        viewBox="0 0 960 356"
        role="img"
        aria-label="Diagram showing Al Zahra sourcing hubs in India, Nepal, South Asia, Southeast Asia, and Africa connecting via Dubai headquarters to Gulf and Europe client markets"
        className="hidden md:block w-full h-auto"
      >
        <title>Al Zahra Sourcing and Client Region Corridors</title>
        <desc>
          Own recruitment offices in India and Nepal and partner agencies in
          South Asia, Southeast Asia, and Africa connect through Dubai
          headquarters to supply client companies across the Gulf and Europe.
        </desc>

        {/* Left-to-center connectors */}
        <path
          d="M 300 54 C 345 54, 345 178, 390 178"
          fill="none"
          stroke="#185D33"
          strokeWidth="2.2"
        />
        <path
          d="M 300 135 C 345 135, 345 178, 390 178"
          fill="none"
          stroke="#6A716B"
          strokeWidth="1.6"
          strokeDasharray="5 4"
        />
        <path
          d="M 300 211 C 345 211, 345 178, 390 178"
          fill="none"
          stroke="#6A716B"
          strokeWidth="1.6"
          strokeDasharray="5 4"
        />
        <path
          d="M 300 296 C 345 296, 345 178, 390 178"
          fill="none"
          stroke="#6A716B"
          strokeWidth="1.6"
          strokeDasharray="5 4"
        />

        {/* Center-to-right connectors */}
        <path
          d="M 570 178 C 615 178, 615 104, 660 104"
          fill="none"
          stroke="#185D33"
          strokeWidth="2.2"
        />
        <path
          d="M 570 178 C 615 178, 615 252, 660 252"
          fill="none"
          stroke="#185D33"
          strokeWidth="2.2"
        />

        {/* Endpoint anchor dots */}
        <circle cx="390" cy="178" r="4" fill="#185D33" />
        <circle cx="570" cy="178" r="4" fill="#185D33" />
        <circle cx="660" cy="104" r="4" fill="#185D33" />
        <circle cx="660" cy="252" r="4" fill="#185D33" />

        {/* Left Column: Own Offices */}
        <rect
          x="16"
          y="18"
          width="284"
          height="72"
          rx="6"
          fill="#185D33"
        />
        <text
          x="32"
          y="46"
          fill="#E3EFE6"
          fontSize="12"
          fontWeight="600"
          letterSpacing="0.6"
        >
          OWN RECRUITMENT OFFICES
        </text>
        <text x="32" y="72" fill="#FFFFFF" fontSize="16" fontWeight="700">
          India · Nepal
        </text>

        {/* Left Column: South Asia Partners */}
        <rect
          x="16"
          y="102"
          width="284"
          height="66"
          rx="6"
          fill="#F7F5F0"
          stroke="#E2DDD3"
          strokeWidth="1.2"
        />
        <text
          x="32"
          y="128"
          fill="#185D33"
          fontSize="12"
          fontWeight="600"
          letterSpacing="0.5"
        >
          SOUTH ASIA PARTNERS
        </text>
        <text x="32" y="152" fill="#1A1D1A" fontSize="14" fontWeight="600">
          Pakistan · Bangladesh · Sri Lanka
        </text>

        {/* Left Column: Southeast Asia Partners */}
        <rect
          x="16"
          y="178"
          width="284"
          height="66"
          rx="6"
          fill="#F7F5F0"
          stroke="#E2DDD3"
          strokeWidth="1.2"
        />
        <text
          x="32"
          y="204"
          fill="#185D33"
          fontSize="12"
          fontWeight="600"
          letterSpacing="0.5"
        >
          SOUTHEAST ASIA PARTNERS
        </text>
        <text x="32" y="228" fill="#1A1D1A" fontSize="14" fontWeight="600">
          Philippines · Indonesia · Vietnam
        </text>

        {/* Left Column: Africa Partners (wrapped cleanly on 2 lines) */}
        <rect
          x="16"
          y="254"
          width="284"
          height="84"
          rx="6"
          fill="#F7F5F0"
          stroke="#E2DDD3"
          strokeWidth="1.2"
        />
        <text
          x="32"
          y="280"
          fill="#185D33"
          fontSize="12"
          fontWeight="600"
          letterSpacing="0.5"
        >
          AFRICA PARTNERS
        </text>
        <text x="32" y="303" fill="#1A1D1A" fontSize="14" fontWeight="600">
          Kenya · Uganda · Ghana
        </text>
        <text x="32" y="324" fill="#1A1D1A" fontSize="14" fontWeight="600">
          Nigeria · Ethiopia · Egypt
        </text>

        {/* Center Anchor: Dubai Headquarters */}
        <rect
          x="390"
          y="120"
          width="180"
          height="116"
          rx="8"
          fill="#EFF4F0"
          stroke="#185D33"
          strokeWidth="2"
        />
        <text
          x="480"
          y="154"
          textAnchor="middle"
          fill="#185D33"
          fontSize="12"
          fontWeight="700"
          letterSpacing="0.7"
        >
          GLOBAL HQ
        </text>
        <text
          x="480"
          y="183"
          textAnchor="middle"
          fill="#1A1D1A"
          fontSize="18"
          fontWeight="700"
        >
          Dubai, UAE
        </text>
        <text
          x="480"
          y="210"
          textAnchor="middle"
          fill="#4E544F"
          fontSize="14"
          fontWeight="600"
        >
          Established 2001
        </text>

        {/* Right Column: Gulf Region */}
        <rect
          x="660"
          y="44"
          width="284"
          height="120"
          rx="8"
          fill="#FFFFFF"
          stroke="#185D33"
          strokeWidth="1.5"
        />
        <text
          x="680"
          y="74"
          fill="#185D33"
          fontSize="12"
          fontWeight="700"
          letterSpacing="0.6"
        >
          GULF CLIENT MARKETS
        </text>
        <text x="680" y="106" fill="#1A1D1A" fontSize="16" fontWeight="700">
          UAE · Saudi Arabia · Qatar
        </text>
        <text x="680" y="132" fill="#4E544F" fontSize="15" fontWeight="600">
          Oman · Kuwait · Bahrain
        </text>

        {/* Right Column: Europe Staffing */}
        <rect
          x="660"
          y="192"
          width="284"
          height="120"
          rx="8"
          fill="#FFFFFF"
          stroke="#185D33"
          strokeWidth="1.5"
        />
        <text
          x="680"
          y="222"
          fill="#185D33"
          fontSize="12"
          fontWeight="700"
          letterSpacing="0.6"
        >
          EUROPE STAFFING
        </text>
        <text x="680" y="254" fill="#1A1D1A" fontSize="15.5" fontWeight="700">
          Cyprus · Croatia · Romania · Malta
        </text>
        <text x="680" y="280" fill="#4E544F" fontSize="15" fontWeight="600">
          Greece · Russia · Serbia
        </text>
      </svg>

      {/* Mobile vertical inline-SVG corridor graphic */}
      <svg
        viewBox="0 0 340 460"
        role="img"
        aria-label="Vertical corridor diagram showing sourcing hubs in India, Nepal, South Asia, Southeast Asia, and Africa connecting via Dubai headquarters to Gulf and Europe client markets"
        className="md:hidden w-full h-auto"
      >
        <title>Al Zahra Sourcing and Client Corridors (Mobile)</title>
        <desc>
          Sourcing hubs connect downward through Dubai headquarters to Gulf and
          Europe employers.
        </desc>

        {/* Vertical Spine */}
        <line
          x1="170"
          y1="196"
          x2="170"
          y2="310"
          stroke="#185D33"
          strokeWidth="2"
        />
        <circle cx="170" cy="222" r="4" fill="#185D33" />
        <circle cx="170" cy="296" r="4" fill="#185D33" />

        {/* Own Offices */}
        <rect x="8" y="8" width="324" height="54" rx="6" fill="#185D33" />
        <text x="22" y="30" fill="#E3EFE6" fontSize="11" fontWeight="700">
          OWN RECRUITMENT OFFICES
        </text>
        <text x="22" y="50" fill="#FFFFFF" fontSize="15" fontWeight="700">
          India · Nepal
        </text>

        {/* Partner Agencies by Region */}
        <rect
          x="8"
          y="70"
          width="324"
          height="126"
          rx="6"
          fill="#F7F5F0"
          stroke="#E2DDD3"
          strokeWidth="1.2"
        />
        <text x="22" y="92" fill="#185D33" fontSize="11" fontWeight="700">
          PARTNER AGENCIES BY REGION
        </text>
        <text x="22" y="114" fill="#1A1D1A" fontSize="13" fontWeight="600">
          South Asia: Pakistan · Bangladesh · Sri Lanka
        </text>
        <text x="22" y="138" fill="#1A1D1A" fontSize="13" fontWeight="600">
          Southeast Asia: Philippines · Indonesia · Vietnam
        </text>
        <text x="22" y="162" fill="#1A1D1A" fontSize="12.5" fontWeight="600">
          Africa: Kenya · Uganda · Ghana · Nigeria
        </text>
        <text x="22" y="182" fill="#1A1D1A" fontSize="12.5" fontWeight="600">
          Ethiopia · Egypt
        </text>

        {/* Center HQ */}
        <rect
          x="44"
          y="222"
          width="252"
          height="74"
          rx="8"
          fill="#EFF4F0"
          stroke="#185D33"
          strokeWidth="2"
        />
        <text
          x="170"
          y="246"
          textAnchor="middle"
          fill="#185D33"
          fontSize="11"
          fontWeight="700"
        >
          GLOBAL HEADQUARTERS · SINCE 2001
        </text>
        <text
          x="170"
          y="274"
          textAnchor="middle"
          fill="#1A1D1A"
          fontSize="17"
          fontWeight="700"
        >
          Dubai, UAE
        </text>

        {/* Client Markets */}
        <rect
          x="8"
          y="310"
          width="324"
          height="66"
          rx="6"
          fill="#FFFFFF"
          stroke="#185D33"
          strokeWidth="1.5"
        />
        <text x="22" y="334" fill="#185D33" fontSize="11" fontWeight="700">
          GULF CLIENT MARKETS
        </text>
        <text x="22" y="358" fill="#1A1D1A" fontSize="13.5" fontWeight="600">
          UAE · Saudi Arabia · Qatar · Oman · Kuwait · Bahrain
        </text>

        <rect
          x="8"
          y="386"
          width="324"
          height="66"
          rx="6"
          fill="#FFFFFF"
          stroke="#185D33"
          strokeWidth="1.5"
        />
        <text x="22" y="410" fill="#185D33" fontSize="11" fontWeight="700">
          EUROPE STAFFING MARKETS
        </text>
        <text x="22" y="434" fill="#1A1D1A" fontSize="13.5" fontWeight="600">
          Cyprus · Croatia · Romania · Malta · Greece · Russia · Serbia
        </text>
      </svg>

      <figcaption className="sr-only">
        Text summary of regions is provided directly in the Candidate Sourcing
        and Client Markets sections below.
      </figcaption>
    </figure>
  );
}
