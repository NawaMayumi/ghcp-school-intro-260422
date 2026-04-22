# Design — 神山まるごと高専 紹介サイト

要件: [spec/requirements.md](requirements.md) / プラン: [prompts/plan-kamiyamaSchoolIntroSite.prompt.md](../prompts/plan-kamiyamaSchoolIntroSite.prompt.md)

## 1. アーキテクチャ概要

静的サイト。Jekyll (GitHub Pages ネイティブ) によりビルドされ、`main` ブランチの `/docs` ディレクトリを Source として GitHub Pages が配信する。クライアント側 JS は最小限 (円アニメと モバイルナビのみ)。バックエンドなし。

```
repo root
├── docs/                          # Jekyll source (Pages ソース)
│   ├── _config.yml
│   ├── Gemfile
│   ├── _layouts/ (default.html, home.html, page.html)
│   ├── _includes/ (header.html, footer.html, circle-ring.html)
│   ├── _data/nav.yml
│   ├── assets/
│   │   ├── css/site.css
│   │   ├── js/circles.js
│   │   ├── svg/ (ring-lg.svg, dashed.svg, dots.svg)
│   │   └── img/ (placeholder-*.svg, favicon.svg)
│   ├── index.md
│   ├── about.md / curriculum.md / campus.md
│   ├── admissions.md / access.md / contact.md
│   └── README.md (dev手順)
├── prompts/plan-kamiyamaSchoolIntroSite.prompt.md
├── spec/ (requirements.md, design.md, tasks.md)
└── .gitignore
```

**Confidence: 82%** → High 寄り Medium。PoC 不要と判定し、Phase順に通し実装する。ただし Phase 1〜3 完了時点で index のみビルドを確認する軽量チェックポイントを設ける。

## 2. データフロー / レンダリング

```mermaid
flowchart LR
    Dev[開発者] -->|push/merge to main| GH[GitHub Repo]
    GH -->|/docs を Source| Pages[GitHub Pages Builder]
    Pages -->|Jekyll build| Site[_site/]
    Site -->|CDN| User[訪問者ブラウザ]
    User -->|request /about/| Site
```

ページレンダリングの流れ:

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Pages CDN
    participant J as JS(circles.js)
    B->>S: GET /ghcp-school-intro-260422/
    S-->>B: index.html (+ site.css, circles.js)
    B->>J: DOMContentLoaded
    J->>J: IntersectionObserver 登録
    Note over J: prefers-reduced-motion<br/>=reduce なら即時最終状態
    B->>B: scroll
    J->>B: .ring / .circle-badge のclass付与<br/>→CSSトランジション発火
```

## 3. インターフェース / 契約

### 3.1 レイアウト継承
- `default.html` ← 基底。`<html lang="ja">`, `<head>`, `<body>` 骨格, header/footer include, `{{ content }}` 挿入。
- `home.html` extends `default`。大円ヒーロー + セクション導線ブロックを提供。
- `page.html` extends `default`。H1 + 本文 + 出典フッタの骨格を提供。Front Matter: `title`, `description`, `source_url` (省略時 `https://kamiyama.ac.jp/`)。

### 3.2 ナビゲーションデータ (`_data/nav.yml`)
```yaml
- label: About
  url: /about/
- label: Curriculum
  url: /curriculum/
- label: Campus
  url: /campus/
- label: Admissions
  url: /admissions/
- label: Access
  url: /access/
- label: Contact
  url: /contact/
```
ヘッダは `{% for item in site.data.nav %}` でループ。URL は必ず `{{ item.url | relative_url }}` で出力し、`baseurl` を自動付与する (REQ-B-04)。

### 3.3 `_config.yml` 主要キー
```yaml
title: 神山まるごと高専 紹介サイト
description: 白黒・円モチーフでまとめた神山まるごと高専の紹介。
baseurl: /ghcp-school-intro-260422
url: https://nawamayumi.github.io
lang: ja
permalink: pretty
exclude: [README.md, Gemfile, Gemfile.lock, vendor, node_modules]
```
Theme は指定しない (自前レイアウト)。

### 3.4 CSS デザイントークン (`assets/css/site.css`)
```css
:root {
  --ink: #111;
  --paper: #fff;
  --mute: #f5f5f5;
  --line: #111;
  --radius-pill: 9999px;
  --step-1: clamp(.9rem, .85rem + .3vw, 1rem);
  --step-4: clamp(2rem, 1.4rem + 3vw, 3.5rem);
  --ease: cubic-bezier(.2,.7,.2,1);
}
```

ユーティリティ契約:
| クラス | 役割 | 主要スタイル |
| --- | --- | --- |
| `.circle-avatar` | 画像円形 | `aspect-ratio:1; border-radius:50%; object-fit:cover;` |
| `.circle-badge` | 見出し横の小円 | `width:.6em; height:.6em; border-radius:50%; background:var(--ink);` |
| `.btn-pill` | ボタン (ピル/正円) | `border:1px solid var(--ink); border-radius:var(--radius-pill); background:transparent;` |
| `.dots-bg` | ドット背景 | `background-image: radial-gradient(var(--ink) 1px, transparent 1.5px); background-size: 18px 18px;` |
| `.ring` | SVG リング | `stroke:var(--ink); fill:none; stroke-width:1.5;` |

### 3.5 JS 契約 (`assets/js/circles.js`)
- 対象: `.js-animate` を付与された要素 (`.ring`, `.circle-badge` 等)。
- 動作: IntersectionObserver (`threshold: 0.2`) で `in-view` クラスを付与。CSS 側で `transform: scale(...)` や `stroke-dashoffset` をトランジション。
- `matchMedia('(prefers-reduced-motion: reduce)').matches === true` の場合、監視をスキップし初期状態で `in-view` を付与する (REQ-D-05)。

### 3.6 モバイルナビ
- `<button class="nav-toggle btn-pill">` で `[aria-expanded]` をトグル。JS は `header.html` にインライン or `circles.js` 内で同居。`aria-controls` は `#site-nav`。

## 4. ページ別コンテンツ設計

各 `*.md` の Front Matter 例:
```yaml
---
layout: page
title: About — 神山まるごと高専
description: 神山まるごと高専の概要と理念。
permalink: /about/
source_url: https://kamiyama.ac.jp/
circle_count: 3
---
```

コンテンツはすべて公式サイト公開情報の要約を短い節で配置し、末尾に「出典: kamiyama.ac.jp」の外部リンクを入れる (REQ-C-02)。

| ページ | 主要セクション | 円モチーフの出現例 (≥3) |
| --- | --- | --- |
| index | Hero / 3つの柱 / 導線カード / フッタ誘導 | 大円SVG, カード円サムネ×3, ピル型CTA |
| about | 理念 / 沿革 / 運営母体 | 見出し円バッジ×複数, 円形アバター |
| curriculum | 3本柱 / 年次カリキュラム / 特色 | 円バッジ×3, リング装飾, ドット背景 |
| campus | 学舎 / 寮 / 施設 | 円形画像×3, リング装飾 |
| admissions | 募集要項 / 日程 / 学費 | 円バッジ, ピル型CTA, ドット背景 |
| access | 住所 / 交通 / 地図 | 地図を囲む破線円, ピル型外部リンク, ドット背景 |
| contact | 問い合わせ / SNS | SNSアイコン円枠×3以上, ピル型ボタン |

## 5. エラーハンドリング / 障害マトリクス

| 症状 | 想定原因 | 対処 |
| --- | --- | --- |
| サブページが 404 | `baseurl` 未付与の絶対パス指定 | 全内部リンクを `{{ '/about/' \| relative_url }}` に統一。`bundle exec jekyll build` 後 `_site/` で参照確認 |
| CSS / JS / SVG が 404 | 静的参照で `baseurl` 欠落 | `<link href="{{ '/assets/css/site.css' \| relative_url }}">` パターンを徹底 |
| Pages 反映されない | Source 未設定 / ブランチ不一致 | Settings → Pages で `main` / `/docs` を再設定、Actions の Pages ジョブ成功を確認 |
| ビルド警告 (未使用 layout 等) | 余分な front matter | `jekyll build` の警告をゼロに |
| 円アニメでレイアウトシフト | 初期サイズ未指定 | ラッパに `aspect-ratio` を指定し、`will-change: transform` を最小適用 |
| reduce-motion でも動いてしまう | メディアクエリ読取漏れ | JS 冒頭で早期 return、CSS 側でも `@media (prefers-reduced-motion: reduce)` ガード |
| コントラスト不足 | グレーの多用 | 本文はすべて `--ink` on `--paper` を既定とし、補助テキストも 4.5:1 以上を維持 |

## 6. テスト戦略

### 6.1 自動
- **ビルド**: `cd docs && bundle exec jekyll build --strict_front_matter` で警告ゼロ。
- **リンクチェック**: `html-proofer ./docs/_site --disable-external` (CI 必須ではないが手元で実行)。
- **HTML 妥当性**: 必要に応じて `html-proofer` の `--check-html`。

### 6.2 手動
- Chromium 系ブラウザで 375 / 768 / 1280 のレスポンシブ表示確認。
- Lighthouse (Mobile) で Accessibility ≥ 90 を記録。
- キーボードのみで主要リンクを巡回しフォーカス可視を確認。
- `prefers-reduced-motion: reduce` を DevTools で有効化し、円アニメが停止することを確認。
- 各ページで円モチーフ出現箇所が 3 以上あることを DOM 検索 (`.circle-avatar, .circle-badge, .btn-pill, .dots-bg, .ring`) で計数。

## 7. ディレクトリ / ファイル命名規約
- ページ本体は kebab-case の英単一語 (`about.md` など)。
- アセット画像: `placeholder-<purpose>.svg` / 将来の実写は `<area>-<nn>.jpg` (例: `campus-01.jpg`)。
- SVG パーツ: 役割名の kebab-case (`ring-lg.svg`, `dashed.svg`, `dots.svg`)。
- `permalink: pretty` を使い URL は `/about/` 形式。

## 8. セキュリティ / プライバシ
- 外部スクリプトは Google Fonts のみ。`rel="preconnect"` を使用。
- 外部リンクは `rel="noopener noreferrer"`、SNS は `target="_blank"`。
- 解析 Cookie や計測タグは入れない (スコープ外)。

## 9. Decision Records

### Decision - 2026-04-22T00:00:00Z
**Decision**: 実装方式に Jekyll (GitHub Pages ネイティブ) を採用する。
**Context**: 小規模静的サイト。ビルドなしで `main`/`/docs` から直接公開したい (US-04)。
**Options**:
- 素の HTML/CSS: 最小構成だが共通レイアウトの DRY 化に手間。
- Jekyll: GitHub Pages が自動ビルドしインクルード/データファイルを利用可能。
- Astro/Eleventy + Actions: 強力だが CI 構築が必要で要件超過。
**Rationale**: ヘッダ/フッタ/ナビの共通化とデータ駆動 (`_data/nav.yml`) の恩恵が大きい一方、CI 不要で要件を満たせる。
**Impact**: `Gemfile` の `github-pages` gem 依存が発生。`baseurl` ハンドリングに注意。
**Review**: 独自ドメインや多言語化の要望が発生した時点で再評価。

### Decision - 2026-04-22T00:00:01Z
**Decision**: 公開方式は `Deploy from a branch` (`main` / `/docs`) とする。
**Context**: Actions 経由のビルド工程は不要 (Jekyll は Pages が処理)。
**Options**: `GitHub Actions` で明示ビルド / `Deploy from a branch`。
**Rationale**: 追加ワークフロー不要、設定が最小、変更から公開までが短い。
**Impact**: カスタムプラグイン利用不可。今回は不要。
**Review**: プラグインが必要となったタイミングで Actions 方式へ移行。

### Decision - 2026-04-22T00:00:02Z
**Decision**: 画像は円形 SVG プレースホルダで納品し、実写は後日差し替え。
**Context**: 著作権リスク回避と差し替え容易性を両立したい (US-05, REQ-A-01)。
**Options**: 実写画像を同梱 / SVG プレースホルダ / CSS グラデのみ。
**Rationale**: グレースケール SVG は配色要件 (白黒) とも整合し、サイズも軽量。
**Impact**: 実写差し替え時は命名規約 (`<area>-<nn>.jpg`) に従い `img` の `src` のみ変更で置換可能にする。
**Review**: 実写素材が揃い次第、差し替え PR を立てる。
