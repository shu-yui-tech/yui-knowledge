import { Hono } from "hono";
import { db } from "../lib/db";

export const documentsRoute = new Hono();

documentsRoute.get("/", async (c) => {
  const result = await db.query(`
    SELECT
      id,
      title,
      file_path,
      status,
      created_at,
      updated_at
    FROM documents
    ORDER BY created_at DESC
  `);

  return c.json({
    items: result.rows,
  });
});