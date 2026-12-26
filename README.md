# MomongaToshokan-manual
アプリ「ももんが図書館」の操作マニュアル（[Docusaurus](https://docusaurus.io/) 製）

## 手元で見る

Node.js 20 以上が必要です。

```bash
npm install
npm start
```

英語版を見るときは `npm start -- --locale en` です（開発サーバーは1言語ずつしか表示できません）。

## ファイルの場所

| 場所 | 中身 |
|---|---|
| `docs/` | 説明書の本文（日本語） |
| `src/pages/` | トップページ、プライバシーポリシー、サポート |
| `i18n/en/` | 英語版。本文の英訳は `i18n/en/docusaurus-plugin-content-docs/current/` に同じファイル名で置く（無いページは日本語のまま表示される） |
| `static/img/screenshots/` | スクリーンショット。撮影する画像は [SCREENSHOTS.md](SCREENSHOTS.md) を参照 |

## 公開

`main` に push すると GitHub Actions でビルドを確認します。
公開するときは次のようにします。

1. `docusaurus.config.ts` の `noIndex` を `false` にする。
2. リポジトリを public にする。
3. Settings > Pages の Source を「GitHub Actions」にする。
4. Settings > Secrets and variables > Actions > Variables に `DEPLOY_PAGES` = `true` を追加する。

公開先は https://momongamontyu.github.io/MomongaToshokan-manual/ です。
