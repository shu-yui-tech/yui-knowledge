import type { Document } from "@/types/documents";

type Props = {
  items: Document[];
};

export function DocumentTable({ items }: Props) {
  if (items.length === 0) {
    return <p>文書がありません。</p>;
  }

  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th style={thStyle}>タイトル</th>
          <th style={thStyle}>ステータス</th>
          <th style={thStyle}>ファイル名</th>
          <th style={thStyle}>作成日時</th>
        </tr>
      </thead>
      <tbody>
        {items.map((doc) => (
          <tr key={doc.id}>
            <td style={tdStyle}>{doc.title}</td>
            <td style={tdStyle}>{doc.status}</td>
            <td style={tdStyle}>{doc.original_filename}</td>
            <td style={tdStyle}>
              {new Date(doc.created_at).toLocaleString("ja-JP")}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const thStyle: React.CSSProperties = {
  borderBottom: "1px solid #ccc",
  textAlign: "left",
  padding: "8px",
};

const tdStyle: React.CSSProperties = {
  borderBottom: "1px solid #eee",
  padding: "8px",
};