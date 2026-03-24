"use client";

import { useRef, useState } from "react";
import { uploadDocument } from "@/lib/api/documents";

type Props = {
  onUploaded: () => void;
};

export function DocumentUploadForm({ onUploaded }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const file = fileRef.current?.files?.[0];
    if (!file) {
      setError("ファイルを選択してください");
      return;
    }

    setLoading(true);
    try {
      await uploadDocument(file, title);
      setTitle("");
      if (fileRef.current) fileRef.current.value = "";
      onUploaded();
    } catch (err) {
      setError(err instanceof Error ? err.message : "アップロードに失敗しました");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 24 }}>
      <div style={{ marginBottom: 8 }}>
        <label>
          タイトル
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ marginLeft: 8 }}
          />
        </label>
      </div>
      <div style={{ marginBottom: 8 }}>
        <label>
          PDFファイル
          <input
            type="file"
            accept="application/pdf"
            ref={fileRef}
            required
            style={{ marginLeft: 8 }}
          />
        </label>
      </div>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <button type="submit" disabled={loading}>
        {loading ? "アップロード中..." : "アップロード"}
      </button>
    </form>
  );
}
