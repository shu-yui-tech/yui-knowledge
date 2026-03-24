-- Migration 002: 制約追加

-- 文書の重複登録防止
ALTER TABLE documents
  ADD COLUMN IF NOT EXISTS file_hash TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_documents_file_hash ON documents(file_hash)
  WHERE file_hash IS NOT NULL;

-- チャンクの重複防止（再処理時の安全性）
ALTER TABLE chunks
  ADD CONSTRAINT chunks_document_id_chunk_index_key
  UNIQUE (document_id, chunk_index);
