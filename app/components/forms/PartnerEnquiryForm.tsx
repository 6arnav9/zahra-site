"use client";

import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import { FormAlert } from "./FormAlert";
import { WhatsAppButton } from "../ui";

const inputClass =
  "w-full min-h-[44px] px-3.5 py-2.5 rounded-[4px] bg-white border border-[#E2DDD3] text-base text-[#1A1D1A] placeholder:text-[#595F5A] focus:outline-none focus:border-[#185D33] focus:ring-2 focus:ring-[#185D33]/25";

export function PartnerEnquiryForm() {
  const [agencyName, setAgencyName] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [licenceNumber, setLicenceNumber] = useState("");
  const [tradesSupplied, setTradesSupplied] = useState("");
  const [yearsOperation, setYearsOperation] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);

    if (
      !agencyName.trim() ||
      !country.trim() ||
      !city.trim() ||
      !phone.trim() ||
      !email.trim()
    ) {
      setError("Please complete all required partner agency fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "partner",
          agencyName,
          country,
          city,
          licenceNumber,
          tradesSupplied,
          yearsOperation,
          contactName,
          phone,
          email,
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
            "Unable to send your enquiry right now. Please message us on WhatsApp."
        );
        return;
      }

      setReferenceId(data.referenceId || "Submitted");
    } catch {
      setError("Network error while sending your enquiry. Please message us on WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  if (referenceId) {
    return (
      <FormAlert
        status="success"
        message="Thank you. Your partner enquiry has been sent to info@alzahrahr.com."
        referenceId={referenceId}
        onReset={() => {
          setAgencyName("");
          setCountry("");
          setCity("");
          setLicenceNumber("");
          setTradesSupplied("");
          setYearsOperation("");
          setContactName("");
          setPhone("");
          setEmail("");
          setReferenceId(null);
        }}
      />
    );
  }

  return (
    <div className="bg-white border border-[#E2DDD3] rounded-[8px] p-6 sm:p-8">
      <h2 className="font-serif text-2xl font-bold text-[#1A1D1A] mb-2">
        Partner Agency Enquiry
      </h2>
      <p className="text-base text-[#4E544F] mb-6">
        Please provide your agency or trade center details below. Do not submit candidate CVs or candidate personal data through this form.
      </p>

      {error && (
        <div className="mb-5">
          <FormAlert status="error" message={error} />
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="partner-website">Website</label>
          <input
            id="partner-website"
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
            <label htmlFor="partner-agency" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
              Agency or Trade Center Name *
            </label>
            <input
              id="partner-agency"
              type="text"
              required
              value={agencyName}
              onChange={(e) => setAgencyName(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="partner-licence" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
              Local Licence / Registration Number <span className="font-normal text-[#4E544F]">(optional)</span>
            </label>
            <input
              id="partner-licence"
              type="text"
              maxLength={120}
              value={licenceNumber}
              onChange={(e) => setLicenceNumber(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="partner-country" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
              Country *
            </label>
            <input
              id="partner-country"
              type="text"
              required
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="partner-city" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
              City *
            </label>
            <input
              id="partner-city"
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="partner-trades" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
              Trades or Candidate Pools Supplied <span className="font-normal text-[#4E544F]">(optional)</span>
            </label>
            <input
              id="partner-trades"
              type="text"
              maxLength={300}
              placeholder="e.g. Construction trades, MEP, Security"
              value={tradesSupplied}
              onChange={(e) => setTradesSupplied(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="partner-years" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
              Years of Operation <span className="font-normal text-[#4E544F]">(optional)</span>
            </label>
            <input
              id="partner-years"
              type="text"
              maxLength={40}
              value={yearsOperation}
              onChange={(e) => setYearsOperation(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="partner-contact" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
              Contact Person <span className="font-normal text-[#4E544F]">(optional)</span>
            </label>
            <input
              id="partner-contact"
              type="text"
              maxLength={120}
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="partner-phone" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
              Phone or WhatsApp *
            </label>
            <input
              id="partner-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="partner-email" className="block text-sm font-semibold text-[#1A1D1A] mb-1">
            Email *
          </label>
          <input
            id="partner-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
            <span>{loading ? "Sending..." : "Submit Partner Enquiry"}</span>
          </button>
          <WhatsAppButton />
        </div>
      </form>
    </div>
  );
}
