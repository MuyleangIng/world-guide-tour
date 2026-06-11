import { writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { seedStore } from "../lib/seed-data";
import type { ResourceName } from "../lib/types";

const tableOrder: ResourceName[] = [
  "countries",
  "regions",
  "cities",
  "places",
  "recommendations",
  "itinerary_templates",
  "local_tips",
  "scrape_jobs",
  "scraped_sources",
  "content_drafts"
];

function escapeSql(value: unknown) {
  if (value === undefined || value === null || value === "") {
    return "NULL";
  }
  if (typeof value === "number") {
    return String(value);
  }
  return `'${String(value).replace(/'/g, "''")}'`;
}

function insertStatement(table: ResourceName, row: Record<string, unknown>) {
  const columns = Object.keys(row);
  const values = columns.map((column) => escapeSql(row[column]));
  return `INSERT OR REPLACE INTO ${table} (${columns.join(", ")}) VALUES (${values.join(
    ", "
  )});`;
}

const sql = [
  "-- Generated from lib/seed-data.ts",
  "PRAGMA foreign_keys = OFF;",
  ...tableOrder.flatMap((table) =>
    (seedStore[table] as Array<Record<string, unknown>>).map((row) =>
      insertStatement(table, row)
    )
  ),
  "INSERT OR IGNORE INTO admin_users (id, email, password_hash, role) VALUES ('admin-default', 'admin@example.com', 'env-password-mvp', 'admin');",
  "PRAGMA foreign_keys = ON;"
].join("\n");

const positionalArgs = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
const databaseName = positionalArgs[0] || "worldtrip-guide-db";
const mode = process.argv.includes("--remote") ? "--remote" : "--local";
const shouldExecute = process.argv.includes("--execute");

if (!shouldExecute) {
  console.log(sql);
  console.log(
    "\nRun `npm run seed -- --execute` for local D1 or `npm run seed -- --execute --remote` for remote D1."
  );
  process.exit(0);
}

const seedFile = join(process.cwd(), ".wrangler-seed.sql");
writeFileSync(seedFile, sql);

const result = spawnSync(
  process.execPath,
  [
    join(process.cwd(), "node_modules", "wrangler", "bin", "wrangler.js"),
    "d1",
    "execute",
    databaseName,
    mode,
    "--file",
    seedFile
  ],
  { stdio: "inherit" }
);

process.exit(result.status ?? 1);
