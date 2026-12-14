import test from "node:test";
import assert from "node:assert/strict";
import {
  buildEmailPayload,
  processContactSubmission,
  validateSubmission,
} from "../app/lib/contactEmail.ts";
import { createRateLimiter } from "../app/lib/rateLimit.ts";
import { POST } from "../app/api/contact/route.ts";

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

test("POST /api/contact runs in test mode for employer and partner forms", async () => {
  const prevMode = process.env.EMAIL_MODE;
  process.env.EMAIL_MODE = "test";
  try {
    const req1 = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.1" },
      body: JSON.stringify({
        formType: "employer-full",
        companyName: "Test Construction LLC",
        tradesNeeded: "Welders",
        workerCount: "30",
        country: "UAE",
        startDate: "2026-06-01",
        contactName: "Test User",
        email: "employer@example.com",
        phone: "+971 50 111 2222",
      }),
    });
    const res1 = await POST(req1);
    const json1 = (await res1.json()) as { ok: boolean; mode: string; preview: { subject: string; replyTo: string; to: string } };
    assert.equal(res1.status, 200);
    assert.equal(json1.ok, true);
    assert.equal(json1.mode, "test");
    assert.equal(json1.preview.to, "info@alzahrahr.com");
    assert.equal(json1.preview.replyTo, "employer@example.com");
    assert.equal(json1.preview.subject, "[Employer Request] Test Construction LLC - Welders");

    const req2 = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.2" },
      body: JSON.stringify({
        formType: "partner",
        agencyName: "Mumbai Trade Hub",
        country: "India",
        city: "Navi Mumbai",
        licenceNumber: "IN-1234",
        tradesSupplied: "Electricians",
        yearsOperation: "10",
        contactName: "Partner Contact",
        phone: "+91 9800000000",
        email: "partner@example.in",
      }),
    });
    const res2 = await POST(req2);
    const json2 = (await res2.json()) as { ok: boolean; mode: string; preview: { subject: string; replyTo: string } };
    assert.equal(res2.status, 200);
    assert.equal(json2.ok, true);
    assert.equal(json2.preview.replyTo, "partner@example.in");
    assert.equal(json2.preview.subject, "[Partner Enquiry] Mumbai Trade Hub - India");
  } finally {
    process.env.EMAIL_MODE = prevMode;
  }
});

test("rejects array payloads, invalid phone/contact, and non-numeric workerCount", () => {
  assert.equal(validateSubmission([]).ok, false);
  assert.equal(
    validateSubmission({
      formType: "employer-quick",
      tradesNeeded: "Welders",
      workerCount: "many",
      contactDetails: "hr@example.com",
    }).ok,
    false
  );
  assert.equal(
    validateSubmission({
      formType: "employer-quick",
      tradesNeeded: "Welders",
      workerCount: "10",
      contactDetails: "abc",
    }).ok,
    false
  );
});

test("ignores EMAIL_MODE=test when VERCEL_ENV=production", async () => {
  const prevMode = process.env.EMAIL_MODE;
  const prevEnv = process.env.VERCEL_ENV;
  const prevKey = process.env.RESEND_API_KEY;
  process.env.EMAIL_MODE = "test";
  process.env.VERCEL_ENV = "production";
  delete process.env.RESEND_API_KEY;
  try {
    const res = await processContactSubmission({
      formType: "employer-quick",
      tradesNeeded: "Electricians",
      workerCount: "12",
      contactDetails: "ops@company.ae",
    });
    assert.equal(res.status, 502);
    assert.equal(res.body.ok, false);
  } finally {
    process.env.EMAIL_MODE = prevMode;
    process.env.VERCEL_ENV = prevEnv;
    if (prevKey !== undefined) process.env.RESEND_API_KEY = prevKey;
  }
});

test("POST /api/contact rejects cross-origin (403), non-JSON (415), and oversized body (413)", async () => {
  const crossOrigin = await POST(
    new Request("https://alzahrahr.com/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: "https://evil.example",
        "x-real-ip": "10.0.0.10",
      },
      body: JSON.stringify({ formType: "employer-quick" }),
    })
  );
  assert.equal(crossOrigin.status, 403);

  const badType = await POST(
    new Request("https://alzahrahr.com/api/contact", {
      method: "POST",
      headers: { "Content-Type": "text/plain", "x-real-ip": "10.0.0.11" },
      body: "hello",
    })
  );
  assert.equal(badType.status, 415);

  const oversized = await POST(
    new Request("https://alzahrahr.com/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-real-ip": "10.0.0.12" },
      body: JSON.stringify({ formType: "employer-quick", tradesNeeded: "x".repeat(40_000) }),
    })
  );
  assert.equal(oversized.status, 413);
});

test("partner form accepts omitted or blank optional fields while validating supplied types and lengths", () => {
  const omitted = validateSubmission({
    formType: "partner",
    agencyName: "Nepal Staffing Hub",
    country: "Nepal",
    city: "Kathmandu",
    phone: "+977 9800000000",
    email: "ops@nepalstaffing.np",
  });
  assert.equal(omitted.ok, true);
  if (omitted.ok) {
    const email = buildEmailPayload(omitted.data);
    assert.match(email.text, /Local Licence \/ Registration No\.: Not provided/);
    assert.match(email.text, /Contact Person: Not provided/);
  }

  const blanks = validateSubmission({
    formType: "partner",
    agencyName: "Nepal Staffing Hub",
    country: "Nepal",
    city: "Kathmandu",
    licenceNumber: "   ",
    tradesSupplied: "",
    yearsOperation: "",
    contactName: "",
    phone: "+977 9800000000",
    email: "ops@nepalstaffing.np",
  });
  assert.equal(blanks.ok, true);

  // Required fields still enforced
  assert.equal(
    validateSubmission({
      formType: "partner",
      agencyName: "Nepal Staffing Hub",
      country: "",
      city: "Kathmandu",
      phone: "+977 9800000000",
      email: "ops@nepalstaffing.np",
    }).ok,
    false
  );

  // Invalid optional type or excessive length rejected
  assert.equal(
    validateSubmission({
      formType: "partner",
      agencyName: "Nepal Staffing Hub",
      country: "Nepal",
      city: "Kathmandu",
      yearsOperation: 12,
      phone: "+977 9800000000",
      email: "ops@nepalstaffing.np",
    }).ok,
    false
  );
  assert.equal(
    validateSubmission({
      formType: "partner",
      agencyName: "Nepal Staffing Hub",
      country: "Nepal",
      city: "Kathmandu",
      licenceNumber: "X".repeat(121),
      phone: "+977 9800000000",
      email: "ops@nepalstaffing.np",
    }).ok,
    false
  );
});
