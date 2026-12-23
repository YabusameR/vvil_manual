# Virtual Village の遊び方

https://town-guide.vvil.jp/

FiveM サーバー「Virtual Village」の、遊ぶ人向けマニュアルです。`public/index.html` の1ページだけの静的サイトで、ビルドは要りません。

- 直すとき: `public/index.html` を編集して `main` に push すると、Cloudflare Pages が自動で公開します
- 手元で見るとき: `public/index.html` をブラウザで開きます

## Cloudflare Pages の設定

| 項目 | 値 |
| --- | --- |
| 本番ブランチ | `main` |
| フレームワーク プリセット | なし |
| ビルドコマンド | （空） |
| ビルド出力ディレクトリ | `public` |
