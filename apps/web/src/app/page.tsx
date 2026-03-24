import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ padding: 24 }}>
      <h1>結い助</h1>
      <ul>
        <li>
          <Link href="/documents">文書管理</Link>
        </li>
        <li>
          <Link href="/chat">チャット</Link>
        </li>
      </ul>
    </main>
  );
}