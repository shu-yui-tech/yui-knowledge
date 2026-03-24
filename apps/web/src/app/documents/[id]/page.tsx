type Props = {
  params: Promise<{ id: string }>;
};

export default async function DocumentDetailPage({ params }: Props) {
  const { id } = await params;

  return (
    <main style={{ padding: 24 }}>
      <h1>文書詳細</h1>
      <p>ID: {id}</p>
    </main>
  );
}