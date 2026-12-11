import { processContactSubmission } from "../../lib/contactEmail.ts";
import { defaultContactRateLimiter } from "../../lib/rateLimit.ts";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = defaultContactRateLimiter.check(ip);

  if (!limit.allowed) {
    return Response.json(
      {
        ok: false,
        error:
          "Too many requests sent from this connection. Please wait a few minutes or message us on WhatsApp (+971 55 999 6543).",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const result = await processContactSubmission(body);
  return Response.json(result.body, { status: result.status });
}
