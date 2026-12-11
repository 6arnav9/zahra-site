import React from "react";
import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  label?: string;
  variant?: "solid" | "outline";
  className?: string;
}

export function WhatsAppButton({
  label = "WhatsApp (+971 55 999 6543)",
  variant = "outline",
  className = "",
}: WhatsAppButtonProps) {
  const variantClasses =
    variant === "solid"
      ? "bg-[#185D33] text-white hover:bg-[#114425]"
      : "bg-white text-[#185D33] border border-[#185D33] hover:bg-[#F7F5F0] hover:border-[#114425] hover:text-[#114425]";

  return (
    <a
      href="https://wa.me/971559996543"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Al Zahra HR on WhatsApp at +971 55 999 6543"
      className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[4px] font-sans font-semibold text-base transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#185D33] focus-visible:ring-offset-2 ${variantClasses} ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
