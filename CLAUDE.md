# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

教育委員会・自治体向けの出典付き回答AIチャットボット（RAG構成）のPoC。
PostgreSQL + pgvector を使ったベクトル検索ベースのRAGシステムを、小さく作ることを方針としている。

## Commands

### DB起動（ローカル開発の前提）

```bash
docker compose up -d
```

DBは `pgvector/pgvector:pg17` イメージを使用。起動時に `database/sql/init.sql` が自動実行されてスキーマが作成される。

### 開発サーバ起動

```bash
# API（port 4000）
pnpm dev:api

# Web（port 3000）
pnpm dev:web
```

個別に起動する場合：

```bash
pnpm --filter api dev    # tsx watch で src/index.ts を監視
pnpm --filter web dev    # next dev
```

### Web lint

```bash
pnpm --filter web lint
```

### Web build

```bash
pnpm --filter web build
```

## Architecture

### モノレポ構成（pnpm workspaces）

```
apps/api/     - Hono REST API（Node.js + TypeScript）
apps/web/     - Next.js フロントエンド（管理画面 + チャット画面）
packages/shared/ - 共通型・スキーマ（現在は空）
database/sql/ - DB初期化SQL（Docker起動時に自動実行）
```

### API（apps/api）

- エントリポイント: `src/index.ts` → `src/app.ts`
- ポート: **4000**
- `src/lib/db.ts`: `pg.Pool` を `DATABASE_URL` 環境変数で初期化
- `src/routes/`: ルートごとにファイル分割（`health.ts`, `document.ts`）
- CORSは `http://localhost:3000` のみ許可

### Web（apps/web）

- ポート: **3000**
- Next.js App Router 構成
- API呼び出しは `src/lib/api/` にまとめ、`API_BASE_URL = http://localhost:4000` を直接参照
- 型定義は `src/types/` に置く

### DB スキーマ

- `documents`: 文書メタデータ（id UUID, title, file_path, status, created_at, updated_at）
- `chunks`: 文書チャンク（document_id FK, chunk_index, content, page, embedding VECTOR(768)）
- `status` 値: `uploaded`（初期値）、処理後に変化予定

### 環境変数

APIは `dotenv` で `.env` を読み込む。最低限 `DATABASE_URL` が必要。

```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/yui_knowledge
```

## Next.js version note

このプロジェクトの Next.js はトレーニングデータと異なるAPIや規約を持つ可能性がある。コードを書く前に `apps/web/node_modules/next/dist/docs/` のガイドを参照すること。
