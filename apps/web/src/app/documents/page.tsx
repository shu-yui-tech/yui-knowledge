"use client";

import { useCallback, useEffect, useState } from "react";
import { getDocuments } from "@/lib/api/documents";
import { DocumentTable } from "@/components/documents/table";
import { DocumentUploadForm } from "@/components/documents/upload-form";
import type { Document } from "@/types/documents";

export default function DocumentsPage() {
  const [items, setItems] = useState<Document[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchDocuments = useCallback(async () => {
    try {
      const data = await getDocuments();
      setItems(data.items);
    } catch {
      setError("文書一覧の取得に失敗しました");
    }
  }, []);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  return (
    <main style={{ padding: 24 }}>
      <h1>文書管理</h1>
      <DocumentUploadForm onUploaded={fetchDocuments} />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <DocumentTable items={items} />
    </main>
  );
}
