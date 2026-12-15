"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { FormAlert } from "./FormAlert";
import { WhatsAppButton } from "../ui";

const inputClass =
  "w-full min-h-[44px] px-3.5 py-2.5 rounded-[4px] bg-white border border-[#E2DDD3] text-base text-[#1A1D1A] placeholder:text-[#595F5A] focus:outline-none focus:border-[#185D33] focus:ring-2 focus:ring-[#185D33]/25";

export function ManpowerQuickForm({ className = "" }: { className?: string }) {
  const [tradesNeeded, setTradesNeeded] = useState("");
  const [workerCount, setWorkerCount] = useState("");
  const [contactDetails, setContactDetails] = useState("");
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);

    if (!tradesNeeded.trim() || !workerCount.trim() || !contactDetails.trim()) {
      setError("Please fill in trades needed, number of workers, and your contact details.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "employer-quick",
          tradesNeeded,
          workerCount,
          contactDetails,
          website,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setError(
          data.error ||
            "Unable to send your request right now. Please message us on WhatsApp."
        );
        return;
      }

      setReferenceId(data.referenceId || "Submitted");
    } catch {
      setError("Network error while sending your request. Please message us on WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  if (referenceId) {
    return (
      <div className={`bg-white border border-[#E2DDD3] rounded-[8px] p-6 sm:p-7 text-[#1A1D1A] ${className}`}>
        <FormAlert
          status="success"
          message="Thank you. Your manpower request has been sent to info@alzahrahr.com."
          referenceId={referenceId}
          onReset={() => {
            setTradesNeeded("");
            setWorkerCount("");
            setContactDetails("");
            setReferenceId(null);
          }}
        />
      </div>
    );
  }

  return (
    <div className={`bg-white border border-[#E2DDD3] rounded-[8px] p-6 sm:p-7 text-[#1A1D1A] ${className}`}>
      <h2 className="font-serif text-xl font-bold text-[#1A1D1A] mb-1">
        Quick Manpower Request
      </h2>
      <p className="text-base text-[#4E544F] mb-4">
        Send your core details or message us directly on WhatsApp.
      </p>

      {error && (
        <div className="mb-4">
          <FormAlert status="error" message={error} />
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
        {/* Honeypot field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="quick-website">Website</label>
          <input
            id="quick-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="quick-trades" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
            Trades Needed *
          </label>
          <input
            id="quick-trades"
            name="tradesNeeded"
            type="text"
            required
            placeholder="e.g. Electricians, Welders, Security Guards"
            value={tradesNeeded}
            onChange={(e) => setTradesNeeded(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="quick-workers" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
            Number of Workers *
          </label>
          <input
            id="quick-workers"
            name="workerCount"
            type="text"
            required
            placeholder="e.g. 50"
            value={workerCount}
            onChange={(e) => setWorkerCount(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="quick-contact" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
            Contact Details (Email or Phone) *
          </label>
          <input
            id="quick-contact"
            name="contactDetails"
            type="text"
            required
            placeholder="name@company.com or +971 50 ..."
            value={contactDetails}
            onChange={(e) => setContactDetails(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="pt-1 flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[4px] bg-[#185D33] text-white font-semibold text-base hover:bg-[#114425] active:scale-[0.99] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#185D33] focus-visible:ring-offset-2 disabled:opacity-60"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
            <span>{loading ? "Sending..." : "Send Request"}</span>
          </button>
          <WhatsAppButton label="WhatsApp" className="sm:w-auto" />
        </div>

        <p className="text-base text-[#4E544F] pt-1">
          Need to include country and start date?{" "}
          <Link href="/contact" className="font-semibold text-[#185D33] underline underline-offset-4 hover:text-[#114425]">
            Use the full employer form
          </Link>
        </p>
      </form>
    </div>
  );
}
