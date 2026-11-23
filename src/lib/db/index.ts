import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import { readConfig } from "src/config.js";
import * as schema from "src/lib/db/schema.js";

const config = readConfig();
const conn = postgres(config.dbUrl);
export const db = drizzle(conn, { schema });
