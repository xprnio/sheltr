import { type Config } from "drizzle-kit";

import { env } from "@src/env";

const config: Config = {
  schema: "./src/server/db/schema/index.ts",
  dialect: "sqlite",
  dbCredentials: { url: env.DATABASE_URL },
  tablesFilter: ["sheltr_*"],
};
export default config;
