import test from "node:test";
import assert from "node:assert/strict";
import {
  buildEmailPayload,
  processContactSubmission,
  validateSubmission,
} from "../app/lib/contactEmail.ts";
import { createRateLimiter } from "../app/lib/rateLimit.ts";

test("rejects missing required fields for employer-quick", () => {
  const res = validateSubmission({
    formType: "employer-quick",
    tradesNeeded: "",
    workerCount: "25",
    contactDetails: "hr@example.com",
  });
  assert.equal(res.ok, false);
});

test("formats [Employer Request] subject and Reply-To for employer-full", () => {
  const validation = validateSubmission({
    formType: "employer-full",
    companyName: "Al Basti & Mukhta\r\nLLC",
    tradesNeeded: "Welders, Electricians",
    workerCount: "40",
    country: "UAE",
    startDate: "2026-06-01",
    contactName: "Samir Ali",
    email: "samir@example.com",
    phone: "+971 50 123 4567",
  });
  assert.equal(validation.ok, true);
  if (!validation.ok) return;

  const email = buildEmailPayload(validation.data);
  assert.equal(email.to, "info@alzahrahr.com");
  assert.match(email.from, /website@alzahrahr\.com/);
  assert.equal(email.replyTo, "samir@example.com");
  assert.equal(email.subject, "[Employer Request] Al Basti & Mukhta LLC - Welders, Electricians");
});

test("formats [Partner Enquiry] subject and Reply-To for partner form", () => {
  const validation = validateSubmission({
    formType: "partner",
    agencyName: "Kathmandu Trade Center",
    country: "Nepal",
    city: "Kathmandu",
    licenceNumber: "NP-9981",
    tradesSupplied: "Electricians, Plumbers",
    yearsOperation: "8",
    contactName: "Ramesh Thapa",
    phone: "+977 9800000000",
    email: "ramesh@partner.np",
  });
  assert.equal(validation.ok, true);
  if (!validation.ok) return;

  const email = buildEmailPayload(validation.data);
  assert.equal(email.to, "info@alzahrahr.com");
  assert.equal(email.replyTo, "ramesh@partner.np");
  assert.equal(email.subject, "[Partner Enquiry] Kathmandu Trade Center - Nepal");
});

test("employer-quick sets replyTo when contactDetails is email, omits when phone", () => {
  const withEmail = validateSubmission({
    formType: "employer-quick",
    tradesNeeded: "Masons",
    workerCount: "15",
    contactDetails: "ops@firm.ae",
  });
  assert.equal(withEmail.ok, true);
  if (withEmail.ok) {
    assert.equal(buildEmailPayload(withEmail.data).replyTo, "ops@firm.ae");
  }

  const withPhone = validateSubmission({
    formType: "employer-quick",
    tradesNeeded: "Masons",
    workerCount: "15",
    contactDetails: "+971 50 555 1212",
  });
  assert.equal(withPhone.ok, true);
  if (withPhone.ok) {
    assert.equal(buildEmailPayload(withPhone.data).replyTo, undefined);
  }
});

test("honeypot drops bot submissions without invoking transport", async () => {
  let called = false;
  const result = await processContactSubmission(
    {
      formType: "employer-quick",
      tradesNeeded: "Masons",
      workerCount: "10",
      contactDetails: "bot@spam.example",
      website: "https://spam.example",
    },
    {
      sendFn: async () => {
        called = true;
        return { ok: true, id: "should-not-send" };
      },
    }
  );
  assert.equal(called, false);
  assert.equal(result.status, 200);
  assert.equal(result.body.ok, true);
  assert.equal(result.body.mode, "filtered");
});

test("returns failure and never shows fake success when transport fails", async () => {
  const result = await processContactSubmission(
    {
      formType: "employer-quick",
      tradesNeeded: "Welders",
      workerCount: "20",
      contactDetails: "client@company.ae",
    },
    {
      mode: "live",
      sendFn: async () => ({ ok: false, error: "SMTP error" }),
    }
  );
  assert.equal(result.status, 502);
  assert.equal(result.body.ok, false);
});

test("rate limiter blocks requests after threshold", () => {
  const limiter = createRateLimiter({ maxRequests: 2, windowMs: 60_000 });
  assert.equal(limiter.check("1.2.3.4", 1000).allowed, true);
  assert.equal(limiter.check("1.2.3.4", 2000).allowed, true);
  assert.equal(limiter.check("1.2.3.4", 3000).allowed, false);
  assert.equal(limiter.check("1.2.3.4", 65_000).allowed, true);
});
