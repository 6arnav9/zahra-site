import type { Metadata } from "next";
import ServicesPageClient from "../components/pages/services/ServicesPageClient";

export const metadata: Metadata = {
  title: "Services | Al Zahra HR - Global Manpower & Strategic Recruitment",
  description:
    "Explore Al Zahra HR's complete suite of workforce solutions: international recruitment, turnkey bulk solutions, shutdown turnaround maintenance, RPO, and executive search across the UAE, GCC, and Europe.",
  keywords: [
    "manpower services Dubai",
    "international recruitment agency UAE",
    "turnkey workforce mobilization",
    "shutdown maintenance staffing",
    "construction recruitment",
    "RPO solutions Middle East",
    "executive search GCC",
    "Al Zahra HR services",
  ],
  openGraph: {
    title: "Services | Al Zahra HR - Global Manpower & Recruitment Solutions",
    description:
      "End-to-end workforce mobilization connecting leading infrastructure, industrial, energy, and corporate enterprises across the GCC, Europe, and Asia.",
    type: "website",
    locale: "en_US",
  },
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
