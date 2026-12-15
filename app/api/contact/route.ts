import { processContactSubmission } from "../../lib/contactEmail.ts";
import { defaultContactRateLimiter } from "../../lib/rateLimit.ts";

const MAX_BODY_BYTES = 32 * 1024;

function getClientIp(request: Request): string {
  // Prefer single-hop edge proxy headers over raw x-forwarded-for when available.
  // Note: defaultContactRateLimiter uses in-memory storage per serverless instance.
  const vercelForwarded = request.headers.get("x-vercel-forwarded-for");
  if (vercelForwarded) {
    const first = vercelForwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return "unknown";
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    const parsedOrigin = new URL(origin);
    const host =
      request.headers.get("x-forwarded-host") ||
      request.headers.get("host") ||
      new URL(request.url).host;

    if (parsedOrigin.host === host) return true;

    const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    if (configuredUrl) {
      return parsedOrigin.host === new URL(configuredUrl).host;
    }
    return false;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return Response.json(
      { ok: false, error: "Cross-origin requests are not permitted." },
      { status: 403 }
    );
  }

  const contentType = request.headers.get("content-type") || "";
  if (contentType && !contentType.toLowerCase().includes("application/json")) {
    return Response.json(
      { ok: false, error: "Unsupported Content-Type. Expected application/json." },
      { status: 415 }
    );
  }

  const declaredLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return Response.json(
      { ok: false, error: "Request body is too large." },
      { status: 413 }
    );
  }

  const ip = getClientIp(request);
  const limit = defaultContactRateLimiter.check(ip);

  if (!limit.allowed) {
    return Response.json(
      {
        ok: false,
        error:
          "Too many requests sent from this connection. Please wait a few minutes or message us on WhatsApp (+971 55 999 6543).",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(
            Math.max(1, Math.ceil((limit.resetAt - Date.now()) / 1000))
          ),
        },
      }
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return Response.json(
      { ok: false, error: "Unable to read request body." },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return Response.json(
      { ok: false, error: "Request body is too large." },
      { status: 413 }
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(rawText);
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const result = await processContactSubmission(body);
  return Response.json(result.body, { status: result.status });
}
