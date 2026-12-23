# Virtual Village の遊び方

https://town-guide.vvil.jp/

FiveM サーバー「Virtual Village」の、遊ぶ人向けマニュアルです。`public/index.html` の1ページだけの静的サイトで、ビルドは要りません。

- 直すとき: `public/index.html` を編集して `main` に push すると、Cloudflare Workers が自動で公開します
- 手元で見るとき: `public/index.html` をブラウザで開きます

## 参加申し込みフォーム

`form/create-form.gs` を Google Apps Script に貼り付けて `createForm` を実行すると、申し込み用の Google フォームができます。

## Cloudflare の設定

Workers の静的アセットとして公開しています（設定は `wrangler.toml`）。

| 項目 | 値 |
| --- | --- |
| 本番ブランチ | `main` |
| ビルドコマンド | （空） |
| デプロイコマンド | `npx wrangler deploy` |
