# Requirements — 神山まるごと高専 紹介サイト

プラン: [prompts/plan-kamiyamaSchoolIntroSite.prompt.md](../prompts/plan-kamiyamaSchoolIntroSite.prompt.md)

本書はプランを EARS 記法で要件化した一次ソースである。全ての要件はテスト可能・一意・必要・実現可能・トレース可能であること。

## 1. 用語
- **本サイト**: 本リポジトリが GitHub Pages で公開する静的 Web サイト。
- **公式サイト**: 神山まるごと高専の公式 Web サイト (`kamiyama.ac.jp`)。
- **サブページ**: トップ (`/`) 以外の 6 ページ (About / Curriculum / Campus / Admissions / Access / Contact)。
- **円モチーフ**: 円形アバター、円形バッジ、ピル型ボタン、ドット背景、SVG リング等の円を主題とした視覚要素。
- **公開 URL**: `https://nawamayumi.github.io/ghcp-school-intro-260422/`

## 2. ユーザーストーリー
- **US-01**: 訪問者として、白黒のシンプルで統一感あるデザインで学校の概要を一望したい。
- **US-02**: 訪問者として、入学検討に必要な情報 (概要/カリキュラム/キャンパス/入試/アクセス/問い合わせ) に短い導線でたどり着きたい。
- **US-03**: 訪問者として、PC・タブレット・スマートフォンのいずれでも崩れなく閲覧したい。
- **US-04**: 運営者として、GitHub の `main` ブランチへのマージだけで公開反映させたい。
- **US-05**: 運営者として、画像素材を後から差し替えやすい構造にしておきたい。
- **US-06**: 運営者として、掲載内容の出典が明示されていることを保証したい。

## 3. 機能要件 (EARS)

### 3.1 サイト構成
- **REQ-F-01**: THE SYSTEM SHALL トップ (`/`) と 6 サブページ (`/about/`, `/curriculum/`, `/campus/`, `/admissions/`, `/access/`, `/contact/`) を提供する。
- **REQ-F-02**: THE SYSTEM SHALL 全ページで共通ヘッダ (ロゴ + 6 サブページへのナビ) と共通フッタ (SNS リンク + 出典 + 著作権表記) を表示する。
- **REQ-F-03**: WHEN 画面幅が 768px 未満であるとき、THE SYSTEM SHALL ヘッダのナビをハンバーガーメニュー (円形ボタン) に切り替える。

### 3.2 コンテンツ
- **REQ-C-01**: THE SYSTEM SHALL トップページに、キャッチコピー「テクノロジー×デザイン×起業家精神」を含むヒーローセクションを表示する。
- **REQ-C-02**: THE SYSTEM SHALL 各サブページの本文を公式サイトの公開情報の要約として記載し、ページ末尾に出典リンク (`https://kamiyama.ac.jp/`) を付与する。
- **REQ-C-03**: THE SYSTEM SHALL About ページに設立 (2023 年開校)、所在地 (徳島県神山町)、理念、運営母体に関する要約を含める。
- **REQ-C-04**: THE SYSTEM SHALL Curriculum ページに 5 年制高専である旨、学びの 3 本柱、年次カリキュラム概要を含める。
- **REQ-C-05**: THE SYSTEM SHALL Campus ページにキャンパス・寮・主要施設の説明と円形クリップの画像プレースホルダを含める。
- **REQ-C-06**: THE SYSTEM SHALL Admissions ページに募集概要、受験資格、スケジュール、学費・奨学金の考え方を含める。
- **REQ-C-07**: THE SYSTEM SHALL Access ページに所在地、交通アクセス、Google Maps 埋め込みを含める。
- **REQ-C-08**: THE SYSTEM SHALL Contact ページに公式サイトの問い合わせ窓口リンクと SNS (X / Instagram / YouTube) リンクを含める。
- **REQ-C-09**: THE SYSTEM SHALL すべての掲載文言を日本語で記載する。

### 3.3 デザイン / 円モチーフ
- **REQ-D-01**: THE SYSTEM SHALL 配色を `#111` (ink) と `#fff` (paper)、およびその中間グレー (`#f5f5f5` 等) のみで構成し、彩度のある差し色を用いない。
- **REQ-D-02**: THE SYSTEM SHALL 円モチーフ (円形アバター・円形バッジ・ピル型ボタン・ドット背景・SVG リング のいずれか) を各ページに 3 箇所以上配置する。
- **REQ-D-03**: THE SYSTEM SHALL 本文日本語に `Noto Sans JP`、英数字に `Inter` の Web フォントを適用する。
- **REQ-D-04**: WHEN 円要素がビューポートに入るとき、THE SYSTEM SHALL `IntersectionObserver` を用いたスケール/ストローク描画アニメーションを実行する。
- **REQ-D-05**: IF ブラウザが `prefers-reduced-motion: reduce` を示す THEN THE SYSTEM SHALL 円のアニメーションを無効化し、最終状態を直接描画する。

### 3.4 アセット
- **REQ-A-01**: THE SYSTEM SHALL 実写画像を同梱せず、`docs/assets/img/placeholder-*.svg` に円形のグレースケール SVG プレースホルダを配置する。
- **REQ-A-02**: THE SYSTEM SHALL 円モチーフの SVG ファビコンを提供する。

### 3.5 レスポンシブ / アクセシビリティ
- **REQ-R-01**: THE SYSTEM SHALL ビューポート幅 375px / 768px / 1280px のいずれにおいても、水平スクロールを発生させず主要コンテンツを表示する。
- **REQ-R-02**: THE SYSTEM SHALL 本文テキストの前景色と背景色のコントラスト比を WCAG 2.1 AA (4.5:1) 以上確保する。
- **REQ-R-03**: THE SYSTEM SHALL ナビ・リンク・ボタンにキーボードフォーカス可能かつ視認可能なフォーカス表示を提供する。
- **REQ-R-04**: THE SYSTEM SHALL `<html lang="ja">` を宣言し、各ページに一意な `<title>` と `meta description` を設定する。

## 4. 非機能要件

### 4.1 ビルド / デプロイ
- **REQ-B-01**: THE SYSTEM SHALL Jekyll (GitHub Pages ネイティブ) で構築し、`docs/` ディレクトリをソースとする。
- **REQ-B-02**: WHEN `cd docs && bundle exec jekyll build` を実行したとき、THE SYSTEM SHALL 警告・エラーなくビルドを完了する。
- **REQ-B-03**: WHEN 変更が `main` ブランチにマージされるとき、THE SYSTEM SHALL GitHub Pages (`Deploy from a branch`, `main` / `/docs`) により公開 URL を更新する。
- **REQ-B-04**: THE SYSTEM SHALL `baseurl: /ghcp-school-intro-260422` を `_config.yml` で設定し、全ての内部リンク・静的アセットが当該プレフィックス下で解決されるよう `relative_url` / `site.baseurl` を用いる。

### 4.2 品質
- **REQ-Q-01**: THE SYSTEM SHALL Chrome DevTools Lighthouse の Accessibility スコアを 90 以上で通過する。
- **REQ-Q-02**: THE SYSTEM SHALL 全内部リンクがビルド後に 404 を発生させない。

### 4.3 保守性
- **REQ-M-01**: THE SYSTEM SHALL ナビ項目を `docs/_data/nav.yml` で一元管理する。
- **REQ-M-02**: THE SYSTEM SHALL 共通レイアウトを `docs/_layouts/{default,home,page}.html`、共通パーツを `docs/_includes/{header,footer}.html` に分離する。
- **REQ-M-03**: THE SYSTEM SHALL `docs/README.md` にローカル開発手順 (`bundle install` / `bundle exec jekyll serve`) を記載する。

## 5. スコープ外
- CMS 化、多言語対応、実写画像の調達、問い合わせフォームのバックエンド、アクセス解析ツールの導入、独自ドメイン設定。

## 6. 前提 / 未確定事項
- **ASM-01**: `baseurl` は Project サイト URL 固定 (`/ghcp-school-intro-260422`) を前提とする (独自ドメイン化時は再検討)。
- **ASM-02**: SNS は公式サイトから確認できる公開アカウント (X / Instagram / YouTube) のみリンクする。
- **ASM-03**: 画像は円形 SVG プレースホルダで納品し、後日実写へ差し替える前提。命名規約は設計フェーズで確定する。

## 7. トレーサビリティ
| 要件ID | 対応ユーザーストーリー | 検証方法 |
| --- | --- | --- |
| REQ-F-01..03 | US-02, US-03 | 手動巡回 / レスポンシブ確認 |
| REQ-C-01..09 | US-01, US-02, US-06 | 本文レビュー / 出典リンク確認 |
| REQ-D-01..05 | US-01 | 目視 / DevTools / reduce-motion テスト |
| REQ-A-01..02 | US-05 | ファイル存在確認 |
| REQ-R-01..04 | US-03 | DevTools / Lighthouse |
| REQ-B-01..04 | US-04 | `jekyll build` / Pages 公開確認 |
| REQ-Q-01..02 | US-01, US-02 | Lighthouse / リンクチェック |
| REQ-M-01..03 | US-04, US-05 | コードレビュー |

## 8. 信頼度評価
- **Confidence Score**: 82%
- **根拠**: 要件は小規模静的サイトで明瞭。リスクは公式サイトからの要約精度と `baseurl` 起因の相対リンク不整合。→ 設計フェーズで `relative_url` フィルタの一貫利用と要約文の出典併記ルールで吸収する。
