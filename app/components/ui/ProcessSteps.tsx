import React from "react";

export const RECRUITMENT_STEPS = [
  {
    number: "01",
    title: "Client Requirement",
    description:
      "We review your workforce needs, role criteria, and destination before sourcing begins.",
  },
  {
    number: "02",
    title: "Pre-Screening & Shortlisting",
    description:
      "We test skills, hold initial interviews, and shortlist best-matching candidates.",
  },
  {
    number: "03",
    title: "Client Interview",
    description:
      "Shortlisted candidates interview with your team to confirm fit and expectations.",
  },
  {
    number: "04",
    title: "Selection",
    description:
      "Candidates complete trade checks and reference verifications before final selection.",
  },
  {
    number: "05",
    title: "Visa Processing",
    description: "We manage visa paperwork for the destination country.",
  },
  {
    number: "06",
    title: "Departure",
    description: "We arrange travel so selected candidates depart on schedule.",
  },
] as const;

export function ProcessSteps({ withAnchor = true }: { withAnchor?: boolean }) {
  return (
    <div id={withAnchor ? "process" : undefined} className="scroll-mt-24">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {RECRUITMENT_STEPS.map((step) => (
          <div
            key={step.number}
            className="bg-white border border-[#E2DDD3] rounded-[8px] p-6"
          >
            <p className="text-sm font-semibold text-[#185D33] mb-2">
              Step {step.number}
            </p>
            <h3 className="font-serif text-xl font-bold text-[#1A1D1A] mb-2">
              {step.title}
            </h3>
            <p className="text-base text-[#4E544F] leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
