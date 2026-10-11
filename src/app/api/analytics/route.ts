import { NextRequest, NextResponse } from "next/server";

import { checkIdentityRateLimit, checkRequestRateLimit } from "@/lib/server/rate-limit";
import {
  ensureDatabaseIndexes,
  getAnalyticsRetentionDays,
  getDatabase,
} from "@/lib/server/mongodb";
import { readJsonBody } from "@/lib/server/request-body";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 15;

const eventTypes = ["page_view", "cta_click"] as const;
const browsers = ["chrome", "safari", "firefox", "edge", "opera", "other"];
const operatingSystems = [
  "windows",
  "macos",
  "linux",
  "android",
  "ios",
  "chromeos",
  "other",
];
const devices = ["desktop", "mobile", "tablet"];
const ctaIds = new Set([
  "header-quote",
  "home-explore-work",
  "home-process",
  "service-contact",
]);
const utmKeys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function validString(
  value: unknown,
  maxLength: number,
): value is string {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    value.length <= maxLength &&
    !/[\u0000-\u001f\u007f]/.test(value)
  );
}

function validateEvent(value: unknown) {
  if (
    !isRecord(value) ||
    Object.keys(value).some(
      (key) =>
        ![
          "consent",
          "eventType",
          "sessionId",
          "pagePath",
          "referrer",
          "utm",
          "browser",
          "operatingSystem",
          "device",
          "ctaId",
        ].includes(key),
    ) ||
    value.consent !== true ||
    !eventTypes.includes(value.eventType as (typeof eventTypes)[number]) ||
    !validString(value.sessionId, 36) ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      value.sessionId,
    ) ||
    !validString(value.pagePath, 300) ||
    !value.pagePath.startsWith("/") ||
    value.pagePath.startsWith("//") ||
    /[?#]/.test(value.pagePath) ||
    !browsers.includes(value.browser as string) ||
    !operatingSystems.includes(value.operatingSystem as string) ||
    !devices.includes(value.device as string)
  ) {
    return null;
  }

  if (
    value.referrer !== null &&
    !validString(value.referrer, 500)
  ) {
    return null;
  }

  if (
    value.eventType === "cta_click" &&
    (typeof value.ctaId !== "string" || !ctaIds.has(value.ctaId))
  ) {
    return null;
  }

  if (value.eventType === "page_view" && value.ctaId !== undefined) {
    return null;
  }

  const rawUtm = value.utm ?? {};
  if (
    !isRecord(rawUtm) ||
    Object.keys(rawUtm).some(
      (key) => !utmKeys.includes(key as (typeof utmKeys)[number]),
    )
  ) {
    return null;
  }

  const utm: Partial<Record<(typeof utmKeys)[number], string>> = {};
  for (const key of utmKeys) {
    const field = rawUtm[key];
    if (field !== undefined) {
      if (!validString(field, 100) || !/^[\p{L}\p{N} _.-]+$/u.test(field)) {
        return null;
      }
      utm[key] = field;
    }
  }

  return {
    eventType: value.eventType as (typeof eventTypes)[number],
    sessionId: value.sessionId,
    pagePath: value.pagePath,
    referrer: value.referrer as string | null,
    utm,
    browser: value.browser as string,
    operatingSystem: value.operatingSystem as string,
    device: value.device as string,
    ...(value.eventType === "cta_click" ? { ctaId: value.ctaId as string } : {}),
  };
}

function getReferrerOrigin(referrer: string | null) {
  if (!referrer) return null;
  try {
    const url = new URL(referrer);
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.origin
      : null;
  } catch {
    return null;
  }
}

function hasValidOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.nextUrl.host;
  } catch {
    return false;
  }
}

function getSafeErrorDetails(error: unknown) {
  if (!(error instanceof Error)) {
    return { errorType: typeof error };
  }

  const errorWithCode = error as Error & {
    code?: unknown;
    codeName?: unknown;
    cause?: unknown;
  };
  let message = error.message;
  const mongoUri = process.env.MONGODB_URI;
  if (mongoUri) {
    message = message.replaceAll(mongoUri, "[MongoDB URI redacted]");
  }
  message = message.replace(
    /mongodb(?:\+srv)?:\/\/[^\s@]+@/gi,
    "mongodb://[credentials redacted]@",
  );

  const details: Record<string, string> = {
    errorName: error.name,
    message: message.slice(0, 500),
  };
  if (
    typeof errorWithCode.code === "string" ||
    typeof errorWithCode.code === "number"
  ) {
    details.code = String(errorWithCode.code);
  }
  if (typeof errorWithCode.codeName === "string") {
    details.codeName = errorWithCode.codeName;
  }
  if (errorWithCode.cause instanceof Error) {
    details.causeName = errorWithCode.cause.name;
    const causeCode = (
      errorWithCode.cause as Error & { code?: unknown }
    ).code;
    if (typeof causeCode === "string" || typeof causeCode === "number") {
      details.causeCode = String(causeCode);
    }
  }
  return details;
}

export async function POST(request: NextRequest) {
  if (
    !hasValidOrigin(request) ||
    request.headers.get("sec-fetch-site") === "cross-site" ||
    !request.headers.get("content-type")?.includes("application/json")
  ) {
    return NextResponse.json({ error: "Request rejected." }, { status: 403 });
  }

  let stage = "reading request";
  try {
    const parsedBody = await readJsonBody(request, 4_000);
    if (!parsedBody.ok) {
      return NextResponse.json(
        {
          error:
            parsedBody.status === 413
              ? "Request is too large."
              : "Invalid analytics event.",
        },
        { status: parsedBody.status },
      );
    }

    const event = validateEvent(parsedBody.value);
    if (!event) {
      return NextResponse.json({ error: "Invalid analytics event." }, { status: 400 });
    }

    stage = "checking analytics rate limits";
    const [ipLimit, sessionLimit] = await Promise.all([
      checkRequestRateLimit(request, "analytics-ip", 300, 15 * 60 * 1000),
      checkIdentityRateLimit(
        "analytics-session",
        event.sessionId,
        120,
        15 * 60 * 1000,
      ),
    ]);
    if (!ipLimit.allowed || !sessionLimit.allowed) {
      const retryAfterSeconds = Math.max(
        ipLimit.allowed ? 0 : ipLimit.retryAfterSeconds,
        sessionLimit.allowed ? 0 : sessionLimit.retryAfterSeconds,
      );
      return NextResponse.json(
        { error: "Analytics rate limit exceeded." },
        {
          status: 429,
          headers: { "Retry-After": String(retryAfterSeconds) },
        },
      );
    }

    stage = "connecting to MongoDB";
    const database = await getDatabase();
    stage = "validating analytics retention";
    const retentionDays = getAnalyticsRetentionDays();
    const events = database.collection("visitorEvents");
    stage = "creating visitor event indexes";
    await ensureDatabaseIndexes("visitor-events", () =>
      Promise.all([
        events.createIndex(
          { expiresAt: 1 },
          { expireAfterSeconds: 0, name: "visitor_events_ttl" },
        ),
        events.createIndex(
          { createdAt: -1 },
          { name: "visitor_events_created_at" },
        ),
        events.createIndex(
          { sessionId: 1, createdAt: -1 },
          { name: "visitor_events_session_created_at" },
        ),
      ]),
    );

    stage = "inserting visitor event";
    await events.insertOne({
      ...event,
      referrer: getReferrerOrigin(event.referrer),
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + retentionDays * 24 * 60 * 60 * 1000),
    });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error(`[analytics] Failed while ${stage}.`, getSafeErrorDetails(error));
    return NextResponse.json(
      { error: "Analytics event could not be stored." },
      { status: 503 },
    );
  }
}
