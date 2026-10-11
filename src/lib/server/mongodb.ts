import "server-only";

import { MongoClient, type Db } from "mongodb";

const globalForMongo = globalThis as typeof globalThis & {
  mongoClientPromise?: Promise<MongoClient>;
  mongoIndexPromises?: Map<string, Promise<void>>;
};

function getMongoClientPromise() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is required.");
  }

  if (!globalForMongo.mongoClientPromise) {
    const client = new MongoClient(process.env.MONGODB_URI, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5_000,
    });
    globalForMongo.mongoClientPromise = client.connect().catch((error: unknown) => {
      globalForMongo.mongoClientPromise = undefined;
      throw error;
    });
  }

  return globalForMongo.mongoClientPromise;
}

export async function getDatabase(): Promise<Db> {
  const client = await getMongoClientPromise();
  return client.db(process.env.MONGODB_DB || "makeit4u");
}

export function ensureDatabaseIndexes(
  key: string,
  initialize: () => Promise<unknown>,
) {
  const indexPromises =
    globalForMongo.mongoIndexPromises ??
    (globalForMongo.mongoIndexPromises = new Map());
  const existing = indexPromises.get(key);
  if (existing) return existing;

  const pending = initialize()
    .then(() => undefined)
    .catch((error: unknown) => {
      indexPromises.delete(key);
      throw error;
    });
  indexPromises.set(key, pending);
  return pending;
}

export function getAnalyticsRetentionDays() {
  const configured = Number(process.env.ANALYTICS_RETENTION_DAYS ?? "395");

  if (!Number.isInteger(configured) || configured < 30 || configured > 730) {
    throw new Error("ANALYTICS_RETENTION_DAYS must be between 30 and 730.");
  }

  return configured;
}
