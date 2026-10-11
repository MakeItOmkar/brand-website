import { NextRequest, NextResponse } from "next/server";

import { budgetOptions, serviceOptions } from "@/content/contact";
import {
  appendInquiryToSheet,
  sendInquiryEmail,
  type ContactInquiry,
} from "@/lib/server/contact-delivery";
import { readJsonBody } from "@/lib/server/request-body";
import { checkRequestRateLimit } from "@/lib/server/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

function validateInquiry(value: unknown):
  | { inquiry: ContactInquiry; honeypotFilled: false }
  | { honeypotFilled: true }
  | { error: string } {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { error: "Enter valid contact information." };
  }

  const body = value as Record<string, unknown>;
  const allowedFields = new Set([
    "name",
    "email",
    "service",
    "budget",
    "details",
    "fax_number",
  ]);

  if (Object.keys(body).some((key) => !allowedFields.has(key))) {
    return { error: "Enter valid contact information." };
  }

  if (
    body.fax_number !== undefined &&
    typeof body.fax_number !== "string"
  ) {
    return { error: "Enter valid contact information." };
  }

  if (
    typeof body.fax_number === "string" &&
    body.fax_number.trim().length > 0
  ) {
    return { honeypotFilled: true };
  }

  const fields = ["name", "email", "service", "budget", "details"] as const;
  if (fields.some((field) => typeof body[field] !== "string")) {
    return { error: "Complete all required fields." };
  }

  const name = (body.name as string).trim();
  const email = (body.email as string).trim();
  const service = body.service as string;
  const budget = body.budget as string;
  const details = (body.details as string).trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const controlCharacters = /[\u0000-\u001f\u007f]/;

  if (
    name.length < 2 ||
    name.length > 100 ||
    controlCharacters.test(name) ||
    email.length > 254 ||
    !emailPattern.test(email) ||
    !serviceOptions.some((option) => option.value === service) ||
    !budgetOptions.some((option) => option.value === budget) ||
    details.length < 10 ||
    details.length > 5_000
  ) {
    return { error: "Check the form fields and try again." };
  }

  if (details.length < 10) {
    return {
      error: "Please add a little more detail about your project (at least 10 characters).",
    };
  }

  if (details.length > 5_000) {
    return { error: "Project details must be 5,000 characters or fewer." };
  }

  return {
    inquiry: { name, email, service, budget, details },
    honeypotFilled: false,
  };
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

export async function POST(request: NextRequest) {
  if (!hasValidOrigin(request)) {
    return NextResponse.json({ error: "Request rejected." }, { status: 403 });
  }

  if (
    request.headers.get("sec-fetch-site") === "cross-site" ||
    !request.headers.get("content-type")?.includes("application/json")
  ) {
    return NextResponse.json({ error: "Request rejected." }, { status: 415 });
  }

  try {
    const parsedBody = await readJsonBody(request, 12_000);
    if (!parsedBody.ok) {
      return NextResponse.json(
        {
          error:
            parsedBody.status === 413
              ? "Request is too large."
              : "Enter valid contact information.",
        },
        { status: parsedBody.status },
      );
    }

    const validation = validateInquiry(parsedBody.value);
    if ("error" in validation) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }
    if (validation.honeypotFilled) {
      return NextResponse.json({ status: "accepted", delivery: "complete" });
    }

    try {
      const limit = await checkRequestRateLimit(
        request,
        "contact",
        5,
        60 * 60 * 1000,
      );
      if (!limit.allowed) {
        return NextResponse.json(
          { error: "Too many requests. Please try again later." },
          {
            status: 429,
            headers: { "Retry-After": String(limit.retryAfterSeconds) },
          },
        );
      }
    } catch {
      console.error("[contact] Rate limiting unavailable; continuing delivery.");
    }

    const [sheetResult, emailResult] = await Promise.allSettled([
      appendInquiryToSheet(validation.inquiry),
      sendInquiryEmail(validation.inquiry),
    ]);
    const sheetDelivered = sheetResult.status === "fulfilled";
    const emailDelivered = emailResult.status === "fulfilled";

    if (sheetResult.status === "rejected") {
      console.error("[contact] Google Sheets delivery failed.");
    }
    if (emailResult.status === "rejected") {
      console.error("[contact] SMTP delivery failed.");
    }

    if (!sheetDelivered && !emailDelivered) {
      return NextResponse.json(
        {
          error:
            "We could not deliver your inquiry right now. Your entries are still here; please try again shortly.",
        },
        { status: 503 },
      );
    }

    return NextResponse.json(
      {
        status: "accepted",
        delivery: sheetDelivered
          ? emailDelivered
            ? "complete"
            : "sheet_only"
          : "email_fallback",
      },
      { status: 202 },
    );
  } catch {
    console.error("[contact] Request could not be processed.");
    return NextResponse.json(
      {
        error:
          "We could not deliver your inquiry right now. Your entries are still here; please try again shortly.",
      },
      { status: 503 },
    );
  }
}
