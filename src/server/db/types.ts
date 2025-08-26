import type { ExtractTablesWithRelations } from "drizzle-orm";
import type { SQLiteTransaction } from "drizzle-orm/sqlite-core";
import type { drizzle } from "drizzle-orm/libsql";
import type { ResultSet } from "@libsql/client";

import type * as schema from './schema';

export type Schema = typeof schema;
export type TablesWithRelations = ExtractTablesWithRelations<Schema>;

export type Database = ReturnType<typeof drizzle<Schema>>;
export type Transaction = SQLiteTransaction<"async", ResultSet, Schema, TablesWithRelations>;

