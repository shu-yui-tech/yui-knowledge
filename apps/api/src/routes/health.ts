import { Hono } from "hono";
import { db } from "../lib/db";

export const healthRoute = new Hono();

healthRoute.get("/", async (c) => {
  const result = await db.query("SELECT NOW() as now");
  return c.json({
    ok: true,
    now: result.rows[0].now,
  });
});