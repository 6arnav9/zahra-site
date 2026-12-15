"use client";

import React, { useEffect, useState } from "react";
import { WhatsAppIcon } from "./SocialIcons";

export default function FloatingWhatsApp() {
  const [pastHeroScroll, setPastHeroScroll] = useState(false);
  const [blockedSectionVisible, setBlockedSectionVisible] = useState(false);
  const [formFocused, setFormFocused] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      const threshold = Math.max(420, window.innerHeight * 0.85);
      setPastHeroScroll(window.scrollY > threshold);
    };
    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);

    const visibleIds = new Set<string>();
    const targets = ["home-hero", "closing-cta", "site-footer"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleIds.add(entry.target.id);
          } else {
            visibleIds.delete(entry.target.id);
          }
        }
        setBlockedSectionVisible(visibleIds.size > 0);
      },
      { threshold: 0.02 }
    );

    targets.forEach((el) => observer.observe(el));

    const onFocusIn = (e: FocusEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        setFormFocused(true);
      }
    };
    const onFocusOut = () => {
      const activeTag = document.activeElement?.tagName;
      if (activeTag !== "INPUT" && activeTag !== "TEXTAREA" && activeTag !== "SELECT") {
        setFormFocused(false);
      }
    };

    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);

    return () => {
      window.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
      observer.disconnect();
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  const isVisible = pastHeroScroll && !blockedSectionVisible && !formFocused;

  return (
    <a
      href="https://wa.me/971559996543"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Al Zahra HR on WhatsApp (+971 55 999 6543)"
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={!isVisible}
      className={`md:hidden fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] end-4 z-30 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#185D33] text-white border border-white/25 hover:bg-[#114425] transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#185D33] focus-visible:ring-offset-2 ${
        isVisible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <WhatsAppIcon className="w-5 h-5" />
    </a>
  );
}
