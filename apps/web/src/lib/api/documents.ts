import type { Document, DocumentsResponse } from "@/types/documents";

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

export async function uploadDocument(
  file: File,
  title: string
): Promise<Document> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("title", title);

  const res = await fetch(`${API_BASE_URL}/documents`, {
    method: "POST",
    body: formData,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error ?? "アップロードに失敗しました");
  }

  return data;
}