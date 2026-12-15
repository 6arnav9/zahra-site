"use client";

import React, { useEffect, useRef, useState } from "react";

interface CountUpStatProps {
  target: number;
  suffix?: string;
  className?: string;
}

export function CountUpStat({ target, suffix = "", className = "" }: CountUpStatProps) {
  const finalLabel = `${target.toLocaleString("en-US")}${suffix}`;
  const [display, setDisplay] = useState(finalLabel);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated.current) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        observer.disconnect();

        const duration = 700;
        let startTime: number | null = null;

        const step = (ts: number) => {
          if (startTime === null) startTime = ts;
          const elapsed = ts - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * target);
          setDisplay(`${current.toLocaleString("en-US")}${suffix}`);

          if (progress < 1) {
            window.requestAnimationFrame(step);
          } else {
            setDisplay(finalLabel);
          }
        };

        window.requestAnimationFrame(step);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix, finalLabel]);

  // Reserve exact width of finalLabel with an invisible sr/aria-hidden clone so layout never shifts
  return (
    <span ref={ref} className={`relative inline-block tabular-nums ${className}`}>
      <span aria-hidden="true" className="invisible select-none">
        {finalLabel}
      </span>
      <span className="absolute inset-0 start-0">{display}</span>
    </span>
  );
}
