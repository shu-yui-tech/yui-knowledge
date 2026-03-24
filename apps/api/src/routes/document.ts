import { Hono } from "hono";
import { createHash } from "crypto";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { db } from "../lib/db";

export const documentsRoute = new Hono();

const UPLOADS_DIR = join(process.cwd(), "uploads");

documentsRoute.get("/", async (c) => {
  const result = await db.query(`
    SELECT
      id,
      title,
      original_filename,
      file_path,
      status,
      created_at,
      updated_at
    FROM documents
    ORDER BY created_at DESC
  `);

  return c.json({ items: result.rows });
});

documentsRoute.post("/", async (c) => {
  const formData = await c.req.raw.formData();
  const file = formData.get("file");
  const title = formData.get("title");

  if (!(file instanceof File)) {
    return c.json({ error: "fileは必須です" }, 400);
  }
  if (typeof title !== "string" || title.trim() === "") {
    return c.json({ error: "titleは必須です" }, 400);
  }
  if (file.type !== "application/pdf") {
    return c.json({ error: "PDFファイルのみアップロードできます" }, 400);
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const fileHash = createHash("sha256").update(buffer).digest("hex");

  // 重複チェック
  const existing = await db.query(
    "SELECT id FROM documents WHERE file_hash = $1",
    [fileHash]
  );
  if (existing.rows.length > 0) {
    return c.json({ error: "同じファイルがすでに登録されています" }, 409);
  }

  // ファイル保存
  await mkdir(UPLOADS_DIR, { recursive: true });
  const filename = `${fileHash}.pdf`;
  const filePath = join(UPLOADS_DIR, filename);
  await writeFile(filePath, buffer);

  // DB登録
  const result = await db.query(
    `INSERT INTO documents (title, original_filename, file_path, file_hash, status)
     VALUES ($1, $2, $3, $4, 'uploaded')
     RETURNING id, title, original_filename, file_path, status, created_at, updated_at`,
    [title.trim(), file.name, filePath, fileHash]
  );

  return c.json(result.rows[0], 201);
});
