# U01 デザイン・資料作成スキル（けん用）

Codex が「資料づくり（顧客向けの説明資料・価格表・チラシ・営業資料）」に使うスキル7つを入れたリポジトリです。

→ スキルの役割・使う時・中身の一覧: [使い方の表.md](使い方の表.md)

## けん → Codex に送る文（コピペ用）

> このリポジトリの README を読んで、「Codexへの導入」の手順どおりにスキルをインストールして。
> https://github.com/abstractkevin92-dotcom/u01-design-skills

## Codexへの導入

リポジトリの `skills/` を `~/.codex/skills/` にインストールします。次のコマンドを1回実行します。

bash:

```bash
python ~/.codex/skills/.system/skill-installer/scripts/install-skill-from-github.py \
  --repo abstractkevin92-dotcom/u01-design-skills \
  --path skills/muse-html-craft skills/copywriting skills/ui-ux-pro-max skills/impeccable skills/frontend-design skills/archify skills/web-design-guidelines
```

PowerShell:

```powershell
python "$env:USERPROFILE\.codex\skills\.system\skill-installer\scripts\install-skill-from-github.py" `
  --repo abstractkevin92-dotcom/u01-design-skills `
  --path skills/muse-html-craft skills/copywriting skills/ui-ux-pro-max skills/impeccable skills/frontend-design skills/archify skills/web-design-guidelines
```

確認（7つのフォルダが出ればOK）:

```bash
ls ~/.codex/skills
```

```powershell
dir $env:USERPROFILE\.codex\skills
```

インストールしたスキルは、次のターンから使えます。

## 注意点（Codex向け）

- Python 3 が必要: `ui-ux-pro-max` の検索スクリプトで使う。
- Node 18以上が必要: `archify` で使う。
- Windows では `impeccable` は `~/.codex/skills/impeccable/scripts/impeccable.cmd` を使う（bashなら `scripts/impeccable`）。初回はネットからエンジンを取りに行く（`curl.exe` が必要）。
- スキルの中の「Hermes」「Claude Code」は別の環境の話。このリポジトリではパスを Codex 用（`~/.codex/skills/...`）に置換済み。
- 入れ直すときは、先に `~/.codex/skills/<スキル名>` を消してから同じコマンドを実行する（installer は既にあるフォルダがあると止まる）。
- スキルは自動更新しない。このリポジトリを更新したら、同じ手順で入れ直す。
- 使う場面になったら、そのスキルの `SKILL.md` を読む。全部を最初に読み込まない。

## 使い方（テキスト）

### 1. 顧客への説明資料・価格表（いちばんよく使う）

1. `muse-html-craft` — 読み手・判断・構成を決める（説明資料の土台）
2. `copywriting` — 見出し・本文・注記の言葉を決める
3. `ui-ux-pro-max` — 色・フォントに迷ったときだけ検索して引く
4. `impeccable` — 作り終えたら、見た目を測って直す
5. `web-design-guidelines` — 最後にアクセシビリティを確認する

### 2. 図が要るとき（成約の流れ・紹介の流れ・制度の仕組み）

`archify` を足す。説明資料の中の図なら、1の構成の中で使う。

### 3. チラシ・営業用の資料（見た目で伝えるもの）

- 言葉: `copywriting`
- 見た目の方向: `frontend-design`
- 色・フォント: `ui-ux-pro-max`
- 仕上げ: `impeccable` → `web-design-guidelines`

### 4. 使わないもの（この7つには入れていない）

- `design-taste-frontend` — 公開サイトを一式で作る用（約40MB）。説明資料には使わない。
- `landing-page-design` — LPの成約設計用。
- `cro` — LPの成約診断用。
- `answer-me-with-html` / `visual-explainer` — チャットで答える形の説明用。
- `doc-coauthoring` / `akapen` / `yomiyasu` — 文章の共同編集・添削・計測。必要になったら足す。

## 7つの一覧

- `muse-html-craft` — 説明資料の作り方の土台（読み手・判断・構成・点検）
- `copywriting` — 見出し・本文・ボタンなどの言葉
- `ui-ux-pro-max` — 色・フォント・UIの型を検索して引く辞書
- `frontend-design` — 見た目の方向を決める原則
- `impeccable` — 見た目の品質を測って直す
- `archify` — 型どおりのフロー図・構成図
- `web-design-guidelines` — 公式ルールへのアクセシビリティ点検

## 出所・ライセンス

- `impeccable`: Apache 2.0（pbakaus/impeccable）
- `archify`: Apache-2.0 / MIT（同梱の LICENSE / LICENSE-MIT / NOTICE）
- `frontend-design`: LICENSE.txt 同梱
- その他: 各スキルの元の配布元・ライセンスに従う。
