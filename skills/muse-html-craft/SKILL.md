---
name: muse-html-craft
description: 分かりやすいHTML資料・報告・説明ページを作る手順書（SOP形式）。要点だけを固定し、構成・色使い・部品は毎回の創意工夫に委ねる設計。要点の出典は読み手（俊介）自身の確定した発言と、MuseのHTML成果物の実測。HTMLで資料を作る時、報告・承認・調査結果・比較・進捗を「読んで判断できる」1枚にまとめたい時は、明示されなくてもこのスキルを使う。Hermesなど他のエージェント環境でも単体で読める。
---

# Muse HTML Craft — 分かりやすいHTML資料を作る手順（v3）

## Overview

この手順書の設計は1つだけ：**要点は少数に固定し、それ以外は毎回の創意工夫に委ねる。** 規則を増やすほど様式への適合が目的化し、かえって読みにくくなることが実測で分かっている（基準を固定した時期に、カード数や色数が様式側に寄って密度が上がった）。読み手本人も「デザインは固定しない。固定するのは読みの順序と言葉の平易さだけ」（2026-11-21）、「無駄なルールを作らずに創意工夫させる。要点は抑える」（2026-11-25）と確定している。だからこの手順書は、要点を MUST として少数だけ置き、型・数値・手法は「引き出し」（references/）に分けて強制しない。

要点は9つある。出典は読み手の発言（一次資料）と実測の不変条件だけに限る。

1. **読み手と判断を先に固定する**（誰が・読んで何を決めるか。決める物が無い資料では、読後に何が分かればよいか）
2. **読みの順序**：読み物・判断資料は「頼んだこと→分かったこと→それで何が変わるか→決めること」（2026-11-20 本人固定）。一番上の見出しは結論の文にし、見出し自体に数字と結論を入れて、見出しだけで話が追えるようにする
3. **目の前の情報で判断できる書き方**：読み手は設計全体を頭に持っていない前提で、いつ・どの場面で・誰が・何に対しての話かを具体で書く。内部の名前（ファイル名・決定ID・段数・記号）を説明の代わりに使わず、初出で要素を列挙し普通の言葉に置く。対象を記号や番号だけで指さない。数を数えた通称（「13項目」「10ブロック」など）を主語や見出しにせず、呼ぶ時は中身の名前で呼ぶ（「対象条件を並べたブロック」）。2つの物の関係を聞かれたら、言葉を1つずつ定義するのではなく「材料 → 決める物 → その中身」のような順序・階層の1枚で示す。抽象的な範囲の説明より、実例1つで実際の動きを示す
4. **自分の結論と、読み手の決定を分ける**：著者の結論は著者のものとして言う。決めるページでは「何を決めるか／決めると何が変わるか・決めないと何が起きるか／なぜこの進め方・順序か」をセットで書き、決める物は「今すぐ決められる／事実や誰かの答えが先／運用が始まらないと分からない」に仕分けし、まだ決めない物は理由つきで別に置く。前提で答えが決まっている選択肢は、聞かずに推奨と理由を書く。決めた後に続く段取り（導入・接続・次の作業）まで書く
5. **出典に辿れない数字や事実を書かない**：未確認・0件・できなかった物は、理由つきで最後にまとめる。未完成を完成と見せない
6. **長い段落を持たない**：実測で良い物の不変条件（200字超の段落が0件）。区切りを細かくし、余白とカードを話題の境界にする
7. **覚える対応は3つまで**：色だけで意味を運び、読み手が覚えていないと読めない対応は3つまで。それ以外（ラベル付きの色分けの数と色、デザインとしての色、構成）は自由（2026-11-25 本人確定形）
8. **出す前に、引く改善を1回通す**：初稿は判断に要らない物を持ち込む。削るのが改善の主作業（実測では本文量がほぼ半分になった版が評価された）。事実・数字・未決の物は削らない
9. **描画と数値で点検してから出し、検証の申告を添える**：何を描画し、何を数値で確かめ、何が未確認かを届けに書く。点検していない物は、点検した物として出さない

**自由の範囲も明記する**：様式のジャンル（診断書・比較表・判断メモ・特集など現実の文書の形）、配色、部品の発明、構成の組み替えは、内容に合わせて毎回作る。前回と同じ見た目・同じ順序が続くのは、内容ではなく習慣で作っている兆候である。見本は `references/exemplars/`（読み手が「色使い、構成、デザインが工夫されて構築されてる」と評価した2026-11-21の時間分析レポート2件）。実測の詳細は `references/self-analysis.md`。

分業についての前提：製品側では「ブリーフを書く側」と「実装する側」が分かれていることが品質の一因だった。一体で使う環境（Hermesなど）では、手順1でブリーフを文章として固定してから実装に入る往復で、その分業を代替する。

限界：この手順が再現するのは要点と点検までで、書き手のモデル自体の力は移らない。下限は上がるが上限は書き手に依存する。効き目の測り方は末尾の「検証の方法」に従う。

## 使わない場面（他の道具が合う時）

- 成約・申込みのための販売ページ（LP）を作る時 → LP設計のスキル（landing-page-design など）を使う。こちらは理解と判断のための資料専用である
- 状況や残りを言葉で確認したい時、または「テキストでいい」と言われた時 → HTMLを作らない。要点をテキストで答える。HTMLは求められた時（「資料にして」「HTMLで」「/muse-html-craft」）だけ作る。説明の既定はテキストである
- 仕組みや計画の図解・確認シートそのものが目的の時 → visual-explainer、型どおりの構成図・フロー図は archify を使う。こちらはその下敷きの作り方として併用できる
- 質問への答えを返す形式だけが要る時 → answer-me-with-html を使う
- 実画面の写真＋解説のスライドを求められた時 → show-screen の手順を使う
- 生の数表・帳票そのものが成果物の時 → 表計算や文書の道具で作る。こちらは「読んで判断する」資料のための手順である

## Parameters

- **source_material** (required): 資料の材料。調査結果、作業記録、数字、判断材料など、本文の根拠になるもの一式
- **reader** (required): 読み手は誰か。その人が普段読む言語も含む
- **decision** (required): 読んだ後に読み手が決めること。決めることが無い資料では、読後に何が分かればよいか
- **detail_material** (optional): 完全版・網羅版として残すべき詳細。人間用の要約とは分けて届けるための材料
- **output_path** (optional): 成果HTMLの置き場所。指定が無ければ作業領域の適切な場所に置き、場所を報告する
- **language** (optional, default: "読み手の普段の言語"): ページの言語

**Constraints for parameter acquisition:**
- reader と decision は、会話の文脈から明らかなら推測してよい（because: 分かっていることを聞き直すのは読み手の負担になる）。推測した値は成果物の冒頭に書いて、ずれが見えるようにする
- 材料が足りず reader と decision の1行が書けない時は、作り始めない。材料の不足か、話題が2つ混ざっているので、分けるか不足を名前で示す

## Steps

### 1. 読み手と判断を固定し、ブリーフを書く
source_material を読む前に、reader と decision を1行で書く。続けて、本文の骨子（何を・どの順で・決めることは何か）を文章のブリーフとして固定してから実装に入る。この1行とブリーフはページ先頭の説明にもなる（「何の・いつの資料か／読むと何が分かるか」）。

**Constraints:**
- You MUST fix reader and decision in one line before writing any HTML, because every later choice (structure, length, emphasis) depends on it
- You SHOULD write the brief as text before building, because fixing content and structure in words first reproduces the brief-then-build division that made the reference implementations good, even when one agent does both parts
- You MAY split one request into two pages when decision differs between them
- When the user asks for a rebuild, start from a blank draft. Do not carry over the old page's panels, wording, recommendations, or ordering; derive the new outline from the current request and decision. Old pages may be consulted as evidence, but must not become the template for the new page.
- When the user says "全体を整理して" after a long investigation, do not summarize only the latest fragment. Rebuild the whole flow: starting question → premises that were overturned → verified facts → relationship to the business or product → keyword choice or next decision. When the user asks for detail, keep the conditions, exceptions, and concrete examples instead of compressing everything into a short conclusion.
- Before integrating research into a deliverable, read the canon (the vault's 正本 for the topic) and the session's earlier deliverables, not only the latest research reports — integrating without them reproduces a structure the earlier design already replaced. Open the page with your interpretation of the user's questions: quote them verbatim, state "I understood this as X" in one paragraph, and invite correction there before the body — a misread premise costs a full rebuild later.

出口: reader と decision の1行と、本文の骨子（ブリーフ）が文章で書けていること。

### 2. 構成を決める（見出しを先に）
見出しの並びだけを先に作る。CSSはまだ書かない。

- 読み物・判断資料（報告・調査結果・意思決定）の順序は固定：頼んだこと／分かったこと／それで何が変わるか／決めること（決める物が無い時は最後が「次の一歩」）
- **調査・検証の結果を報告する時は、順序に1段挿入する**：頼んだこと → **前提が覆った点** → 分かったこと → それで何が変わるか → 決めること。
  - 理由: 読み手が最も知りたいのは「自分が信じていたことのどこが違ったか」。新しい事実より先にこれを置かないと、読み手は古い前提のまま本文を読み、判断を誤る。
  - 各項目は **「私が言っていたこと／調べて分かったこと」の2列対比**で置く。片方だけ書くと「最初からそう言っていた」と読まれる。
  - **「変わったこと」と「変わらなかったこと」を必ず両方書く。** 変わらなかったことを書かないと、読み手は「訂正があった＝結論も全部怪しい」と読み、確定済みの決定を蒸し返す。変わらないならその理由を1行添えて言い切る。
  - 覆った点が複数ある時は、**事業判断を変えうるものを先頭**に置く。
- 読み手が「分からない」「ふわふわしている」と言っている時は、**抽象語を具体の数字と主体に置き換える**。「誰が・いつ・いくら払うか」の形に落ちない項目は、まだ書けていない項目である。
- それ以外の文書（活動報告、進め方・計画、検査結果、承認ページ）の型の例は `references/patterns.md` にある。出発点として使い、内容に合わなければ組み替えてよい
- **原文を全部見たいと言われたら** `references/patterns.md` の「チャット内の変更内容確認資料」を使う。全文を要約で置き換えず、ファイルごとの開閉式 `<details>` に原文を入れる。
- 「これ決まってるの？」「本当に進んでるのか」と聞かれたら `references/patterns.md` の「状態の仕分けページ」を使う。**決まった／案のまま／撤回／未確認の4つを別の表に分け、各数字に状態の語を付ける**のが骨格で、数字だけを並べると「決まった数字」と読まれる
- **「あと何が残っているか／次に何か」と聞かれたら、成果物の実ブロックに錨を下ろした「残りの地図」を作る。** 段・ID・集計名だけの一覧は失敗形で、読み手は「抽象化されすぎて分からない」と返す。順序は、①判断の段のどこか ②使った視点／使っていない視点 ③成果物の上から順のブロック表（実物の見出し語＋今の文＋状態） ④次の各項目を「今→変える→なぜ→誰→合格」のカード ⑤判断は別枠 ⑥前回の誤りの訂正。型とテンプレートは `references/remaining-work-map.md`。
- **戦略・計画・選択肢を並べた資料は、冒頭に必ず「決定済みはここだけ、残りは案」の表を置く。** 提案書は、書き方次第で「もう決まったこと」として読まれる（実測: 戦略文書を本人が「決定したかのように押されてる、全然決定してない」と指摘）。**決定の表記は「本人が明示したものだけ」に限定し、推奨は「私の推奨」と書く。** AIの推奨を決定と同じ見た目で置かない。
- **状態の欄に「済」と書けるのは、AIが作業した事実（読んだ・集計した・調べた）だけ。** 整理・仕分け・判定のように本人の承認が要る物は「案・未承認」と書き、「決まった」は本人が明示した時にだけ使う（実測: 案を書いただけの2項目を「済」と表に書いて出し、「誰が済って決めたんですか。勝手に決まったことにしないでください」と返り、資料ごと作り直しになった）。**状態は「本人が決めた／私の案・未承認／AIが作業した事実／未着手」の4つに分ける**と、どこまでが事実でどこからが案かが表だけで読める。ノートの見出しに「本人定義で確定」と書くのも同じ違反で、本人の発言1点とAIの肉付けを混ぜた物は「本人発言＋AIの案（未承認）」と書く。
- **本人が自分の分類（「大きく分けると3つになるんじゃないかな」）を出した時は、その分類を土台にする。** 自分の分類に置き換えない。足りない物があれば「抜けているのは1つだけ」と名前を挙げ、なぜ抜けていたかを1文で書く（実測: 本人の3分類に対して別の5段を出すと、どちらが正か読めなくなる）。「他にあるかな？」は、答えを1つに絞って返す問いである。
- **「やる／やらない」の判定表は、理由をコストで書く**（管理・設計・時間・労力。作った後に毎回かかるのが管理コスト、作る時に一度かかるのが設計コスト）。**「仕組みを作る」と「そのことを考える時間を確保する」を別の解決として並べる。** 回し続ける物（記録・習慣・ルール）は、仕組みを新設する前に既存のルーティーンへ載せられないかを先に見る（実測: 28件のうち新しく仕組みを作るのは図解2件だけで、残りは既存の時間で足りた）。
- **商品・商材を並べる資料は、各項目に「誰が・いつ・なぜ払うか・発注する構造があるか」をセットで書く。** 名前・価格・弱点のリストは答えにならない（実測: 商材5件を並べた資料を「発注するメリット・構造が重要なのに説明と理屈がない」と差し戻された）。価格は、本人が「これはBtoC向け」と言ったらBtoBの比較から外し、BtoB価格が未決定なら出さない。
- **一覧・棚卸し・判定表では、分類軸を抽象的な動詞（「設計する」「決定する」「運用する」）にしない。** 読み手が知りたいのは「机の前に座って何をするか」で、動詞の分類は中身を隠す（実測: この分類で出したら「抽象化されすぎてて何をやることなのか分からない」と返り、作り直しになった）。分類は「受付の段取りと責任の線を引く」「人に見せる物を作る」のような行為の単位にし、各項目に **①前の分析で使った名前が何を指すか（元の文脈・出所・当時の意図）②具体的に何をするか ③私の意見** の3点をセットで置く。名前だけを並べた表は読み手が判定できない。
- **「やることの種類をまとめたい」「全体を把握したい」と言われたら、直近の一部ではなく今回の依頼全体を並べる。** 直近の話題（例: ある論点の下位項目だけ）に絞ると「それは全体ではない」と差し戻される。把握する→ルールを決める→仕分ける→決める→片付ける、のような段に切り、各段の項目と済／未を付けて、話題の位置を全体の中で示す。
- **「入れない」と判定する基準を「誰の専門仕事か」にしない。** 取次・仲介の事業が「建築士の仕事だから入れない」と除外するのは自分の定義との矛盾（実測: 本人が「どっちみち建築士に仕事を流すんだから商材として入っても変わらない」と指摘）。基準は「取次・送客として入れるか」「資格・制度の線で入れないか」の2つだけ。
- **訂正の報告は事業含意で終わらせる。** 前提が覆った点を並べるだけだと「で、事業にどう効くの？」が残る（実測: 「直感は当たってました」で終わった報告を「じゃあ何なのか、事業にどうしたがんのかをちゃんと教えて」と指摘）。各訂正の後に「だから何を変えるか」を1行ずつ付ける。
- **外部の相手に仕事を頼む依頼書・指示書は** `references/patterns.md` の「外部の相手に渡す依頼書・指示書（brief）」を使う。依頼主の原文を引用して方向を伝え、AIが作った「現状の整理」表や、頼んでいない確認チェックリストを足さない。

**Constraints:**
- You MUST write the heading outline before any CSS, because structure decided after styling tends to follow the styling instead of the content
- The first heading (H1) SHOULD be the conclusion sentence itself rather than a topic title, because the reader decides whether to read on from that one line
- Keep H1 short enough to fit roughly two lines on a 375px screen. Move conditions and exceptions to the lead; a long H1 consumes the first screen and hides the conclusion.
- Headings SHOULD carry the numbers and findings themselves, so the story is followable from headings alone, because the reader skims by headings before reading any body text
- You MUST NOT refer to a subject only by a symbol or number (such as "A" or "No.1"), because a reader who does not hold the whole picture cannot trace what it means. Do not use letter codes such as A/B/D/E even in explanatory prose; write the full name plus a one-clause explanation every time.
- You MAY invent a different outline when the content calls for it; the patterns are starting points, not templates

出口: 見出しの並びだけが先に決まっていて、CSSがまだ無いこと。一番上の見出しが結論の文になっていること。

### 3. 文を書く（要点3・4・5）
- 読み手の言語で書く
- **日本語で書く時、中国語簡体字と英単語が混入しやすい**（生成時の癖。実測: 建設→建设・主に→mostly）。書き上げたら該当文字を文字列で走査して直す。描画やコントラストの点検では見えないので、手順6の前にこの走査を済ませる
- いつ・どの場面で・誰が・何に対しての話かを具体で書く。名前や決定事項には、その場で何のことか分かる説明を添える。内部の名前（ファイル名・ノート名・決定ID・段数・記号）は説明の代わりに使わない。数えた集合（7状態・5型など）は、名前だけで済ませず要素を初出で列挙する。集計名（「13項目」「10ブロック」）は初出で中身の名前を添え、以後も集計名だけで指さない
- **日本語の文中に英語の専門用語を混ぜない。** 「サブセット」「ブロード」「ジャーニー」「ヘッド」などは、読み手が意味を知らない場合はただのノイズになる。一般的な日本語に置き換え、置き換えられない語は初出で1文説明する。
- **制度・証明書の説明は、書類名の列挙だけで終わらせない。** 「誰が／何を／どうやって／どこに記載／有効期限／費用・期間」をセットで書く。特に「どう証明する？」には、計算・測定・現地調査・書類審査の工程と記載箇所まで答える。
- 自分の結論は著者の結論として言い、読み手の決定と混ぜない。結論だけでなく、選ばなかった選択肢・途中で得た気づき・示唆も残す（2026-10-27 本人の確定：成果物には結論だけでなく選択肢・気づき・示唆も出す）
- 決めるページでは、決める物のセット（何を決めるか／決めると変わること・決めないと起きること／なぜこの進め方・順序か）を揃え、決められる順に仕分けし、まだ決めない物を理由つきで別に置く。前提で答えが決まっている物は聞かず、推奨と理由を書く。決めた後に続く段取りまで書く
- 未確認・0件・できなかった物は理由つきで最後にまとめる
- **数だけが決まっていて中身が記録に無い時は、創作したことを創作と書く。** 「13項目」「10ブロック」のような数だけの決定は、集合の実体が存在しないことがある。中身を骨格・一次資料から組み立てて案にするのはよいが、**「数に合わせて作った面がある」「その数に根拠はない」を同じ節に1文で置く**。黙って特らしい項目を並べると、次のセッションが「決定済みの中身」として使う。数を先に置かずに、足りている数（例: 実測の対象条件7つ）で足りるならその数を推す

**Constraints:**
- You MUST write in the reader's language, because a different language multiplies the cost of every paragraph
- You MUST state your own conclusion as the author's, visibly separate from the reader's decision, because mixing the two makes the reader decide on a premise they did not choose
- For a page that asks for a decision, You MUST include as a set: what is being asked / what changes if decided and what happens if not decided / why this approach and order, because a decision made without consequences visible tends to be re-opened later
- You MUST NOT state a number or fact that does not trace back to source_material, because a single invented figure quietly destroys trust in every other figure on the page
- You SHOULD show one concrete example rather than describing an abstract range, because one real case shows the actual behavior
- You SHOULD include, alongside the conclusion, the options not chosen and the observations and implications found along the way, because the reader's next decision often starts from what was set aside
- 完了報告では、結論と同じブロックに未実施の件数と具体を再掲する。本文の後半だけに書くと、見出しと結論だけ読む人へ未完了が伝わらない。
- Paragraphs SHOULD stay within 2-3 sentences; split longer explanations into lists, because long paragraphs are the measured marker of the unreadable tail

出口: 決めるページでは決める物のセットが揃い、未確認・0件が理由つきで最後に寄っていること。

### 4. 見た目を文書ごとに作る（自由＋色の制限1つ）
出発点の土台は `assets/starter.html`（実測で安定していた人間工学の床：行間1.7〜1.8、読み幅720〜920px、カードの角丸10〜12px、日本語フォント含む端末標準フォント）。床は土台として使い、見た目は文書ごとに作る。

- 作り込みの量は文書で違う。判断資料は色と部品を絞り白地寄りに（決める速さが価値）。分析レポートは作り込みが厚くてよい（読む楽しさと発見のしやすさが価値）。どちらの様式でも、文章の規律（手順3と、長い段落を持たないこと）は共通
- ジャンルを内容から選ぶ。診断書・カルテ、比較表、判断メモ、編集物の特集など、現実にある文書様式を設計の型として発明してよい。内容に合った様式は、それ自体が内容の見方を読み手に渡す
- 部品に迷ったら `references/techniques.md` の「部品の目安」を開く。装飾のために部品を使わない（図解は必須ではない。言葉と配置で示せない物のための手段である）

**Constraints:**
- Mappings the reader must memorize (meaning carried by color alone, without a text label) MUST stay at three or fewer and consistent inside the document, because a reader cannot hold more correspondences than that. Color-coding that carries its own text label (tags, chips, badges) is unrestricted in count and colors, because nothing needs to be memorized. Declaring a mapping at the top is optional (MAY), never required (2026-11-25 本人指示)
- You MUST pair every color-coded state with a text label, because color alone excludes readers who cannot distinguish the colors and loses meaning when printed or copied
- You MUST NOT fix the same palette or layout for every document, because identical form hides which parts matter in this document; form should follow content
- You SHOULD NOT use the generic default look (purple-to-blue gradient with three rounded cards), because it signals that no choice was made for this content
- You MAY look at a reference page or the exemplars in references/exemplars/ before designing, because seeing a good document's actual layout gives the design a ground that invention from zero lacks
- You MAY depart from the starter entirely when another form fits the content better

出口: 様式（判断資料か分析レポートか）とジャンルが決まっていること。覚える対応がある場合は3つ以内に収まっていること。

### 5. 引く改善パスを通す
初稿ができたら、出す前に1回、引く方向の改善を通す。

- decision に要らない段落・節を落とす
- 表のうち、対比で済む物を表から外す
- 長い段落を、見出しを足すか段落を割って解消する
- 同じ内容の繰り返しを1か所に寄せる

**Constraints:**
- You SHOULD run one subtractive pass before the checks, because first drafts reliably carry more than the decision needs, and measured improvements came from cutting, not adding
- You MUST NOT cut facts, numbers, or undecided items in this pass, because the pass removes presentation weight, not evidence; zero-results and unconfirmed items stay, collected at the end

出口: 初稿から、判断に要らない段落・表・繰り返しが落ちていること。事実・数字・未決の物は残っていること。

### 6. 描画と数値で点検する
ファイルを書いて終わりにしない。実際に描画して見て、あわせて数値で確かめる。確かめる要点は次の4つに限る。具体的な測り方（CDPでの幅の実測、コントラストの計算、表の積み方、改行の対策）は `references/techniques.md` にある。

- スマホ幅で横に溢れていないこと（数値で確かめる。見た目の印象で判定しない）
- 見出しだけで話が追えること
- 文字と背景のコントラストが足りていること（淡い背景に薄い文字・白文字を置かない。計算で確かめる）
- 200字を超える段落が0件であること（数える）

**描画の前に CSS の括弧対応・タグの対応・文字混入を grep で静的に数える**（`(` と `)`、`{` と `}`）。閉じ括弧の重複（`))`）はその宣言を黙って落とし、描画では「どこが効いていないか」が分かりにくい。タグは主要なもの（div・p・td・tr・li）ごとに `grep -o '<div[ >]' f | wc -l` と `grep -o '</div>' f | wc -l` を突き合わせる。**セクションを後から追記する時は、末尾の `</body></html>` の直前にあるラッパーの `</div>` ごと置換して継ぎ足すと、以降のセクションがラッパーの外（max-width・余白なし）に落ちる。追記のたびに開閉数と、追記した節がラッパーの中にあることを確かめる。** 文字混入は `grep -c -P '[\x{0400}-\x{04FF}\x{0370}-\x{03FF}]' f`（Cyrillic/Greek。商品名の α・η 等は誤検知として読む）と `grep -c $'\xEF\xBF\xBD' f`（置換文字）で 0 を確認する。python も描画も要らないので、どの環境でも最初に通せる。その上で「描画してから数値で」の順で、2回描画しないと落ちる。実測の型：

1. `file:///` URL で開き、`document.documentElement.scrollWidth > window.innerWidth` で横溢れを判定。**溢れていたら、溢れている要素を `getBoundingClientRect().right` で列挙する**（どの要素か分からないと直せない）。
2. **幅を2つ試す**（デスクトップ約780pxとスマホ375px）。`cdp('Emulation.setDeviceMetricsOverride', width=375, ...)` で切り替え、判定後に `clearDeviceMetricsOverride`。1つの幅だけで通すと、スマホで崩れる。
3. **コントラストは計算で出す。** 相対輝度から `(max+0.05)/(min+0.05)` を出し、**本文4.5・大文字/太字3.0** と比べる。淡色（`--ink-faint` 等）は必ず落ちる。実測では `#77777d` が 4.45 で不合格、`#65656b` に変えて 5.79 で合格した。**背景色は親を遡って実際の色を取る**（`rgba(0,0,0,0)` を背景色として計算すると必ず通ってしまう）。
4. **直したら再読込して同じ検査を回す**（直したつもりで直っていないのが最も多い）。
5. **出典を並べた最後の1段落は必ず200字を超える。** 1つの `<p>` に全出所を詰めると、他の段落をどんなに短くしても最後で落ちる。**出所は3〜4行の `<p class="small">` に分割する**（内容は削らない）。
6. **別のブラウザ経路で検査する時（例: chrome-devtools-win の MCP）**: 日本語パスのファイルは `pathlib.Path.as_uri()` で作った percent-encoded の `file:///` URI を渡す。`new_page` で開き、`evaluate_script` で `scrollWidth` を判定する。**`resize_page` は Chrome の最小ウィンドウ幅（実測 約500px）より狭くできない**ので、スマホ幅375pxの判定は `emulate` の viewport（`375x812x2,mobile,touch`）で行う。判定後は emulate を解除し、開いたタブを閉じる。

**Constraints:**
- You MUST render or screenshot the page and inspect it before delivering, because density and overflow defects are invisible in source code and were the most common failure in generated pages
- Density warning signs (from measurement, treat as signals not rules): a section longer than about 1,000 characters per heading, or many paragraphs of 4+ sentences. When a sign appears, You SHOULD fix it by adding a heading, splitting a paragraph, or moving detail to a separate layer
- If rendering is impossible in the environment, You MUST re-read the HTML structure against the same checklist and note that in the delivery, because an unchecked page must not be presented as checked
- Vision/OCRが誤植・日付・名称を指摘しても、元HTMLをgrepしてから直す。縮小画像の日本語は誤読されることがあり、AIの現在日付と資料の実日付もずれる。指摘を映像だけで確定させない。

出口: 4つの要点（横溢れ・見出し・コントラスト・長い段落）が確かめられ、直す物が直っていること。描画できない環境では構造の読み返しで代替し、その旨が申告できる状態であること。

### 7. 届けと、終わりの申告
- ファイル自体を、報告のメッセージに添えて届ける（置き場所の名前だけを報告しない）
- **ユーザーが「チャット欄にそのまま出す」と指定した時は `desktop_preview` を使わない。** `::preview{file="<absolute path>"}` を独立行に置いてチャット内へインライン表示し、ダウンロードも渡すなら `MEDIA:<absolute path>` を添える。別タブのプレビューは「実物と見比べたい」と言われた時だけ使う。**チャット内に見せるページは、背景も文字色もアプリのテーマ変数（`--card`/`--foreground`/`--muted-foreground`/`--border`/`--accent`）だけから取る。** 背景を自前の白に固定して文字色だけ変数にすると、ダークテーマで背景が黒・文字も黒に沈んで「真っ暗で見えない」と返る。配色の点検はダーク／ライトの2セットの変数を差し込んで両方で行う。
- **チャット内スクロールは body をスクロール要素にする。** `html{height:100%;overflow:hidden}` と `body{height:100vh;overflow-y:auto}` をセットで入れる。`body{max-height:100vh;overflow-y:auto}` だけでは `html` がスクロール要素になり、`document.body.scrollTop=600` が0のままになる。点検は `document.body.scrollTop=600` が600になり、`document.documentElement.scrollHeight===innerHeight` になること。`::preview` は iframe の高さ上限があるため、この2行が無いと下が切れる。
- **チャット内で「スライド」を頼まれたら、スクロールを罠にかけない。** `scroll-snap-type` と各枚の `min-height:100vh` は使わない。snap はスクロールを前の枚へ引き戻し、画面1枚分の高さは中身の短い枚に大きな空白を作る（どちらも「戻される・隙間が空く」として本人が返す）。枚は中身の高さに合わせたカード（枠・角丸・余白）を普通の連続スクロールで並べれば足りる。点検は、各枚の高さが中身に応じて変わること（全部同じなら固定高が残っている）と `body.scrollTop=600` が600で止まること。**この点検が落ちた時は「snapの仕様だから」と解釈せず、ページを直す（解釈して出すと必ずバグとして返ってくる）。
- **Hermes desktop では、資料と「対象の実物」を別タブでプレビューに開く。** 手順書や調査結果を読ませながら実物を見比べたいと言われた時は、`desktop_preview(action="open", url=<file path>, label=...)` を2回呼び、1つは成果HTML、1つは対象（LP本体など）を開く。ラベルは何のタブかが分かる語にする（「段2の材料」「U01 LP（最新）」）。報告文には「どちらのタブで何を見るか」を1行ずつ書く。実物を別タブに開いておくと、次の修正指示が「画面のどこ」で返ってくる
- **GistでHTMLを渡す時**は、GistのページがHTMLを画面として表示しない（仕様で、コード表示になる）ことを先に1行で伝え、同じGistのraw URLを `https://htmlpreview.github.io/?<raw_url>` で包んだURLを渡す。開いて `h1` が出ることを確かめてから渡す。手順と更新方法は `references/techniques.md` の「GistでHTMLを渡す」。
- **テキスト版とHTML版の両方を渡す時は、項目の有無を突き合わせる**（片方にだけある見出し・節を作らない）。ユーザーが「テキストはチャットに全文」と言ったら、ファイルの置き場所だけで済ませず、本文を貼る。
- **プラットフォームの仕様でできないことは、黙って別の形に置き換えず先に「できない」と1行で伝える**（例: 「GistのURLそのものを開いてHTML画面」はGistでは不可）。
- detail_material がある時は、完全版を別ファイルで届け、人間用のページは要約＋完全版への置き場所だけにする（混ぜると密度で読めなくなるのが実測済みの失敗）
- 可能なら、作った本人とは別の実行に採点させる（観点は `references/techniques.md` の「採点の観点」）
- 終わりに、要約と検証の申告（何を描画し、何を数値で確かめ、何が未確認か）を添える

**Constraints:**
- You MUST deliver the file itself (attachment or working link) in the message that reports it, because a report that only names a location makes the reader go and fetch it
- **The naming rule applies to the delivering chat message, not only to the page.** The reader forms the question from the chat first, so a chat line that says 「残りは10ブロックの並びと13項目です」 reproduces the exact failure the page just fixed. Enumerate the contents in the chat too, or link them to the section where they are enumerated. Do not let the page be clear while the message beside it is opaque. Never explain "A/B/D/E" in chat; name each item and add a one-clause explanation.
- When detail_material exists, You MUST deliver it as a separate complete version and keep the human page as a summary with a pointer to it, because mixing the exhaustive version into the human page is a measured cause of unreadable density

出口: ファイル自体が届けられ、要約と検証の申告が添えられていること。

## Examples

### Example 1: 調査結果の報告
**Input:**
- source_material: 広告の無料確認3件、契約0件、CPAは未測定、次はLPのフォーム改善が候補
- reader: 事業の判断をする俊介
- decision: 次にLPを直すべきか

**Expected Behavior:**
頼んだことから始め、分かったことの数字は「無料確認 3/10件（30%）」のようにバーと数字をセットで示す。CPAは未測定であることを理由（契約0件のため計算できない）つきで最後に置く。見出しだけで話が追える。一番上の見出しは結論の文にする。

### Example 2: 選択肢の比較と判断依頼
**Input:**
- source_material: 3つの選択肢とそれぞれの影響
- reader: 決める人
- decision: どの選択肢を採るか

**Expected Behavior:**
広い表ではなく選択肢ごとの対比で示し、各選択肢に「決めると何が変わるか・決めないと何が起きるか」と推奨の理由を付ける。決める物は決められる順に仕分けし、まだ決めない物は理由つきで別に置く。

### Example 3: 進捗報告
**Input:**
- source_material: 完了2件、進行中1件、0件1件（材料が無かったため）
- reader: 状況を把握したい人
- decision: （決めることは無く）全体の状態が分かること

**Expected Behavior:**
状態はチップ＋言葉のラベルで示す。0件は理由つきで最後にまとめる。

## Troubleshooting

### 読んだ人から「詰め込みすぎ・読みにくい」と返る
原因はほぼ、必須要素を1枚に入れすぎて区切りが粗くなっていること。見出しあたりの文字数を確認し、詳細を別の層（別ファイル、または後半の詳細部）へ逃がす。要約側は decision に必要な分だけへ絞る。手順5の引く改善パスを通したかも確認する。

### 様式どおりなのに読みにくい
基準や型への適合が目的化している兆候。手順4に戻って「この内容ならではの形」を作り直す。型紙から離れることは、この手順書では違反ではない。

### 毎回同じ見た目になる
テンプレの反復。主題の色、構成の順、部品の選び方が前回と同一なら、内容ではなく習慣で作っている。手順2と手順4をやり直す。様式のジャンル自体を変えるのも1手。

### 「説明が要らない」と言われた（対象を実際に見たいだけの時）
読み手が求めているのが「理解」ではなく「その場で見ながら指示する」ことなら、HTML資料を作らない。対象の実物（LP・アプリ・レポート）を `desktop_preview` で開き、**その画面を見ながらの修正指示を受ける**形に切り替える。説明資料は、言葉で詰まった時（関係が分からない・中身の名前が出てこない）にだけ作る。

### 作った物を見ずに出してしまった
手順6の未実施。次回からではなく、その場で描画と数値で点検し、直してから出し直す。描画できない環境では構造の読み返しで代替し、その旨を届けに1行残す。

### 点検の数値が直しても変わらない
詳細度の高いセレクタが上書きしている。ソースの色・サイズを変えても、派生クラス（`.a.reco .b` 等）が別の値を持っていればそちらが勝つ。**同じプロパティを宣言しているセレクタをソース全体から列挙して、全部揃えて直す**。手順は `references/techniques.md` の「直したのに数値が変わらない時は、詳細度を疑う」。

### 完全版の材料が要約を圧迫する
網羅版と人間版の混線。手順7のとおり別ファイルに分け、人間版には置き場所だけを持たせる。

### 「その名前、何のことか分からない」と言われた
通称・番号・集計名で説明した兆候。定義を足すのではなく、(1) 通称を中身の名前で言い直す（実際の見出し語・項目名を列挙する）(2) 相手が知りたいのは用語の定義ではなく関係なので、「材料 → 決める物 → その中身」の階層1枚にする (3) 決定を番号で示さず内容1文を添える、の3つをやり直す。

**「残り」の説明で最も再発する。** 段・ID・集計名を主語にせず、成果物の実物の見出し語と現在の文で書く（`references/remaining-work-map.md` の型）。同じ「分からない」が2回以上続くなら、語彙の問題ではなく、答えの骨格（位置→現状→変更→理由→合格）が無いことを疑う。

分類の段階で抽象動詞（設計する／決定する）を使った場合も、同じ「何のことか分からない」が返る。その時は言葉を足さず、分類軸そのものを作り直す（手順2）。

## 検証の方法（このスキルの効き目の測り方）
同じ source_material で、スキルなし／スキルありの2枚を作り、出典を隠して読み手に選んでもらう。比べるのは見た目の好みではなく、見出しだけで話が追えるか、判断に要した時間、詰まった箇所の数。材料を変えて2〜3回繰り返してから結論を出す。テスト問題は `evals/evals.json` にある。
