import { getDocuments } from "@/lib/api/documents";
import { DocumentTable } from "@/components/documents/table";

export default async function DocumentsPage() {
  const data = await getDocuments();

  return (
    <main style={{ padding: 24 }}>
      <h1>文書管理</h1>
      <p>登録済み文書の一覧です。</p>
      <DocumentTable items={data.items} />
    </main>
  );
}