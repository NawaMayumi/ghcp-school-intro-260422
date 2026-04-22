# docs/ — 神山まるごと高専 紹介サイト (Jekyll source)

GitHub Pages の Source (`main` / `/docs`) として配信される Jekyll サイト。

## ローカル開発

```bash
cd docs
bundle install
bundle exec jekyll serve
```

ブラウザで `http://127.0.0.1:4000/ghcp-school-intro-260422/` を開く。

## ビルド確認のみ

```bash
cd docs
bundle exec jekyll build --strict_front_matter
```

成果物は `_site/` に出力される (git管理外)。

## 公開

`main` ブランチの `/docs` 配下への変更が GitHub Pages により自動ビルド・公開される。
公開 URL: `https://nawamayumi.github.io/ghcp-school-intro-260422/`
