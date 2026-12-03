// =============================================================
// drizzle.config.ts — settings for Drizzle Kit
//
// Drizzle Kit is the developer tool (installed with -D) that
// reads our schema and writes migration SQL files. This file
// tells it WHERE the schema is, WHERE to write migrations,
// and WHICH kind of database we use.
//
// It is only used on our laptops and in CI, never on the live
// Worker.
// =============================================================

// defineConfig() adds type checking and editor suggestions,
// so a typo in a setting name is caught immediately.
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  // D1 is built on SQLite, so Drizzle must write SQLite SQL.
  dialect: "sqlite",

  // The file that describes our tables (created in Step 7).
  schema: "./worker/db/schema.ts",

  // The folder where migration files are written.
  // This MUST match "migrations_dir" in wrangler.jsonc,
  // because Wrangler reads the same folder to apply them.
  out: "./drizzle",

  // There are no database login details here on purpose:
  // "drizzle-kit generate" only compares the schema with earlier
  // migrations, so it never connects to a database.
  // Applying migrations is done by Wrangler, which already
  // knows our database from wrangler.jsonc.
});