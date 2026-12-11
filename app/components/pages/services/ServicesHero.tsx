"use client";

import React from "react";
import { Globe2, Users, Building2, Briefcase, Award } from "lucide-react";

export default function ServicesHero() {
  return (
    <section className="relative w-full bg-[#050505] text-white pt-6 pb-12 sm:pb-16 lg:pb-20 border-b border-white/10 overflow-hidden">
      {/* Ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] sm:w-[800px] h-[350px] rounded-full bg-[#006837]/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-40 w-[350px] h-[350px] rounded-full bg-[#185D33]/8 blur-[100px]"
      />

      {/* Subtle Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Heading and Exact Content */}
          <div className="lg:col-span-7">
            <h1 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-6">
              Exclusive Recruitment Services for
              <span className="block font-headline italic font-normal text-white/95 text-3xl sm:text-5xl md:text-6xl mt-1">
                Diverse Needs.
              </span>
            </h1>

            <p className="font-body text-white/75 text-sm sm:text-base leading-relaxed text-pretty">
              The changing job market generates a wide range of worker needs for every organization. Al Zahra HR plays a crucial role in this landscape by providing comprehensive recruitment and manpower solutions from recruiting temporary staff under contracts or payroll to sourcing top executives as permanent. The overseas recruitment agency assists companies and job seekers by facilitating the staffing process across international borders. Our team is not only expert in domestic recruitment, but also our branches reach out to other ways of hiring candidates from top to lower positions. Ultimately, you will be experienced with successful global employment strategies and fostering a truly international workforce. We offer various recruitment services such as International Recruitment, Domestic or National Recruitment, Executive Search, BPO Services, Turnkey Solutions, RPO Services, Shutdown Turnaround Maintenance, Deputation Manpower Outsourcing Consultants, Contract to hire, and Permanent Migration. Check out all our services for a better understanding;
            </p>
          </div>

          {/* Right Column: Clean Editorial Visual Illustration */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md p-6 sm:p-8 rounded-xl bg-[#0a0a0a] border border-white/10 shadow-2xl overflow-hidden group">
              {/* Subtle green accent corner hairline */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#185D33]/15 via-transparent to-transparent pointer-events-none" />

              {/* Graphic Motif representing Global Talent Network */}
              <div className="flex flex-col items-center justify-center py-6 text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full bg-[#006837]/20 border border-[#006837]/40 flex items-center justify-center text-[#39B54A] shadow-[0_0_30px_rgba(0,104,55,0.3)]">
                    <Globe2 className="w-10 h-10" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-9 h-9 rounded-full bg-[#0a0a0a] border border-[#185D33]/40 flex items-center justify-center text-[#185D33]">
                    <Award className="w-4 h-4" />
                  </div>
                  <div className="absolute -bottom-2 -left-2 w-9 h-9 rounded-full bg-[#0a0a0a] border border-white/20 flex items-center justify-center text-white/80">
                    <Users className="w-4 h-4" />
                  </div>
                </div>

                <span className="font-display text-lg font-bold text-white mb-2">
                  Global Talent Mobility
                </span>
                <p className="font-body text-xs text-white/60 max-w-xs leading-relaxed mb-6">
                  Connecting enterprise employers across the GCC, Europe, and Asia with vetted skilled and professional talent.
                </p>

                <div className="w-full grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2 text-left">
                    <Building2 className="w-4 h-4 text-[#39B54A] shrink-0" />
                    <div>
                      <span className="font-label text-[10px] text-white/50 uppercase tracking-wider block">
                        Network
                      </span>
                      <span className="font-body text-xs font-semibold text-white">
                        Global Corridors
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-left">
                    <Briefcase className="w-4 h-4 text-[#185D33] shrink-0" />
                    <div>
                      <span className="font-label text-[10px] text-white/50 uppercase tracking-wider block">
                        Workforce
                      </span>
                      <span className="font-body text-xs font-semibold text-white">
                        Turnkey &amp; Executive
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
