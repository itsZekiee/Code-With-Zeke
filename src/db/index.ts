import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

type DrizzleDb = ReturnType<typeof drizzle<typeof schema>>;

const globalForDb = globalThis as unknown as {
  pgClient?: ReturnType<typeof postgres>;
  drizzleDb?: DrizzleDb;
};

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim());
}

export function getDb(): DrizzleDb | null {
  if (!isDatabaseConfigured()) {
    return null;
  }

  if (!globalForDb.pgClient) {
    globalForDb.pgClient = postgres(process.env.DATABASE_URL!, {
      max: 10,
      idle_timeout: 20,
      connect_timeout: 5,
      prepare: false,
    });
  }

  if (!globalForDb.drizzleDb) {
    globalForDb.drizzleDb = drizzle(globalForDb.pgClient, { schema });
  }

  return globalForDb.drizzleDb;
}
