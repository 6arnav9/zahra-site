"use client";

import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import { FormAlert } from "./FormAlert";
import { WhatsAppButton } from "../ui";

const inputClass =
  "w-full min-h-[44px] px-3.5 py-2.5 rounded-[4px] bg-white border border-[#E2DDD3] text-base text-[#1A1D1A] placeholder:text-[#595F5A] focus:outline-none focus:border-[#185D33] focus:ring-2 focus:ring-[#185D33]/25";

export function EmployerRequestForm() {
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [tradesNeeded, setTradesNeeded] = useState("");
  const [workerCount, setWorkerCount] = useState("");
  const [startDate, setStartDate] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);

    if (
      !companyName.trim() ||
      !contactName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !country.trim() ||
      !tradesNeeded.trim() ||
      !workerCount.trim() ||
      !startDate.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "employer-full",
          companyName,
          contactName,
          email,
          phone,
          country,
          tradesNeeded,
          workerCount,
          startDate,
          notes,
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
      <FormAlert
        status="success"
        message="Thank you. Your manpower request has been sent to info@alzahrahr.com."
        referenceId={referenceId}
        onReset={() => {
          setCompanyName("");
          setContactName("");
          setEmail("");
          setPhone("");
          setCountry("");
          setTradesNeeded("");
          setWorkerCount("");
          setStartDate("");
          setNotes("");
          setReferenceId(null);
        }}
      />
    );
  }

  return (
    <div className="bg-white border border-[#E2DDD3] rounded-[8px] p-6 sm:p-8">
      <h2 className="font-serif text-2xl font-bold text-[#1A1D1A] mb-2">
        Employer Manpower Request
      </h2>
      <p className="text-base text-[#4E544F] mb-6">
        Share your project workforce requirements below or message us on WhatsApp.
      </p>

      {error && (
        <div className="mb-5">
          <FormAlert status="error" message={error} />
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="emp-website">Website</label>
          <input
            id="emp-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="emp-company" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
              Company Name *
            </label>
            <input
              id="emp-company"
              type="text"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="emp-contact-name" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
              Your Name *
            </label>
            <input
              id="emp-contact-name"
              type="text"
              required
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="emp-email" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
              Work Email *
            </label>
            <input
              id="emp-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="emp-phone" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
              Phone or WhatsApp *
            </label>
            <input
              id="emp-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="emp-trades" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
              Trades Needed *
            </label>
            <input
              id="emp-trades"
              type="text"
              required
              placeholder="e.g. Steel Fixers, HVAC Technicians"
              value={tradesNeeded}
              onChange={(e) => setTradesNeeded(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="emp-workers" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
              Number of Workers *
            </label>
            <input
              id="emp-workers"
              type="text"
              required
              placeholder="e.g. 120"
              value={workerCount}
              onChange={(e) => setWorkerCount(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="emp-country" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
              Destination Country *
            </label>
            <input
              id="emp-country"
              type="text"
              required
              placeholder="e.g. UAE, Saudi Arabia, Romania"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="emp-start" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
              Target Start Date *
            </label>
            <input
              id="emp-start"
              type="text"
              required
              placeholder="e.g. July 2026"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="emp-notes" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
            Additional Notes (Optional)
          </label>
          <textarea
            id="emp-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-[4px] bg-[#185D33] text-white font-semibold text-base hover:bg-[#114425] active:scale-[0.99] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#185D33] focus-visible:ring-offset-2 disabled:opacity-60"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
            <span>{loading ? "Sending..." : "Send Manpower Request"}</span>
          </button>
          <WhatsAppButton />
        </div>
      </form>
    </div>
  );
}
