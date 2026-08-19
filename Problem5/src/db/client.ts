import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";

const dbPath = process.env.DATABASE_URL ?? "./data/app.db";

if (dbPath !== ":memory:") {
	fs.mkdirSync(path.dirname(dbPath), { recursive: true });
}

export const sqlite = new Database(dbPath);
if (dbPath !== ":memory:") {
	sqlite.pragma("journal_mode = WAL");
}

export const db = drizzle(sqlite, { schema });
