import React from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { WhatsAppButton } from "../ui";

interface FormAlertProps {
  status: "success" | "error";
  message: string;
  referenceId?: string;
  onReset?: () => void;
}

export function FormAlert({
  status,
  message,
  referenceId,
  onReset,
}: FormAlertProps) {
  if (status === "success") {
    return (
      <div
        role="status"
        className="bg-white border border-[#185D33] rounded-[8px] p-6 space-y-4"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#185D33] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h3 className="font-serif text-xl font-bold text-[#1A1D1A]">
              Request Sent
            </h3>
            <p className="text-base text-[#1A1D1A]">{message}</p>
            {referenceId && (
              <p className="text-sm text-[#4E544F] tabular-nums">
                Reference: <strong className="text-[#1A1D1A]">{referenceId}</strong>
              </p>
            )}
          </div>
        </div>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-[4px] border border-[#185D33] text-sm font-semibold text-[#185D33] hover:bg-[#F7F5F0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#185D33] focus-visible:ring-offset-2"
          >
            Send Another Request
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      role="alert"
      className="bg-white border border-[#991B1B] rounded-[8px] p-5 space-y-3"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-[#991B1B] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-base text-[#1A1D1A]">{message}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <WhatsAppButton label="Message Us on WhatsApp (+971 55 999 6543)" />
        <a
          href="mailto:info@alzahrahr.com"
          className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-[4px] border border-[#185D33] text-sm font-semibold text-[#185D33] hover:bg-[#F7F5F0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#185D33] focus-visible:ring-offset-2"
        >
          Email info@alzahrahr.com
        </a>
      </div>
    </div>
  );
}
