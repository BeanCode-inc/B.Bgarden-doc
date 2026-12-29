# B.Bgarden フリースクール ご案内資料

`index.html` をブラウザで開くと見られます。パソコンでは矢印キー、スマホの横向きでは左右のスワイプでページが進みます。スマホの縦向きでは、縦に読む形に変わります。

## キャンペーン欄を変えるとき（19ページ）

1. `index.html` の上のほうにある「キャンペーン欄の設定」を書き換える
   - `show`：`true` で表示、`false` で非表示
   - `until`：この日を過ぎると、Webページでは自動で消える
   - `label`、`title`、`detail`、`note`：表示する文章
2. PDFを出し直す：`node make-pdf.js`（Node.js と Playwright が必要。Claude に頼んでもよい）

PDFは自動では変わりません。期限が過ぎたら、必ず出し直してください。

## 書体

Noto Sans JP、Jost（どちらも SIL Open Font License。`fonts/` にライセンスを同梱）
