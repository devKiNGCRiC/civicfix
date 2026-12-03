// =============================================================
// worker/db/schema.ts — the CivicFix database schema
//
// A "schema" describes the database tables: their names,
// columns and column types. With Drizzle ORM we write the
// schema in TypeScript instead of raw SQL, which gives us
// type checking when we read and write data.
//
// How it is used:
//   1. We add or change tables in this file.
//   2. "drizzle-kit generate" compares this file with the
//      previous migrations and writes a new numbered SQL file
//      into the drizzle/ folder (for example 0000_xxx.sql).
//   3. Wrangler applies those SQL files to the D1 database,
//      locally (--local) or on Cloudflare (--remote).
//
// This file is intentionally EMPTY for now. Tables will be
// added in upcoming Issues:
//   - Dev A (Windows): reports and status_history tables
//   - Dev B (Ubuntu):  users and sessions tables (GitHub login)
// Both will edit this same file at the same time, on purpose,
// to practise resolving a real merge conflict.
// =============================================================

// "export {}" marks this file as a module even though it has no
// tables yet. Without any import or export, TypeScript would treat
// it as an old-style "global script" file, which our settings
// do not allow. Remove this line once the first table is added.
export {};