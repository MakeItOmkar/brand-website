import "server-only";

import { createHmac } from "crypto";
import type { NextRequest } from "next/server";

import { ensureDatabaseIndexes, getDatabase } from "./mongodb";

const RATE_LIMIT_COLLECTION = "rateLimits";

async function incrementRateLimit(
  scope: string,
  identity: string,
  maxRequests: number,
  windowMs: number,
) {
  const secret = process.env.RATE_LIMIT_SECRET;
  if (!secret) {
    throw new Error("RATE_LIMIT_SECRET is required.");
  }

  const key = createHmac("sha256", secret)
    .update(`${scope}:${identity}`)
    .digest("hex");
  const now = new Date();
  const windowStart = new Date(now.getTime() - windowMs);
  const resetCondition = {
    $lte: [{ $ifNull: ["$windowStartedAt", new Date(0)] }, windowStart],
  };
  const database = await getDatabase();
  const collection = database.collection<{
    _id: string;
    windowStartedAt?: Date;
    count?: number;
    expiresAt: Date;
  }>(RATE_LIMIT_COLLECTION);

  await ensureDatabaseIndexes("rate-limit-expiry", () =>
    collection.createIndex(
      { expiresAt: 1 },
      { expireAfterSeconds: 0, name: "rate_limit_ttl" },
    ),
  );

  const bucket = await collection.findOneAndUpdate(
    { _id: `${scope}:${key}` },
    [
      {
        $set: {
          windowStartedAt: {
            $cond: [resetCondition, now, "$windowStartedAt"],
          },
          count: {
            $cond: [
              resetCondition,
              1,
              { $add: [{ $ifNull: ["$count", 0] }, 1] },
            ],
          },
          expiresAt: new Date(now.getTime() + windowMs * 2),
        },
      },
    ],
    { upsert: true, returnDocument: "after" },
  );

  return {
    allowed: (bucket?.count ?? maxRequests + 1) <= maxRequests,
    retryAfterSeconds: Math.max(
      1,
      Math.ceil(
        (new Date(bucket?.windowStartedAt ?? now).getTime() +
          windowMs -
          now.getTime()) /
          1000,
      ),
    ),
  };
}

function getRequestIdentity(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  return realIp ?? forwardedFor?.split(",")[0]?.trim() ?? "unknown";
}

export async function checkRequestRateLimit(
  request: NextRequest,
  scope: string,
  maxRequests: number,
  windowMs: number,
) {
  return incrementRateLimit(
    scope,
    getRequestIdentity(request),
    maxRequests,
    windowMs,
  );
}

export async function checkIdentityRateLimit(
  scope: string,
  identity: string,
  maxRequests: number,
  windowMs: number,
) {
  return incrementRateLimit(scope, identity, maxRequests, windowMs);
}
