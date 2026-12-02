# Tarama-Trip

宮古・多良間島 2泊3日の旅。HTML/CSS/JavaScriptで動く、スマートフォン対応の旅のしおりです。

## ローカル確認

このディレクトリで `python3 -m http.server 8018` を実行し、http://localhost:8018 を開きます。index.htmlを直接開いても閲覧できます。

## GitHub Pagesへの公開

1. daurora-netアカウントに公開リポジトリ `Tarama-Trip` を作成。
2. index.html、style.css、script.js、details-data.js、credits.html、assetsディレクトリを同じ構成でアップロード。
3. リポジトリの Settings → Pages → Build and deployment で Deploy from a branch を選択。
4. mainブランチの / (root) を選び Save。
5. 公開URL: https://daurora-net.github.io/Tarama-Trip/

相対パスを使っているため、プロジェクトのサブディレクトリでも動作します。ビルド・外部ライブラリは不要です。

## 公開前の確認

- PDF記載の日付と曜日に不一致があるため曜日は省略しています。旅程の日付を確認してください。
- 時刻・料金・予約状況・運航状況は未検証です。
- 写真はPDFから切り出したイメージ画像です。実際の訪問先の写真ではありません。画像出典はcredits.htmlを参照。公開利用の権利確認または利用可能な写真への差し替えを行ってください。

リポジトリ: https://github.com/daurora-net/Tarama-Trip

サイト: https://daurora-net.github.io/Tarama-Trip/

## 日別切り替え

左中央の1・2・3タブで日別に切り替えます。各日は1画面構成です。上下矢印キーでも操作できます。URLの #day1〜#day3 で直接指定できます。旅のメモはヘッダーのボタンから開きます。

## 詳細旅程

各日の4項目をクリックすると、詳細モーダルが開きます。ユーザー提供の36行の旅程は details-data.js で管理します。詳細部分のみスクロールでき、元の日別画面と選択日は維持されます。Escキー、閉じるボタン、背景クリックで閉じられます。

## ルート地図

詳細表の上に12種類のSVGイラスト地図を表示します。地図幅はPCでモーダル内幅の約40%、スマートフォンではラベルの読みやすさを優先して90%です。主要な移動区間は地図幅の約半分の長さを基準に描いています。地図は位置関係を伝える概略図で、道順案内には使用しません。assets/maps/も公開対象に含めてください。
