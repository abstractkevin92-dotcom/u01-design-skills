# 画像ブリーフ（LP・広告ページ用）

ページの構成から逆算して「どこに・どんな画像が要るか」を決め、生成プロンプトまで書くための雛形。コピーして使う。

## 0. 原則

- **生成するのは写真だけ。** 文字が入る図解（比較表・流れ・料金）とアイコンはHTML/CSS/SVGで実装する。画像生成モデルは日本語の文字を崩す。
- **画像は「次の一歩」を後押しする場所にだけ置く。** 説明の代わりに置かない。
- **枠はファイル名で固定する。** HTMLは「あれば使う、無ければ隠す」にする。

## 1. 心理の段階から逆算する

| 段階 | 客の頭の中 | 必要な画像 | 種類 |
|---|---|---|---|
| 0〜3秒 | 自分に関係ある？ | メインビジュアル | A |
| 3〜10秒 | うちは対象？ | 画像不要（チェックリストで足りる） | — |
| 10〜30秒 | 難しいの？誰がやるの？ | 手元・書類 | C |
| 30〜60秒 | 本当に大丈夫？ | 実物・人物 | C・B |
| 行動 | とりあえず送るか | 画像不要（フォームを軽く） | — |

## 2. 種類と枠

| 種類 | 生成 | 用途 | 例のファイル名 | サイズ |
|---|---|---|---|---|
| A 建物・商品 | する | 3秒で自分ごと化 | `hero-photo.jpg` | 1600×900 |
| B 人物 | する | 声・人が見る安心 | `avatar-1.jpg` 〜 | 512×512 |
| C 手元・書類 | する | 「難しそう」を下げる | `documents.jpg` / `consult.jpg` | 1200×900 / 1600×700 |
| D 空間 | する（任意） | 事業者の実在感 | `office.jpg` | 1200×800 |
| E OGP・広告 | HTML合成 | 広告・SNSの見た目 | `og.png` | 1200×630 |
| F 図解 | しない | 比較・流れ・料金 | — | — |
| G アイコン | しない | 要点・チェック | — | — |

## 3. プロンプト（種類別）

各枠に1つずつ書く。英語のまま貼れる形にする。

### A. 建物
```
Photorealistic wide photograph of <subject> at golden hour, <details>, warm natural light, shot on 35mm, no people, no text, no logos, no watermark. The left third is darker and simple so white text can be overlaid. Aspect ratio 16:9.
```

### B. 人物
```
Natural candid photo of <person, age, situation>, warm daylight, gentle smile, casual clothes, shallow depth of field, 50mm lens, photorealistic. No text, no logos. Square crop.
```

### C. 手元・書類
```
Photorealistic overhead-angled photo of two people's hands reviewing printed documents at a bright wooden table, only hands and forearms visible, no faces, warm window light, shallow depth of field. No readable text, no logos, no watermark. Wide composition with empty space on the right.
```

### D. 空間
```
Photorealistic photo of a small tidy office with a wooden desk, a laptop, documents and a plant, warm afternoon light, no people. No text, no logos. 3:2.
```

### E. OGP
写真だけ生成し、文字はHTMLで重ねる。
```
Photorealistic wide photograph of <subject> at golden hour, from a low angle, warm light, no people, no text, no logos. The left half is darker and uncluttered so large text can be placed over it. Aspect ratio 1.91:1 (1200x630).
```

## 4. 共通の禁止

- 文字を入れない（書類の中も「読めない程度」に）
- ロゴ・透かし・実在ブランドを入れない
- 顔のアップを避ける（引き気味が自然）
- 同じ日にまとめて作り、色温度を揃える
- 「モデル風」より「生活感」

## 5. 差し替えと確認

1. 決めたファイル名で `assets/` に保存する。
2. jpgが無い間は、CSSの多層背景（jpg→SVG）と `onerror` で枠を隠し、レイアウトを崩さない。
3. 画像を入れた後、グリッドの列が戻ること・横はみ出し0を確認する。
4. OGPは写真を差し替えたら撮り直す。

## 6. 生成順

1. メインビジュアル（これだけで印象が変わる）
2. 人物（信頼）
3. 書類・手元（不安解消）
4. 空間・その他
5. OGP（公開前）
