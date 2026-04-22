# Tasks — 神山まるごと高専 紹介サイト

要件: [spec/requirements.md](requirements.md) / 設計: [spec/design.md](design.md)

状態凡例: `[ ]` 未着手 / `[~]` 作業中 / `[x]` 完了

## Phase 1: Jekyll スキャフォールド (docs/)
- [ ] **T-101** `.gitignore` に Jekyll 成果物 (`docs/_site/`, `docs/.jekyll-cache/`, `docs/vendor/`, `docs/Gemfile.lock`) を追記
  - 依存: なし / 要件: REQ-B-01
  - 完了条件: `git status` で成果物がトラッキング対象外
- [ ] **T-102** `docs/_config.yml` を作成 (`title`, `description`, `baseurl: /ghcp-school-intro-260422`, `url`, `lang: ja`, `permalink: pretty`, `exclude`)
  - 依存: T-101 / 要件: REQ-B-04, REQ-R-04
- [ ] **T-103** `docs/Gemfile` を作成 (`source "https://rubygems.org"` + `gem "github-pages", group: :jekyll_plugins`)
  - 依存: T-102 / 要件: REQ-B-01
- [ ] **T-104** `docs/README.md` にローカル開発手順 (`bundle install` / `bundle exec jekyll serve`) を記載
  - 依存: T-103 / 要件: REQ-M-03

## Phase 2: デザインシステム
- [ ] **T-201** `docs/assets/css/site.css` を作成 (CSS 変数, ベーススタイル, タイポ, ユーティリティ `.circle-avatar` / `.circle-badge` / `.btn-pill` / `.dots-bg` / `.ring`, レスポンシブ, `prefers-reduced-motion` ガード)
  - 依存: T-102 / 要件: REQ-D-01, REQ-D-02, REQ-D-03, REQ-D-05, REQ-R-01, REQ-R-02, REQ-R-03
- [ ] **T-202** `docs/assets/js/circles.js` を作成 (IntersectionObserver 監視 / `prefers-reduced-motion` 早期 return / モバイルナビトグル)
  - 依存: T-201 / 要件: REQ-D-04, REQ-D-05, REQ-F-03
- [ ] **T-203** `docs/assets/svg/{ring-lg,dashed,dots}.svg` の円装飾 SVG を作成
  - 依存: なし / 要件: REQ-D-02
- [ ] **T-204** `docs/assets/img/favicon.svg` と円形グレースケール `placeholder-{hero,about,curriculum,campus,admissions,access,contact}.svg` を作成
  - 依存: なし / 要件: REQ-A-01, REQ-A-02

## Phase 3: 共通レイアウト
- [ ] **T-301** `docs/_data/nav.yml` を作成 (About/Curriculum/Campus/Admissions/Access/Contact)
  - 依存: T-102 / 要件: REQ-M-01
- [ ] **T-302** `docs/_layouts/default.html` を作成 (`<html lang="ja">`, `<head>` メタ/フォント preconnect/CSS, ヘッダ/フッタ include, `{{ content }}`)
  - 依存: T-201, T-301 / 要件: REQ-F-02, REQ-R-04, REQ-M-02, REQ-B-04
- [ ] **T-303** `docs/_layouts/home.html` を作成 (ヒーロー + セクション導線)
  - 依存: T-302 / 要件: REQ-C-01, REQ-D-02
- [ ] **T-304** `docs/_layouts/page.html` を作成 (H1 + `{{ content }}` + 出典フッタ)
  - 依存: T-302 / 要件: REQ-C-02, REQ-M-02
- [ ] **T-305** `docs/_includes/header.html` を作成 (円形ロゴ, ナビ, モバイルはハンバーガー/円形ボタン)
  - 依存: T-301, T-202 / 要件: REQ-F-02, REQ-F-03, REQ-R-03
- [ ] **T-306** `docs/_includes/footer.html` を作成 (SNS 円枠アイコン, 出典明記, 著作権)
  - 依存: T-301 / 要件: REQ-F-02, REQ-C-02

## Phase 4: 各ページ実装 (Phase 3 完了後、並行可)
各ページは Front Matter に `layout: page` (index のみ `home`)、`title`, `description`, `permalink`, `source_url` を設定。末尾に「出典: kamiyama.ac.jp」リンクを付与し、円モチーフを最低 3 箇所配置する。

- [ ] **T-401** `docs/index.md` を作成 (ヒーロー, 3 本柱カード, 導線)
  - 要件: REQ-C-01, REQ-D-02, REQ-C-09
- [ ] **T-402** `docs/about.md` を作成 (設立/所在地/理念/運営母体の要約 + 出典)
  - 要件: REQ-C-03, REQ-C-02, REQ-C-09
- [ ] **T-403** `docs/curriculum.md` を作成 (5 年制高専, 3 本柱, 年次概要 + 出典)
  - 要件: REQ-C-04, REQ-C-02
- [ ] **T-404** `docs/campus.md` を作成 (学舎/寮/施設 + 円形プレースホルダ + 出典)
  - 要件: REQ-C-05, REQ-A-01
- [ ] **T-405** `docs/admissions.md` を作成 (募集概要/受験資格/日程/学費 + 出典)
  - 要件: REQ-C-06
- [ ] **T-406** `docs/access.md` を作成 (住所/交通/Google Maps 埋め込み + 出典)
  - 要件: REQ-C-07
- [ ] **T-407** `docs/contact.md` を作成 (公式問い合わせ窓口 + X/Instagram/YouTube リンク)
  - 要件: REQ-C-08

## Phase 5: ビルド & ローカル検証
- [ ] **T-501** `cd docs && bundle install`
  - 要件: REQ-B-01
- [ ] **T-502** `bundle exec jekyll build --strict_front_matter` を警告ゼロで完走
  - 依存: T-501, Phase 1-4 完了 / 要件: REQ-B-02
- [ ] **T-503** `bundle exec jekyll serve` で全 7 ページを巡回 (内部リンク切れゼロ, アセット 404 ゼロ)
  - 依存: T-502 / 要件: REQ-F-01, REQ-Q-02, REQ-B-04
- [ ] **T-504** ビューポート 375 / 768 / 1280 でレイアウト破綻とヘッダ表示 (モバイルはハンバーガー) を確認
  - 依存: T-503 / 要件: REQ-R-01, REQ-F-03
- [ ] **T-505** Lighthouse (Mobile) で Accessibility ≥ 90 を記録
  - 依存: T-503 / 要件: REQ-Q-01, REQ-R-02, REQ-R-03, REQ-R-04
- [ ] **T-506** `prefers-reduced-motion: reduce` を DevTools で有効化し円アニメ停止を確認
  - 依存: T-503 / 要件: REQ-D-05
- [ ] **T-507** 各ページで円モチーフ出現数 ≥ 3 を DOM セレクタ `.circle-avatar, .circle-badge, .btn-pill, .dots-bg, .ring` で確認
  - 依存: T-503 / 要件: REQ-D-02

## Phase 6: 公開
- [ ] **T-601** `second` で PR 作成 → レビュー → `main` へマージ
  - 依存: Phase 5 完了 / 要件: REQ-B-03
- [ ] **T-602** GitHub Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `/docs` を設定
  - 依存: T-601 / 要件: REQ-B-03
- [ ] **T-603** 公開 URL `https://nawamayumi.github.io/ghcp-school-intro-260422/` で index と全サブページの表示、アセット読込、内部リンクを確認
  - 依存: T-602 / 要件: REQ-B-03, REQ-B-04, REQ-Q-02
- [ ] **T-604** 公開後 Lighthouse を再計測し Accessibility ≥ 90 を再確認
  - 依存: T-603 / 要件: REQ-Q-01

## Phase 7: 反省 / ハンドオフ
- [ ] **T-701** 実装中に発生した未確定事項・技術的負債を Issue 化 (命名規約, 実写差し替え, SNS 追加など)
- [ ] **T-702** PR 本文に要件/設計へのリンク, 変更サマリ, 公開 URL, Lighthouse スコアを記載
  - 要件: REQ-C-02 (出典の明記含む)
- [ ] **T-703** `ASM-01..03` の扱い (固定/変更) を PR で確定し本書と `requirements.md` に反映

## 依存関係ハイライト
- Phase 1 → Phase 2/3 → Phase 4 → Phase 5 → Phase 6 → Phase 7 (順序性あり)
- Phase 2 と Phase 3 の一部は並行可 (T-203, T-204 は他に依存なし)
- Phase 4 の 7 タスクは Phase 3 完了後に全て並行実行可能

## 完了判定 (Definition of Done)
- 全 T-* タスクが `[x]` かつ REQ-F/C/D/A/R/B/Q/M 全件の検証記録が残る
- 公開 URL で全 7 ページが 200 で取得でき、内部リンク切れゼロ
- Lighthouse Accessibility ≥ 90 のスクショが PR に添付されている
