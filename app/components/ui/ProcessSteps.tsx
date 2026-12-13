"use client";

import React, { useEffect, useRef, useState } from "react";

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
  const ref = useRef<HTMLDivElement>(null);
  const [activeCount, setActiveCount] = useState<number>(RECRUITMENT_STEPS.length);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated.current) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.9) return;

    setActiveCount(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        observer.disconnect();

        RECRUITMENT_STEPS.forEach((_, idx) => {
          window.setTimeout(() => {
            setActiveCount(idx + 1);
          }, idx * 95);
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const lineFraction =
    activeCount <= 1
      ? 0
      : (activeCount - 1) / (RECRUITMENT_STEPS.length - 1);

  return (
    <div id={withAnchor ? "process" : undefined} ref={ref} className="scroll-mt-24">
      {/* Desktop horizontal stepper */}
      <div className="hidden lg:block relative">
        {/* Track & animated progress line across circle centers */}
        <div
          aria-hidden="true"
          className="absolute top-5 start-[8.33%] end-[8.33%] h-0.5 bg-[#E2DDD3]"
        >
          <div
            className="h-full bg-[#185D33] origin-left transition-transform duration-500 ease-out"
            style={{ transform: `scaleX(${lineFraction})` }}
          />
        </div>

        <ol className="grid grid-cols-6 gap-5 relative">
          {RECRUITMENT_STEPS.map((step, idx) => {
            const isLit = idx < activeCount;
            return (
              <li key={step.number} className="flex flex-col items-start text-start">
                <div
                  className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-sans text-sm font-bold border-2 transition-colors duration-200 mb-4 mx-auto ${
                    isLit
                      ? "bg-[#185D33] border-[#185D33] text-white"
                      : "bg-white border-[#E2DDD3] text-[#4E544F]"
                  }`}
                >
                  {step.number}
                </div>
                <div className="bg-white border border-[#E2DDD3] rounded-[8px] p-4 w-full flex-1">
                  <h3 className="font-serif text-lg font-bold text-[#1A1D1A] mb-1.5 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-base text-[#4E544F] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Mobile & tablet vertical connected stepper */}
      <div className="lg:hidden relative ps-12">
        <div
          aria-hidden="true"
          className="absolute top-5 bottom-5 start-5 w-0.5 bg-[#E2DDD3]"
        >
          <div
            className="w-full h-full bg-[#185D33] origin-top transition-transform duration-500 ease-out"
            style={{ transform: `scaleY(${lineFraction})` }}
          />
        </div>

        <ol className="space-y-4">
          {RECRUITMENT_STEPS.map((step, idx) => {
            const isLit = idx < activeCount;
            return (
              <li key={step.number} className="relative">
                <span
                  className={`absolute -start-12 top-3 z-10 w-10 h-10 rounded-full flex items-center justify-center font-sans text-sm font-bold border-2 transition-colors duration-200 ${
                    isLit
                      ? "bg-[#185D33] border-[#185D33] text-white"
                      : "bg-white border-[#E2DDD3] text-[#4E544F]"
                  }`}
                >
                  {step.number}
                </span>
                <div className="bg-white border border-[#E2DDD3] rounded-[8px] p-4">
                  <h3 className="font-serif text-lg font-bold text-[#1A1D1A] mb-1">
                    {step.title}
                  </h3>
                  <p className="text-base text-[#4E544F] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
