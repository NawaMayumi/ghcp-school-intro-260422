---
name: github-pages-site-setup
description: 'GitHub Pagesサイトを公式ドキュメント準拠で構築・公開するための手順。Use when: GitHub Pages 初期構築, 公開方式の選定 (Deploy from a branch / GitHub Actions), Jekyll利用, カスタムドメイン設定, 公開トラブル切り分け。'
argument-hint: '例: "静的サイトを main ブランチの docs から公開" / "Actions で Jekyll ビルドして公開"'
---

# GitHub Pages Site Setup

## このSkillでできること
- GitHub Pagesの公開方式を選び、公開完了までの具体的な手順を提示する
- リポジトリ種別 (User/Organization/Project) に応じた公開URLを判断する
- `Deploy from a branch` と `GitHub Actions` の分岐を使い分ける
- Jekyll利用時の最低限の構成ポイントを押さえる
- カスタムドメイン設定と公開後の検証項目を網羅する

方針メモ:
- 公開方式の既定値は持たず、毎回 `Deploy from a branch` と `GitHub Actions` を比較して選ぶ

## 使うタイミング
- 新規でGitHub Pagesを公開したい
- 既存リポジトリをPages対応にしたい
- 公開はされるがURLが期待と違う、反映されない、404になる
- カスタムドメインを設定したい

## 入力として確認する項目
1. リポジトリ名とオーナー名
2. サイト種別: User/OrganizationサイトかProjectサイトか
3. 公開方式: `Deploy from a branch` か `GitHub Actions` か
4. ソース配置: ルート (`/`) か `docs/` か
5. Jekyll利用有無
6. カスタムドメイン利用有無

## 手順

### 1. 前提確認
1. リポジトリがGitHub上に存在し、Pages設定可能な権限があるか確認する
2. サイト種別を決める
3. 公開URLを確定する

判断メモ:
- User/Organizationサイト: `https://<owner>.github.io/`
- Projectサイト: `https://<owner>.github.io/<repo>/`

### 2. 公開方式を選ぶ
1. 次の基準で方式を決める

選定基準:
- まず簡単に公開したい: `Deploy from a branch`
- ビルド工程が必要 (SSG/フレームワーク利用): `GitHub Actions`

### 3A. Deploy from a branch の場合
1. 公開したいファイルを `main` など対象ブランチのルートまたは `docs/` に配置する
2. GitHubのリポジトリ設定で Pages の Source を対象ブランチと対象フォルダに設定する
3. 反映完了まで待ち、公開URLへアクセスして確認する

完了条件:
- Pages設定でSourceが正しく保存されている
- 公開URLでトップページが表示される

### 3B. GitHub Actions の場合
1. Pages用のActionsワークフローを追加する
2. ビルド成果物をPagesへデプロイするジョブ構成にする
3. デフォルトブランチへのpushでワークフローが成功することを確認する
4. 公開URLで表示を確認する

完了条件:
- Actionsのデプロイワークフローが成功している
- 公開URLで期待コンテンツが表示される

### 4. Jekyllを使う場合 (必要時)
1. Jekyll利用を前提にディレクトリ構成と設定ファイルを準備する
2. テーマ・設定を反映してビルドまたはデプロイする
3. レイアウト崩れやリンク切れがないか確認する

### 5. カスタムドメインを使う場合 (必要時)
1. ドメインのDNS設定を行う
2. Pages設定でCustom domainを登録する
3. 証明書 (HTTPS) の有効化状態を確認する

完了条件:
- カスタムドメインでHTTPSアクセスできる
- 旧URLからの導線または期待動作が確認できる

### 6. 反映確認とトラブル切り分け
1. 404時: 公開元フォルダ、`index.html` の有無、公開URL形式を確認
2. 反映遅延時: Actions実行結果またはPagesデプロイ状態を確認
3. アセット不整合時: Projectサイトでのベースパス (`/<repo>/`) を確認

## 品質チェックリスト
- 公開方式の選定理由が説明できる
- 設定値 (branch/folder or workflow) が記録されている
- 公開URLで実表示確認済み
- 404/反映遅延時の確認ポイントを一巡済み
- (該当時) カスタムドメイン + HTTPS確認済み

## 公式ドキュメント
- GitHub Pages 全体: https://docs.github.com/ja/pages
- サイト作成: https://docs.github.com/ja/pages/getting-started-with-github-pages/creating-a-github-pages-site
- Jekyll 構築: https://docs.github.com/ja/pages/setting-up-a-github-pages-site-with-jekyll
- カスタムドメイン: https://docs.github.com/ja/pages/configuring-a-custom-domain-for-your-github-pages-site
