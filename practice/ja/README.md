# Google フォトの Takeout を家族で整理する

**二人とも「夏休み」というアルバムを持っています。どちらにも「夕日.jpg」があります。同じ写真でしょうか？**

| ハルの「夏休み」 | ソラの「夏休み」 |
|:---:|:---:|
| <img src="../result/sunset.jpg" width="275" alt="海に浮かぶ小さな帆船と夕日" /><br/>`夕日.jpg` | <img src="../result/sunset.jpg" width="275" alt="ハルと同じ海の夕日" /><br/>`帰り道.jpg` |
| <img src="../result/village.jpg" width="275" alt="海を見下ろす港町" /><br/>`港町.jpg` | <img src="../result/mountain.jpg" width="275" alt="湖の向こうに見える山" /><br/>`夕日.jpg` |

二人の「夕日.jpg」は海と山の写真です。同じなのは、ハルの「夕日.jpg」とソラの「帰り道.jpg」。AlbumPorter は中身が同じファイルをまとめて保管し、二人にそれぞれの写真とアルバムを渡せます。撮り直した写真や加工した画像は別に残ります。

[英語画面で開く](https://maxhan7.github.io/albumporter/#en)　·　[練習用 ZIP をダウンロード（約 435 KiB）](https://raw.githubusercontent.com/MaxHan7/albumporter/main/practice/ja/AlbumPorter-JP.zip)　·　[SHA-256](SHA256SUMS.txt)

無料ベータ版です。Windows の Chrome と Edge で試しました。画面は英語と中国語に対応しています。写真はパソコンのブラウザ内で処理します。練習に使う 5 枚はすべて AI で生成した画像です。個人の写真や Google へのログインは必要ありません。

## 三つの ZIP を読み込む

1. **AlbumPorter-JP.zip** だけを展開します。A の中に二つ、B の中に一つある ZIP はそのまま残します。
2. 新しいタブでアプリを開き、**Import ZIPs** を押します。名前に `ハル` と入力し、A の ZIP を二つとも選びます。**In memory** のまま **Organize** を押すと、最初の見本が練習用の写真に切り替わります。
3. もう一度 **Import ZIPs** を押し、**New source** を選びます。`ソラ` と入力し、B の ZIP を選んで **Organize** を押します。

ハルの 2 番目の ZIP を後から読み込む場合は **Continue with ハル** を選びます。分割ファイルを追加するときは同じ名前を使い、別のアカウントを追加するときだけ名前を変えます。

![取り込み後の画面。ハルだけが 2 枚、共通が 1 枚、ソラだけが 2 枚。同じ名前のアルバムが二つ並ぶ](overview.png)

図の真ん中の **1** が、二人に共通する海の写真です。二人合わせて **5 originals** です。上の表には出てこないテントは「ロックされたフォルダ」、ねこは「ゴミ箱」にあります。**Import log** で除外対象の件数を確認できます。図の容量と割合はこの練習用データでの結果です。

## 二人に渡す写真を確認する

1. **Export a copy** を押し、**Personal copy** でハルを選びます。**Review photos** を押すと、海と港町の 2 枚が見えます。オレンジ色の欄のチェックは外したままにします。
2. **Export ZIP** で保存します。**Verify now** を押し、今保存した ZIP を指定します。**Files match the index** と表示されたら、写真と一覧が一致しています。宛先と中身もご自身で確認してください。
3. ソラの分も同じ手順で作ります。今度は海と山の 2 枚です。個人用 ZIP を新しいフォルダに展開し、`Gallery.html` を開きます。検索欄に「夕日」と入れると、ソラのアルバムでは山の写真だけが残ります。

<img src="review.png" width="460" alt="ソラの個人用コピーを確認する画面。選択した 2 枚は帰り道.jpg と夕日.jpg" />

**日付も見てみましょう。** 個人用 ZIP の `Albums.json` で、ハルの「夕日.jpg」には `2025-08-03` が入っています。ソラの「帰り道.jpg」には撮影日のデータを付けていません。同じ写真でも、ハルの撮影日をソラの一覧に書き込むことはありません。元画像の EXIF も書き換えません。

## 自分の写真を使う前に

- [Google データ エクスポートの手順](https://support.google.com/accounts/answer/3024190?hl=ja)を確認して、アカウントごとに ZIP を用意します。分割された ZIP の総数を控えておくと、[番号の抜け](https://maxhan7.github.io/albumporter/takeout-zip-check.html#en)を確認できます。[空き容量の計算](https://albumporter.golden-teal-7070.chatgpt.site/takeout-disk-space#en)も英語で利用できます。
- **In memory** は一時的な練習用です。ページを再読み込みすると消えます。実際の写真は少量から試し、**Save to a folder** で新しい空のフォルダに保存してください。アカウント間で写真を転送する機能はありません。元の ZIP と別のバックアップも残してください。
- **Whole library** には二人のデータや非公開の写真も含まれます。暗号化されていません。家族に渡すのは確認済みの **Personal copy** です。除外はフォルダ名に基づきます。同じ写真が通常のフォルダにあると、そちらのコピーは残ります。[位置情報](https://support.google.com/photos/answer/6153599?hl=ja)も元画像に残ることがあります。

[練習用データで問題を報告する（英語、公開）](https://github.com/MaxHan7/albumporter/issues/new/choose)　·　[3 問のアンケート（英語、任意）](https://albumporter.golden-teal-7070.chatgpt.site/?src=github&lang=en#feedback)　·　[English](../../README.md)　·　[中文](../../README.zh-CN.md)

公開の投稿には、ご自身の写真、ZIP、実際のファイル名やアカウント情報を載せないでください。アンケートの 19 米ドルは将来の買い切り価格の候補です。予約や支払いは発生しません。
