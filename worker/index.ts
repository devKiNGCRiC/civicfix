// Hono: a small web framework made for Cloudflare Workers
import { Hono } from "hono";
// drizzle(): wraps Cloudflare's D1 database so we can query it with Drizzle
import { drizzle } from "drizzle-orm/d1";
// sql``: lets us write a raw SQL query safely inside Drizzle
import { sql } from "drizzle-orm";

// Create the API app.
// - "Bindings: Env" connects Hono to Cloudflare's types. Env now includes
//   DB (our D1 database), because we added it to wrangler.jsonc and ran
//   "npm run cf-typegen".
// - basePath("/api") puts every route under /api.
const app = new Hono<{ Bindings: Env }>().basePath("/api");

// GET /api/health -> {"status":"ok"}
// Checks only that the Worker itself is running.
app.get("/health", (c) => c.json({ status: "ok" }));

// GET /api/db-health -> {"db":"ok"}
// Checks that the Worker can actually talk to the database.
// "async" because database calls take time and must be awaited.
app.get("/db-health", async (c) => {
  try {
    // c.env.DB is the D1 binding named "DB" in wrangler.jsonc.
    // Locally it is this laptop's own database; on Cloudflare it is
    // the real civicfix-db.
    const db = drizzle(c.env.DB);

    // "SELECT 1" is the simplest possible query: it needs no tables
    // and just returns the number 1. If it succeeds, the database
    // connection works.
    await db.run(sql`SELECT 1`);

    return c.json({ db: "ok" });
  } catch (err) {
    // Write the real error to the Worker's log for us (developers)...
    console.error("DB health check failed:", err);
    // ...but send only a short message to the visitor. Error details
    // can reveal how the system works inside, which is a security risk.
    // 503 = "Service Unavailable".
    return c.json({ db: "error" }, 503);
  }
});

// Any unknown /api/... address -> JSON error with status code 404.
app.notFound((c) => c.json({ error: "Not found" }, 404));

// The Worker runtime calls app.fetch() for every request that reaches the Worker.
export default app;