# Plan: 神山まるごと高専 紹介サイト (GitHub Pages + Jekyll)

白黒・円モチーフのシンプルな紹介サイトを Jekyll で構築し、`main` ブランチの `docs/` フォルダから GitHub Pages に公開する。トップ + 6 サブページ構成。コンテンツは公式サイト (kamiyama.ac.jp) の公開情報を要約し、引用元を明記。

## Phases

### Phase 1: Jekyll スキャフォールド (docs/)
1. `docs/_config.yml` 作成: `title`, `description`, `baseurl: /ghcp-school-intro-260422`, `url`, `permalink: pretty`, `exclude: [README.md, vendor, Gemfile*]`, `theme` は使わず自前レイアウト
2. `docs/Gemfile` 作成: `github-pages` gem (ローカル確認用)。CI不要
3. `docs/index.md` (front matter で `layout: home`) と各サブページの `.md` を配置予定地として用意
4. `.gitignore` に `docs/_site/`, `docs/.jekyll-cache/`, `docs/vendor/` を追加

### Phase 2: デザインシステム (白黒 + 円)
1. `docs/assets/css/site.css`: CSSカスタムプロパティ (`--ink:#111`, `--paper:#fff`, `--mute:#f5f5f5`, `--line:#111`, `--radius-pill`)
2. タイポ: 日本語 `Noto Sans JP` + 英字 `Inter` (Google Fonts)。見出しは太め、本文は細め
3. 円モチーフ用ユーティリティクラス
   - `.circle-avatar` (画像を `border-radius:50%` + `aspect-ratio:1`)
   - `.circle-badge` (セクション見出し横の小円アイコン)
   - `.btn-pill` (正円/ピル型ボタン、枠線1px黒)
   - `.dots-bg` (背景 `radial-gradient` で黒ドットパターン)
   - `.ring` (SVG円、`stroke` のみ・塗りなし)
4. `docs/assets/svg/` にSVG円パーツ (ヒーロー装飾リング、ドット、破線円)
5. スクロール演出は `IntersectionObserver` で円のスケール/ストローク描画 (`docs/assets/js/circles.js`)

### Phase 3: 共通レイアウト
1. `docs/_layouts/default.html` — HTML骨格、メタ、CSS/JS 読込、ヘッダ/フッタ include
2. `docs/_layouts/page.html` (default継承) と `docs/_layouts/home.html` (ヒーロー有り)
3. `docs/_includes/header.html` — ロゴ(円形) + ナビ (About / Curriculum / Campus / Admissions / Access / Contact)。モバイルはハンバーガー(円形ボタン)
4. `docs/_includes/footer.html` — SNSアイコン(円形枠)、引用元 "kamiyama.ac.jp" 明記、コピーライト
5. `docs/_data/nav.yml` でナビを一元管理

### Phase 4: 各ページ実装 (並行可)
公式サイトの公開情報を要約し、各ページ末尾に出典リンクを付ける。
1. `docs/index.md` — ヒーロー(大円+キャッチ「テクノロジー×デザイン×起業家精神」)、概要カード3枚(円形サムネ)、各セクションへの導線
2. `docs/about.md` — 設立(2023年開校)、所在地(徳島県神山町)、理念、創立者・運営母体
3. `docs/curriculum.md` — 5年制高専、学びの3本柱、年次カリキュラム概要
4. `docs/campus.md` — キャンパス/寮/施設 (画像は円形クリップのプレースホルダ)
5. `docs/admissions.md` — 募集概要、受験資格、スケジュール、学費・奨学金の考え方
6. `docs/access.md` — 所在地、交通アクセス、Google Maps 埋め込み(円形マスクはせず通常埋め込み + 周囲に円装飾)
7. `docs/contact.md` — 公式サイトの問い合わせ窓口/SNS (X, Instagram, YouTube など) へのリンク集

### Phase 5: アセット・画像方針
1. 実写画像は使用せず、円形のグレースケールSVGプレースホルダを配置 (著作権配慮)
2. ユーザが後で差し替えやすいよう `docs/assets/img/placeholder-*.svg` として用意
3. favicon も円モチーフのSVG

### Phase 6: ローカル確認と公開
1. ローカル: `cd docs && bundle install && bundle exec jekyll serve` の手順を `docs/README.md` に記載
2. `second` ブランチで作業 → PR → `main` にマージ
3. GitHub リポジトリ Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `/docs`
4. 公開 URL: `https://nawamayumi.github.io/ghcp-school-intro-260422/`

### Phase 7: 検証
1. `bundle exec jekyll build` がエラーなく完了
2. ローカル `http://127.0.0.1:4000/ghcp-school-intro-260422/` で全ページ巡回、ナビ/内部リンク切れなし
3. レスポンシブ確認: 幅 375 / 768 / 1280 で崩れなし
4. Lighthouse (Chrome DevTools) で Accessibility ≥ 90、コントラスト違反ゼロ
5. 円モチーフが各ページに最低3箇所以上出現しているか目視
6. Pages デプロイ後、公開URLで index とサブページ表示確認、baseurl 起因の404がないか確認

## Relevant files (新規作成中心)
- `docs/_config.yml` — Jekyll設定 / baseurl / exclude
- `docs/Gemfile` — `github-pages` gem ピン留め
- `docs/_layouts/{default,home,page}.html` — 共通レイアウト
- `docs/_includes/{header,footer}.html` — ナビ/フッタ
- `docs/_data/nav.yml` — ナビデータ
- `docs/assets/css/site.css` — デザインシステム (白黒+円)
- `docs/assets/js/circles.js` — 円アニメ
- `docs/assets/svg/*.svg`, `docs/assets/img/placeholder-*.svg` — 円形素材
- `docs/index.md` + `docs/{about,curriculum,campus,admissions,access,contact}.md`
- `.gitignore` — Jekyll成果物の除外追記
- `README.md` — サイトURLと開発手順を追記 (任意)

## Decisions
- 実装: Jekyll (GitHub Pages ネイティブ、ビルド不要)
- 公開: `main` ブランチ `/docs` フォルダ
- 構成: トップ + 6サブページのマルチページ
- コンテンツ: 公式サイトの公開情報を要約、出典を明記。画像は円形プレースホルダで差し替え前提
- デザイン: カラーは `#111` と `#fff` のみ、差し色なし。円は SVG + CSS で表現

## Scope
- 含む: 静的Jekyllサイト、白黒+円のデザイン、7ページ分の雛形+要約文、円形プレースホルダ素材、Pages 公開手順
- 除外: CMS化、多言語対応、実写画像の調達、問い合わせフォームのバックエンド、アクセス解析導入、独自ドメイン

## Further Considerations
1. baseurl: Projectサイトなので `/ghcp-school-intro-260422` を `_config.yml` に設定する前提。独自ドメインを後で設定する場合は空に戻す必要あり → 今回は Project サイトURLで固定でよいか？
2. 連絡先/SNS: 公式サイトから取得できる公開アカウントのみリンク。特定のSNSを強調したいものはあるか (デフォルトは X / Instagram / YouTube)
3. 画像: 当面は円形SVGプレースホルダ。後日実写差し替え用に `docs/assets/img/` の命名規約を決めておく (例: `hero.jpg`, `campus-01.jpg`)
