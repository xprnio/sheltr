import { createClient, type Client } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";

import { lazyBuilder } from "@src/utils/lazy-builder";
import { env } from "@src/env";

import * as schema from "./schema";

/**
 * Cache the database connection in development.
 * This avoids creating a new connection on every HMR update.
 */
const globalForDb = globalThis as unknown as {
  client: Client | undefined;
};

function initClient() {
  if (env.NODE_ENV !== 'production') {
    globalForDb.client ??= createClient({ url: env.DATABASE_URL });
    return globalForDb.client;
  }

  return createClient({ url: env.DATABASE_URL });
}

export const client = initClient();
export const db = lazyBuilder(() => {
  return drizzle(client, { schema });
});
