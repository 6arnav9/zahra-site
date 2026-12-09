"use client";

import React from "react";
import Link from "next/link";
import {
  HardHat,
  Compass,
  Users2,
  Headphones,
  Handshake,
  Flame,
  UserCheck,
  PlaneTakeoff,
  Building,
  Key,
  Users,
  Globe2,
  ArrowRight,
} from "lucide-react";

interface ServiceCard {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
}

const SERVICES_LIST: ServiceCard[] = [
  {
    id: "construction-recruitment",
    title: "Construction Recruitment...",
    description: "Construction Recruitment Services for Global Projects | Al Zahra HR",
    icon: HardHat,
    iconColor: "#d4af37",
    iconBg: "rgba(212, 175, 55, 0.15)",
  },
  {
    id: "europe-staffing",
    title: "Europe Staffing Solutions",
    description: "Europe Staffing Solution by Al Zahra HR - Smart Hiring. Flexible Options.",
    icon: Compass,
    iconColor: "#39B54A",
    iconBg: "rgba(0, 104, 55, 0.2)",
  },
  {
    id: "rpo-services",
    title: "RPO Services",
    description:
      "As one of the best helping hands in the recruitment process, Al Zahra HR is one of the best recruitment process and talent acquisition partners.",
    icon: Users2,
    iconColor: "#d4af37",
    iconBg: "rgba(212, 175, 55, 0.15)",
  },
  {
    id: "bpo-services",
    title: "BPO Services",
    description:
      "Al Zahra HR is known as the best BPO placement agency across the globe. We have recruited hundreds of candidates within diverse operational disciplines.",
    icon: Headphones,
    iconColor: "#39B54A",
    iconBg: "rgba(0, 104, 55, 0.2)",
  },
  {
    id: "payroll-contract-staffing",
    title: "Payroll and Contract Staffing...",
    description:
      "Al Zahra HR is a no. 1 payroll staffing agency and gives specialized payroll outsourcing solutions.",
    icon: Handshake,
    iconColor: "#d4af37",
    iconBg: "rgba(212, 175, 55, 0.15)",
  },
  {
    id: "shutdown-turnaround",
    title: "Shutdown Turnaround...",
    description:
      "Al Zahra HR provides the best-skilled manpower for different industrial plant shutdown maintenance.",
    icon: Flame,
    iconColor: "#39B54A",
    iconBg: "rgba(0, 104, 55, 0.2)",
  },
  {
    id: "executive-search",
    title: "Executive Search",
    description:
      "Al Zahra HR has the best executive recruiters who deploy the best manpower globally and choose the best job roles for top leadership.",
    icon: UserCheck,
    iconColor: "#d4af37",
    iconBg: "rgba(212, 175, 55, 0.15)",
  },
  {
    id: "permanent-migration",
    title: "Permanent Migration",
    description:
      "Al Zahra HR gives the best solution for permanent migration and helps in the visa processing and till the migration of the candidate.",
    icon: PlaneTakeoff,
    iconColor: "#39B54A",
    iconBg: "rgba(0, 104, 55, 0.2)",
  },
  {
    id: "national-recruitment",
    title: "National Recruitment Services",
    description:
      "Al Zahra HR provides the best manpower recruitment services across the globe for skilled and unskilled candidates.",
    icon: Building,
    iconColor: "#d4af37",
    iconBg: "rgba(212, 175, 55, 0.15)",
  },
  {
    id: "turnkey-solutions",
    title: "Turnkey Solutions",
    description:
      "Al Zahra HR gives the best turnkey solution in the meantime for the companies who need candidates in bulk within the shortest lead time.",
    icon: Key,
    iconColor: "#39B54A",
    iconBg: "rgba(0, 104, 55, 0.2)",
  },
  {
    id: "deputation-manpower",
    title: "Deputation Manpower...",
    description:
      "Al Zahra HR provides the best-skilled manpower for different industries and provides the best manpower outsourcing solutions.",
    icon: Users,
    iconColor: "#d4af37",
    iconBg: "rgba(212, 175, 55, 0.15)",
  },
  {
    id: "international-recruitment",
    title: "International Recruitment...",
    description:
      "Al Zahra HR is the top international employment agency and provides the best skilled and unskilled manpower globally.",
    icon: Globe2,
    iconColor: "#39B54A",
    iconBg: "rgba(0, 104, 55, 0.2)",
  },
];

export default function ServicesGrid() {
  return (
    <section className="relative w-full bg-[#050505] text-white py-14 sm:py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            Our Services
          </h2>
          <div className="w-12 h-1 bg-[#006837] mx-auto mt-4 rounded-full" />
        </div>

        {/* 12 Cards Grid (3 columns on desktop, 2 on tablet, 1 on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES_LIST.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-xl bg-[#0a0a0a] border border-white/10 hover:border-[#006837]/60 transition-all duration-300 hover:shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
              >
                <div>
                  {/* Top row: Title on left, Icon on right */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-[#39B54A] transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: service.iconBg,
                        color: service.iconColor,
                      }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Middle: Exact Description text */}
                  <p className="font-body text-xs sm:text-sm text-white/70 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Bottom right: READ MORE -> */}
                <div className="pt-4 border-t border-white/5 flex justify-end">
                  <Link
                    href={`/contact?tab=client&service=${service.id}`}
                    className="inline-flex items-center gap-1.5 font-label text-xs uppercase tracking-wider font-bold text-[#39B54A] hover:text-white transition-colors"
                  >
                    <span>READ MORE</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
