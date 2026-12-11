"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/971559996543"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Al Zahra HR on WhatsApp (+971 55 999 6543)"
      className="md:hidden fixed bottom-3 end-3 z-30 inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-full bg-[#185D33] text-white font-sans text-sm font-semibold border border-white/20 hover:bg-[#114425] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#185D33] focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
