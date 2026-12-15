# 引き出し：部品の目安と、点検の具体手法

強制ではなく、迷った時に開く引き出し。内容に合う物を使い、合わなければ発明する。

## 部品の目安（情報の形 → 部品）
- 状態（完了／注意／問題／進行中）→ 色つきの小さな印（チップ）に言葉のラベルを添える
- 数字の到達・割合 → 数字と横バー
- 量の配分（時間・割合の行き先）→ div の幅%で作る帯グラフ（SVGなしで軽く、崩れない）
- 大きな数字1つ → 数字カード（大きな数字＋短いラベル）
- 順序・流れ → 番号つきの段
- 比較 → 前→後の対比。表は短い2〜3列まで
- まとまった話題1つ → カード1枚（1カード1話題）
- 列挙（課題・原因・項目の一覧）→ 項目行の完全形で揃える: 名前＋状態や深刻度のバッジ＋効果や寄与（ゼロの時はゼロと明示）＋新規の印（前回から増えた物）。数が多くても同じ形で並べば追える

## チャット内HTMLの予備色と先頭画面
- チャットフレームは `--foreground` `--card` `--border` `--accent` `--muted-foreground` を注入するが、`file://` や別環境では未定義になり得る。**すべてのテーマ変数にフォールバックを付ける**（例: `var(--foreground, #1f2328)` / `var(--card, #f6f8fa)` / `var(--muted-foreground, #65676b)`）。予備色がないと透明背景や黒文字になり、コントラスト検証が実画面とずれる。
- H1 は結論の核だけにし、条件・例外は直後の lead へ移す。375pxで2行前後に収まるかをスクリーンショットで確認する。
- メタ情報は「日付・読み手」と「この資料で分かること」を2行に分ける。1行に密にすると、スマホで埋もれて読めない。
- 導入文に「A/B/D/Eのような記号は使いません」と書くだけでも、読者には記号が見える。**記号は導入文・本文・見出しのどこにも出さず、正式名称と一言説明で通す。**

## 値の選び方
色は場当たりの値ではなく、色相ごとの明度段階（パレットの段）から選び、文字はサイズと行間の階段から選ぶと、毎回違う物を作っても破綻しない。

## 幅の検証は数値で行う（Hermes側の実使用で確立）
スクリーンショットの見た目だけで「スマホで崩れている／いない」を判断しない。ヘッドレスブラウザの `--window-size=390,...` は、レイアウトのビューポートを390pxにせず、広いレイアウトを390pxで切り取ることがある。その場合、右端が切れて見えるが、実際は横スクロールが無い。

- 幅の検証は、CDPの `Emulation.setDeviceMetricsOverride` で幅390・`mobile=true` にしてから、`document.documentElement.scrollWidth === clientWidth` を確かめる。あわせて `getBoundingClientRect().right > innerWidth` の要素を列挙し、0件なら横溢れは無い。390pxで通っても320pxで崩れることがある。両方の幅で確かめる（390pxは余白が残るため、はみ出しが隠れる）
- Chrome MCP では `resize_page` がウィンドウ寸法を変えても `innerWidth` を変ええないことがある。実ビューポートで測る時は `emulate(pageId, viewport="375x812x1,mobile,touch")` を使い、検証後に `emulate(pageId)` で解除する。
- **chrome-devtools-win MCP の `take_screenshot` は、`filePath` が MCP の workspace root 外だと拒否される**（`Access denied: ... not within any of the configured workspace roots`）。その時は `filePath` を省いて呼ぶと `MEDIA:<local path>` が返るので、そのパスを vision で見る。`emulate` した viewport のまま撮れる。
- **`file://` を開けない経路しか無い時は、置き場所をローカルサーバーで配信して開く。** Playwright MCP は `file:` を拒否する（`Access to "file:" protocol is blocked`）。成果物のあるディレクトリで `python -m http.server 8765 --bind 127.0.0.1` をバックグラウンド起動し、`browser_navigate` で `http://127.0.0.1:8765/<percent-encoded ファイル名>` を開く。日本語ファイル名は percent-encode が要る。**`browser_resize` は `setViewportSize` なので 375px まで落とせる**（Chrome MCP の `resize_page` の下限約500px と違う）。点検が終わったらサーバーを止める。
- 画像の下端切れは「ページが縦に長い」だけ。横溢れと混同しない
- 画面の確認は数値を主、画像を従にする。まず `scrollWidth/clientWidth` と `getBoundingClientRect().right > innerWidth` の件数を見る。画像で見る時は、全長を1枚にせず、幅500px程度に縮小するかセクションごとに切る。全長画像は解析がタイムアウトしやすい

## 表をスマホで崩さない
- 4列以上の表は、スマホ幅でフォントを縮めず、1行＝1カードに積む。ヘッダ行を隠し、各セルに `data-label` を付け、`td::before{content:attr(data-label)}` で項目名を出す。`data-label` はヘッダ行の文字列から小さなスクリプトで注入すると、列名の二重管理を避けられる
- 3列の表でも、セルが3行以上に折れるなら表をやめる。390pxでは列幅が足りず、語の途中で折れて列の対応が追えなくなる。1項目＝「太字の項目名＋理由＋置き場所」の箇条書きにするか、2列に減らす。判断は列数ではなく、実際のセルの行数で行う

## 狭い幅・見出しの改行・コントラスト
- 横並びの番号・アイコン＋文章は、文章側に `min-width:0` を付ける。flexの子は既定の `min-width:auto` のため、長い日本語が縮まず、320pxでカードの外へはみ出す。`flex:1 1 auto;min-width:0` を文章側に置く
- 見出しは `text-wrap:balance` だけでは意味の切れ目で改行されない。キーワード句を `<span class="nw">{white-space:nowrap}</span>` で囲み、改行候補を句の境界に寄せる。箇条書きでは括弧書きを文末へ移す。行頭に助詞だけが残る形を避ける
- 本文の語中折れは `word-break:auto-phrase` で減らす。使う前に `CSS.supports('word-break','auto-phrase')` が true かを確かめる。未対応ブラウザでは通常の折り返しに戻るので、対応していれば `body,p,li,td,th,h1,h2,h3{word-break:auto-phrase}` を1行足す
- 状態チップは淡い背景×同系の濃い文字にする。淡い背景に白文字はコントラストが足りない。色だけで意味を運ばず、必ずラベル文字を添える
- コントラストは目で見ず、計算で確かめる。`getComputedStyle` で文字色と背景色を取り、WCAG比（相対輝度の式）を出して 4.5未満を不合格にする。淡い背景のチップは 4.4 のような「目視では気づかない不合格」を出しやすく、画像を見ても判断できない。色を一段濃くするだけで 5.2 程度まで上がる。画像で確認できない環境でも、この計算だけは必ず通る（目視の代替になる）

## 直したのに数値が変わらない時は、詳細度を疑う

**コントラストの修正が反映されない最も多い原因は、より詳細度の高いセレクタによる上書き。** ソース上で色を変えても、`.opt-no{background:A}` の下に `.opt.reco .opt-no{background:B}` があると、推奨カードの分だけ B のまま残る。

- 手順: 修正したら**再読込して計算値を再取得**する。同じ不合格値（例: 3.95）がそのまま出たら、ソースではなく**適用されている規則**を見る。`getComputedStyle(el).backgroundColor` の実値が期待と違う＝上書きされている。
- 原因の特定: 開発者ツールの Computed でなく、**同じプロパティを宣言しているセレクタをソース全体から列挙**する（`grep` でプロパティ名を探す）。色を1か所で変えたつもりでも、派生クラスが別の値を持っていることがある。
- 対処: 上書きしている側も同じ新しい値に揃える。片方だけ直すと、その状態の要素だけが取り残される。
- これは色に限らない。`font-size` `padding` `width` でも同じ形で起きる。**「直したのに変わらない」は、直っていないのではなく、別の規則が勝っている。**

## 横溢れの判定は、スクロールコンテナの中を除外する

`getBoundingClientRect().right > innerWidth` で溢れ要素を列挙すると、**`overflow-x:auto` のラッパーの中にある広い子要素も「溢れ」として上がる**。これは仕様どおりの横スクロールであり、ページ全体の横溢れではない。

- まず `document.documentElement.scrollWidth` と `innerWidth` を比べて**ページ全体**の溢れを判定する。これが一致していれば、ページは横に溢れていない。
- 溢れ要素を列挙する時は、**祖先に `overflow-x: auto|scroll` を持つ要素を除く**。残ったものだけが本物の欠陥。
- ただし、**判断資料で表を横スクロールさせるのは体验として劣る**。`table{min-width:560px}` のような固定最小幅が原因なら、メディアクエリで `min-width:0` にし、`th{white-space:normal}` とセル内折返しを許可して、幅に収める方を選ぶ。横スクロールは最後の手段。

## 採点の観点（別の実行に採点させる時）
coherence（話が一貫しているか）／originality for this topic（この内容ならではの形か）／function for the reader's decision（読み手の判断に役立つか）／craft（描画の欠陥が残っていないか）の4点。

## GistでHTMLを渡す（HTMLを画面として開かせたい時）

- **GitHub Gist のページはHTMLファイルを画面として表示しない**（仕様でコード表示になる。raw は `text/plain`）。「GistのURLを開いた瞬間にHTMLの画面」はGistでは作れない。そう頼まれたら、まず1行で「Gistではできない」と伝え、代替（同じGistのHTMLを画面として開ける下のURL、または GitHub Pages）を示す。
- 同じGistのHTMLを画面で開く: raw HTML のURLを `https://htmlpreview.github.io/?<raw_url>` で包む（実測で描画・h1取得を確認）。渡す前にそのURLをブラウザで開き、`document.querySelector('h1')` が資料の見出しになることを確かめる。
- 作成: `gh gist create --desc "..." a.md b.html`（secretで作られる）。raw URL: `gh api gists/<id> --jq '.files | to_entries[] | [.key, .value.raw_url] | @tsv'`。
- 更新: `gh gist edit <id> --filename <gist内のファイル名> <ローカルのファイル>`。**更新すると raw URL のハッシュが変わる**ので、htmlpreview のURLは新しい raw URL で作り直す。
- `gh gist create` が HTTP 500（空ボディ）を返した時は、数秒おいて再試行すると通った（GitHub側の一時的な失敗）。続く時は `gh api` で HTTP ヘッダを見てから判断する。
