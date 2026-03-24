import type { DocumentsResponse } from "@/types/documents";

const API_BASE_URL = "http://localhost:4000";

export async function getDocuments(): Promise<DocumentsResponse> {
  const res = await fetch(`${API_BASE_URL}/documents`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("文書一覧の取得に失敗しました");
  }

  return res.json();
}