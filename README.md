# トリカゴ公式サイト（torikago.net）

<!-- TORIKAGO_GAME_PUBLICATION_V1_START -->
## 最新運用規則：ゲーム公開自動化 v2（2026-12-03）

この節は、以下の旧章にある「ゲームごとにサイトマップ・SEO・監査対象を手動登録する」という手順に優先する。実機適用後に `astro.config.mjs` の `gamePublication(process.cwd())` と `gameUrls(process.cwd())` が存在することを確認すること。

1. Webエクスポートを既存URLのディレクトリ（新作は原則 `public/games/<slug>/`）へ配置する。ゲーム起動HTML、JS、WASM、PCK等を保持する。
2. 実際のスクリーンショットを `public/images/works/<slug>.webp` へ配置する。
3. `src/data/works.ts` の `works` 配列に一意のID、`category: 'game'`、ローカルURL、title、description、thumbnail、tags、visible、status、公開日等を登録する。公開中のローカルゲームには画像が必須。既存ID・URLは維持。Godotの作品はタグ `Godot` を含める。
4. `node scripts/game-publication.mjs --check-source` → `npm run build` → `node scripts/game-publication.mjs --audit` → `node scripts/audit-site.mjs` → `node scripts/test-midopen-guide.mjs` → `node scripts/home-regression/audit.mjs` → `node scripts/home-regression/browser-audit.mjs` を実行する。
5. `npm run preview` でゲーム起動と作品一覧を実画面確認する。公開指示があれば、差分確認後GitHubへpushし、VercelのReadyと本番動作を確認する。

ビルド時に公開中ゲームの一覧を `works.ts` から読み込み、サイトマップと `dist` 内のゲームHTMLのcanonical、OGP、Twitterカード、description、VideoGame JSON-LDを自動生成する。元の `public` 内HTMLは変更しない。公開ゲームの出力HTMLはSEO変換結果と完全一致し、その他のゲームファイル・サムネイルはSHA256で原本と一致することを検査する。HOME v5（透過Canvas、歩行設定、静止ヒント、内部スクロール）を維持し、Chrome/Edgeの実ビルド検査を公開前に実行する。Safari実機の代替にはならない。ゲーム本体・通常スクリプト・タイトル・baseタグ・本文は維持する。`npm run dev` では生成済みSEOは確認できないので、SEO確認には `npm run preview` を使う。サイトマップの固定配列は廃止するが、従来の `audit-site.mjs` は既存検査を失わないため保持する。新規ゲームは動的監査で自動検査対象になる。既存作品の掲載停止やファイル配置変更では従来監査の固定チェックも必要に応じて整合させる。

学習アプリ `/gyosei/`・`/shiho-shoshi/` はnoindex・サイトマップ除外を維持する。外部URLの作品は自動SEO対象外。新作を推測で登録しない。ゲーム本体の自動エクスポートや自動pushは行わない。サイトへの戻るリンクや操作方法は個別に実画面確認する。

<!-- TORIKAGO_GAME_PUBLICATION_V1_END -->


**最終更新：2026-12-02（商店街ミステリー Web 公開準備パッチ）**  
**用途：人間向け運用マニュアル兼 AI 向け新作 Web 公開・既存ゲーム更新の引き継ぎ仕様書**

この README を新作ゲームの開発を担当する AI（ChatGPT、Muse、Gemini、Claude Code、ローカルエージェント等）へ渡すことで、公式サイトの構成・配置先・公開手順・既存機能の保護方針を共有できる。Web 版公開を依頼された場合は、まず第1章を読み、第5〜8章の手順で作業すること。

> README は運用仕様であり、ソースコードやゲーム本体の代用品ではない。ローカル環境へアクセスできる AI は実ファイルを確認して作業する。アクセスできない AI は、必要最小限のファイルを取得する PowerShell コマンド、または安全な差分パッチを提供する。存在しないファイルや未確認のビルド成功を捏造しない。

## 1. AI 向け必読：環境と作業ルール

| 項目 | 確定値 / 方針 |
|---|---|
| 本番サイト | https://torikago.net/ |
| GitHub | https://github.com/slime08/torikago.git |
| 本番ブランチ | `main`（2026-12-01 の push ログで確認） |
| ホスティング | Vercel を利用する運用。GitHub 連携による自動デプロイを前提とするが、実際の連携・本番反映はダッシュボードで確認する |
| サイトの固定ルート（Windows） | `$HOME\Desktop\Gemini_test\torikago_net` |
| 実際のサイトパス | `C:\Users\slime\Desktop\Gemini_test\torikago_net` |
| ゲーム本体の公開ファイル | `public/` 以下。新作は原則 `public/games/<slug>/` |
| 作品データ | `src/data/works.ts`（一元管理） |
| 紹介画像 | `public/images/works/`（WebP 推奨） |
| ビルド | `npm run build` → `dist/` |
| 品質検査 | `node scripts/audit-site.mjs` |
| みどぺん検査 | `node scripts/test-midopen-guide.mjs`（案内パッチ導入済みの環境） |
| Godot の既知の実機環境 | `$HOME\Desktop\Godot_v4.6-stable_win64.exe`（Godot 4.6） |
| Blender の既知の実機環境 | Blender 4.4.3（みどぺん素材制作） |
| 配布 ZIP の命名 | ASCII 半角英数字、`_`、`-`、拡張子のみ。日本語名にしない |
| PowerShell 配布スクリプト | Windows PowerShell 5.1 対応。UTF-8 BOM は1個、CRLF、`param(...)` を先頭に置く |

### 1.1 最優先の禁止事項・保護方針

- 既存サイトの全体置換・デザイン刷新・ルート変更を勝手に行わない。新作公開に必要な箇所のみ変更する。
- 既存ゲーム、勉強アプリ、みどぺん、キャラクター利用ガイドライン、連絡先、サイトの既存ページを壊さない。
- ゲーム本体の ZIP は、そのゲーム専用ディレクトリに展開する。サイトのルートに無条件で展開しない。`public/` 全体を削除・置換しない。
- 既存ゲームの URL は維持する。旧ルートを `public/games/` にまとめ直さない。
- `PostNavi` と `訪問予約管理` はユーザー指示で掲載停止中。管理データに残すが、公開一覧・推薦・新着に復活させない。
- `/gyosei/` は公開停止を維持し、作品一覧にも掲載しない。学習5本はWorksに掲載し、検索除外を維持する。noindex はアクセス制御ではない。
- 実際のゲームスクリーンショットを使う。AI が想像で作ったプレイ画面を実画面として掲載しない。
- 未確認のスマホ対応、公開日、ゲーム仕様、Steam URL、PV URL を断定しない。
- 強制 push、リポジトリ初期化、履歴の書き換え、認証情報の収集・掲載をしない。明示的に公開を依頼されるまではローカル変更と検査で止める。
- 元のゲーム開発プロジェクトと公開用サイトのディレクトリは別。サイトへ置くのは Web エクスポート成果物であり、開発プロジェクト全体ではない。

### 1.2 新作公開時の最短チェックリスト

- [ ] 新作か既存作品更新かを識別し、ID と URL を確定（既存作品では維持）。
- [ ] Web エクスポートの成果物・起動方法・対応端末を確認。
- [ ] 実スクリーンショットを WebP 化し、公開フォルダへ配置。
- [ ] `src/data/works.ts` を追加・更新し、掲載状態を設定。
- [ ] ゲーム HTML の SEO、OGP、canonical、VideoGame JSON-LD、戻るリンクを確認。
- [ ] `astro.config.mjs` の `customPages` と `scripts/audit-site.mjs` を必要に応じて更新（現状はゲーム一覧が固定値）。
- [ ] ビルド・自動検査・ブラウザ実行。差分を確認する。
- [ ] 公開許可があれば commit / push → Vercel Ready → 本番 URL 動作確認。
- [ ] この README の作品一覧・現状・検証日も更新する。

## 2. 現在の実装・検証状況

この章は最後に確認できた実機ログと配布パッチを基準とする。現在の Windows 実ファイル・Git HEAD・本番サイトがこれより新しい可能性があるため、実作業時は必ず照合する。

| 項目 | 状況 |
|---|---|
| 第1〜4工程：掲載情報、PC/スマホ操作性、一元管理、作品カード | 実機適用・Astro ビルド成功 |
| 全4ゲームのメイン画像 | 登録済み。補助画像を含め WebP 12枚を配置済み |
| 第5工程：SEO、OGP、サイトマップ、構造化データ、自動検査 | 実機ビルド・143チェック合格 |
| 第1〜5工程の GitHub 反映 | 2026-12-01 `908bfea` を `origin/main` に push 成功（24ファイル変更） |
| 本番 Vercel 反映 | 上記 push は確認済み。Ready 状態と公開ブラウザ実行は証拠未確認 |
| みどぺん案内 v1.0 | ローカル適用・ビルド成功。案内ロジック8チェック、サイト監査164チェック合格（2026-12-01 19:29 JST） |
| みどぺん案内 v1.1 | 時間帯・CSS呼吸・居眠りを追加するパッチ配布済み。適用ログ・実機ビルド・push は未確認 |
| みどぺん 3D 素材 | A方式採用。基本表情・可動調査成功。実用素材生成 v5 配布済み、出力レビュー待ち（2026-12-02） |
| PC/スマホの網羅的実動作、各ゲーム起動 | 全項目合格を示すログは未確認。自動検査の成功と区別する |
| 個別作品紹介ページ、ギャラリー、アクセス解析、Search Console、公開管理GUI、英語対応 | 未実装または導入確認なし |

最後に確認した公開用コミット：

```text
908bfea Improve website, game catalog, SEO and quality checks
6a218b4..908bfea  main -> main
```

上記は最後に証拠が得られたコミットであり、現在の HEAD を固定する指示ではない。`git reset --hard` などで巻き戻さない。

## 3. 技術スタック・ディレクトリ構造

- Astro 5 / TypeScript strict / 通常の CSS（カスタムプロパティ使用）
- `package.json` のサイトバージョン `1.0.0`。Astro の依存指定 `^5.0.0`、ロック済み・実機ログの Astro は `5.16.6`。
- `@astrojs/sitemap`、`@astrojs/check`、TypeScript。追加のバックエンドやDBは不要な静的サイト。
- Node.js は既存ロックファイルを優先。Astro 5.16.6 の engines は `18.20.8 || ^20.3.0 || >=22.0.0`、npm `>=9.6.5`。運用推奨は Node.js 22 LTS 系。Node 18 は条件を満たしても保守面から新規導入非推奨。
- `astro.config.mjs` は既に `site: 'https://torikago.net'`、`build.format: 'directory'`。新作公開時にダミードメインへ変更しない。
- 基本カラーは `src/styles/global.css` の `:root` で管理。PC のトップページは既存の画面切替・みどぺん歩行演出を維持、スマホでは通常の縦スクロール。

```text
torikago_net/
├── README.md                    # 本ファイル
├── package.json
├── package-lock.json
├── astro.config.mjs              # 本番URL・サイトマップ設定
├── tsconfig.json                 # strict、@/* -> src/*
├── src/
│   ├── components/
│   │   └── MidopenGuide.astro    # ローカル v1.0 導入済み、v1.1 配布済み
│   ├── data/
│   │   └── works.ts              # 作品情報の唯一の基本データソース
│   ├── layouts/
│   │   └── Layout.astro          # 共通ナビ・SEO・フッター・案内役
│   ├── pages/
│   │   ├── index.astro           # Home：ピックアップ・新着
│   │   ├── works.astro           # 制作物一覧、ゲームカード
│   │   ├── about.astro
│   │   ├── character.astro
│   │   ├── contact.astro
│   │   ├── guidelines.astro
│   │   └── 404.astro
│   └── styles/
│       └── global.css
├── public/                      # 内容を dist/ にそのままコピー
│   ├── forklift/index.html
│   ├── pig-sweeper/index.html
│   ├── crack-arena/              # Godot Web成果物一式＋独自起動画面
│   ├── games/
│   │   └── sodate-taberu/        # Godot Web成果物一式
│   ├── gyosei/index.html         # 非掲載・noindex
│   ├── sharoshi/index.html   # Works 学習・noindex
│   ├── shiho-shoshi/index.html   # Works 学習・noindex
│   ├── images/works/            # 12枚の既存WebP、今後の作品画像
│   ├── favicon.svg
│   ├── midopen-front.png         # 現案内役・隠しみどぺん
│   ├── midopen-hero.png
│   ├── midopen-hero.svg
│   ├── midopen-walk.webm         # 既存歩行動画、約7.4MB
│   ├── midopen-guide.mjs        # 案内ロジック（ローカル v1.0 以降）
│   └── robots.txt
├── scripts/
│   ├── audit-site.mjs           # dist の自動監査
│   └── test-midopen-guide.mjs   # 案内ロジックテスト
├── node_modules/                # ローカル依存、公開用ZIPに不要
└── dist/                        # ビルド成果物、直接編集しない
```

`public/` 以下の HTML は Astro の共通 `Layout.astro` を通らない。ゲーム独自の HTML に SEO や戻るリンクを保持する必要がある。`dist/` の編集は次回ビルドで消えるため、修正は必ず元の `src/` または `public/` に行う。

## 4. 登録作品・既存 URL

### 4.1 ブラウザゲーム（5本目をローカル追加するパッチ）

| ID | タイトル | URL | 配置先 | 技術 | 公開日データ |
|---|---|---|---|---|---|
| `forklift` | フォークリフト倉庫パズル | `/forklift/` | `public/forklift/` | JavaScript / Canvas / Sprite Stacking | 2026-11-25 |
| `pig-sweeper` | Pig Sweeper | `/pig-sweeper/` | `public/pig-sweeper/` | JavaScript | 2026-11-30 |
| `crack-arena` | CRACK ARENA | `/crack-arena/` | `public/crack-arena/` | Godot | 2026-11-30 |
| `sodate-taberu` | そだてて、たべる。 | `/games/sodate-taberu/` | `public/games/sodate-taberu/` | Godot | 2026-12-01（暫定） |
| `shopping-district-mystery` | 商店街ミステリー | `/games/shopping-district-mystery/` | `public/games/shopping-district-mystery` | Godot | 2026-12-02（暫定・本番未確認） |

`pig-sweeper` の既存 `works.ts` では URL が `/pig-sweeper`（末尾スラッシュなし）だが、正規URL・サイトマップは `/pig-sweeper/`。既存のリンクは互換性を保ち、新規登録は末尾 `/` 付きで統一することを推奨する。

上表は管理データの公開日であり、実際の初回公開日の再調査結果ではない。特に `sodate-taberu` は `dateProvisional: true`。既存のデータを無断で確定値に変更しない。

### 4.2 紹介画像

全画像は `public/images/works/`。ブラウザからの参照は `/images/works/`。

| 作品 | 現在表示されるメイン画像 | 配置済み補助画像 |
|---|---|---|
| forklift | `forklift.webp` | `forklift-2.webp` |
| pig-sweeper | `pig-sweeper.webp` | `pig-sweeper-2.webp` |
| crack-arena | `crack-arena.webp` | `crack-arena-2.webp`, `crack-arena-3.webp` |
| sodate-taberu | `sodate-taberu.webp`（育成〜料理の4場面合成） | `sodate-taberu-1.webp`〜`sodate-taberu-4.webp` |
| shopping-district-mystery | `shopping-district-mystery.webp` | `shopping-district-mystery-2.webp` |

補助画像は配置のみ。画像ギャラリーの表示機能は未実装。作品カードは16:9の表示枠と `object-fit: contain`、遅延読み込みを利用する。正方形・縦長素材を歪ませない。

### 4.3 その他の管理作品

| ID | 作品 | 掲載状態 |
|---|---|---|
| `ocr-whisper` | OCR_Whisper_LMStudio | 掲載中 |
| `yt-overlay` | YT-Live-Chat-Overlay | 掲載中 |
| `zundamon` | ずんだもん自動化 | 掲載中 |
| `youtube` | トリカゴ YouTube チャンネル | 掲載中 |
| `postnavi` | PostNavi | 掲載停止（`visible: false`, `status: 'suspended'`） |
| `visit-booking` | 訪問予約管理 | 掲載停止（同上） |

本パッチ適用後は計11レコード、うち9件がローカル掲載対象。本番反映は別途確認。開発ツールや外部リンクの稼働状況は別途確認が必要。掲載中という状態はサービス稼働保証ではない。

## 5. 作品データ `src/data/works.ts` の仕様

### 5.1 現行の型定義

```ts
export interface Work {
  id: string;
  category: 'game' | 'tool' | 'video' | 'webapp';
  title: string;
  url: string;
  description: string;
  tags: string[];
  features?: string[];
  visible: boolean;
  status: 'released' | 'development' | 'suspended';
  publishedAt?: string;
  announce?: boolean;
  featuredOrder?: number;
  dateProvisional?: boolean;
  genre?: string;
  devices?: string;
  thumbnail?: string;
  pvUrl?: string;
  steamUrl?: string;
}
```

| 項目 | 入力ルール・意味 |
|---|---|
| `id` | 一意の ASCII slug（例：`new-game`）。既存ID変更禁止 |
| `category` | ブラウザゲームは `game` |
| `title` | 正式タイトル（日本語可） |
| `url` | サイトルートからの絶対パス `/games/new-game/`、外部作品なら実在確認済みHTTPS URL |
| `description` | ゲームの目的・魅力を日本語で記載。実装されていない機能を宣伝しない |
| `tags` | 実際の使用技術（例：`['Godot']`） |
| `features` | 特徴や操作仕様。必要に応じて設定 |
| `visible` / `status` | 正式掲載は `true` / `released`。掲載停止は `false` / `suspended` |
| `publishedAt` | 確認済み公開日 `YYYY-MM-DD`。未知ならユーザー確認。仮日付を使う場合は `dateProvisional: true` |
| `announce` | `true` なら公開時の新着対象（公開済み、日付あり、掲載中の場合） |
| `featuredOrder` | 数字が小さいほど優先。トップのピックアップは最大2件。現状 forklift=1、crack-arena=2 |
| `genre` | 日本語のゲームジャンル |
| `devices` | 対応端末の実態。未検証なら「PC推奨・スマホ未検証」等 |
| `thumbnail` | `/images/works/<id>.webp`（実ファイル存在必須） |
| `pvUrl` / `steamUrl` | 実在するURLがある場合のみ。未公開の値を捏造しない |

### 5.2 新作登録例（仮データ・そのまま公開しない）

`export const works: Work[] = [...]` の配列に以下の形で追加する。`new-game`・説明・日付は対象作品の情報に差し替える。

```ts
{
  id: 'new-game',
  category: 'game',
  title: '正式なゲーム名',
  url: '/games/new-game/',
  description: '実際のゲーム内容を日本語で説明する。',
  tags: ['Godot'],
  features: ['実装済みの特徴'],
  visible: true,
  status: 'released',
  publishedAt: 'YYYY-MM-DD',
  announce: true,
  genre: 'ゲームジャンル',
  devices: 'PC推奨・スマホ未検証',
  thumbnail: '/images/works/new-game.webp',
},
```

`publishedAt` はこの例の文字列をそのまま入れず、実際の日付にする。既存作品の更新では ID を重複登録せず既存レコードを更新し、初回公開日は原則保持する。バージョン・更新日の専用フィールドは現行型にないため、更新履歴機能を導入する場合は型と表示処理を別途設計する。

### 5.3 自動反映の正確な範囲

- `publicWorks`: `visible && status !== 'suspended'`。
- `featuredWorks`: 公開一覧のうち `featuredOrder` 指定ありを昇順にし、先頭2件。
- `releaseNews`: 公開一覧のうち `released && announce && publishedAt` を日付降順に並べる。
- Works ページはカテゴリごとに `publicWorks` を表示。配列順を利用しており、ゲームカード自体の公開日降順は保証されない。
- みどぺん案内は `publicWorks` 内の `game` かつ `released` のみを利用（案内パッチ導入時）。新作は日付順、ランダム推薦は前回作品を可能な限り除外する。
- **作品登録だけではゲーム本体の配置、ゲームHTMLのSEO、サイトマップ、自動監査対象は追加されない。** 次章の作業を必ず行う。

## 6. 新作 Web 版の作成・配置（AI 実行手順）

### 6.1 まず手元のゲームプロジェクトを確認

依頼対象ゲームの正式タイトル、slug、新規/更新、ゲームのルート、現在の Web ビルドの有無、起動要件、公開日、実スクリーンショットを把握する。ゲーム開発チャット内で既に確定している情報は再質問しない。開発中のゲームを勝手に正式公開しない。

Web版が既にあるなら再エクスポート不要。HTML/JavaScript作品は `index.html` と必要な相対参照アセットを揃える。外部 CDN・サーバー・API が必要な場合は静的ホスティングで動くか確認し、秘密鍵を配布ファイルに含めない。

### 6.2 Godot の場合

Windows で使用する既知の実行ファイル：

```powershell
$godot = "$HOME\Desktop\Godot_v4.6-stable_win64.exe"
$root = "$HOME\Desktop\Gemini_test\torikago_net"
```

1. 対象ゲームの `project.godot`、`export_presets.cfg`、利用中の Godot バージョン、対応するエクスポートテンプレートを確認する。
2. Web エクスポートのプリセット名を実際の `export_presets.cfg` から取得する。無条件に `Web` と仮定しない。
3. Web に適合する Compatibility レンダラー、使用機能、音声、入力、メモリ、スレッド設定を確認。静的ホストに必要な COOP/COEP ヘッダーがあるか不明な場合は、対応可能なら非スレッド構成を検討し、実動作を確認する。既存デスクトップ版のレンダラー等を勝手に変更しない。
4. いったんゲーム開発側の別の Web 出力フォルダに `index.html` をエクスポートし、生成物をひとまとまりで検証する。サイト上の既存ファイルへ直接エクスポートしない。
5. 実機でブラウザ起動を確認した後、公開フォルダへ反映する。

コマンドの例（`$gameRoot`、`$preset`、`$exportDir` は対象ゲームに合わせて設定してから実行）：

```powershell
# 例：ゲームルートは対象ゲームの既存ディレクトリを指定する
$gameRoot = 'E:\対象ゲームの実際のルート'
$preset = '実際に存在するWebプリセット名'
$exportDir = Join-Path $env:TEMP ('torikago_web_' + (Get-Date -Format 'yyyyMMdd_HHmmss_fff'))
if (!(Test-Path -LiteralPath $godot -PathType Leaf)) { throw 'Godot not found' }
if (!(Test-Path -LiteralPath (Join-Path $gameRoot 'project.godot'))) { throw 'project.godot not found' }
if (!(Test-Path -LiteralPath (Join-Path $gameRoot 'export_presets.cfg'))) { throw 'Check Web export preset first' }
New-Item -ItemType Directory -Path $exportDir -Force | Out-Null
& $godot --headless --path $gameRoot --export-release $preset (Join-Path $exportDir 'index.html')
if ($LASTEXITCODE -ne 0) { throw 'Godot export failed' }
foreach ($name in @('index.html','index.js','index.wasm','index.pck')) {
    if (!(Test-Path -LiteralPath (Join-Path $exportDir $name) -PathType Leaf)) { throw "Missing export: $name" }
}
Get-ChildItem -LiteralPath $exportDir -File
```

既存Godot作品は `index.js`・`index.wasm`・`index.pck` のほか、音声 worklet JS、アイコン/スプラッシュ画像、ライセンス文書等を含む。出力ファイル名はプリセットにより異なる可能性があるため、実物を確認し、必要なファイルを漏らさない。

既存作品の独自 HTML は単なる自動生成ファイルではない。CRACK ARENA には開始画面、全画面、入力・タッチ操作、読み込みエラー対策、`<base href="/crack-arena/">` 等がある。そだてて、たべる。には独自の紹介・戻る導線がある。再エクスポート時は新しいローダー設定・ファイルサイズ・必要ファイルと既存 HTML の独自処理を比較して統合する。古い設定のまま WASM/PCK だけ無条件で差し替えない。

### 6.3 公開用ディレクトリへ配置

新作 `new-game` の例：

```text
public/games/new-game/
├── index.html
├── index.js           # Godotの場合
├── index.wasm         # Godotの場合
├── index.pck          # Godotの場合
└── その他必要なアセット・ライセンス
```

公開 URL は `https://torikago.net/games/new-game/`。サイトの `src/pages/` に同じURLの Astro ページを作る必要はない（競合を避ける）。

- ZIP は一度テンポラリへ展開して階層・中身を確認。不要な外側フォルダによる `.../new-game/new-game/index.html` を防ぐ。
- 既存作品更新時は対象フォルダを先にバックアップ。旧バージョンとの差分と不要になったファイルを確認し、削除は対象作品内の明確に不要なファイルに限定する。
- 相対参照（`./index.js` 等）がサブディレクトリで正しく解決されるか確認。必要ならゲーム専用の `<base href="/games/new-game/">` 等を適切に設定する。
- 巨大ファイルのサイズを確認し、GitHub/Vercel の実際の制限に抵触する場合は現行の公式制限を確認して対策する。ゲームバイナリを無断で外部ホストに移さない。
- ゲーム開発用ソース、`.godot/`、`.git/`、ログ、テスト結果、元モデルなどは公開成果物に混ぜない。

### 6.4 紹介画像

実際のプレイ画面を少なくとも1枚用意し、WebPに変換する。横長が望ましいが、正方形・縦長の場合は無理に切り抜かない。ファイル名は `new-game.webp`、補助画像は `new-game-2.webp` などとし、`public/images/works/` に置く。変換元PNGは原則として公開フォルダ外で保管する。画像が未提供の場合はカードの代替表示を利用できるが、公開前に画像要件・自動検査を確認し、画像がないのに登録パスを書かない。

### 6.5 作品登録・HTML SEO

第5章に従い `works.ts` を更新する。ゲームの `index.html` は静的公開されるため、既存4作品と同等のメタ情報をゲーム自身の HTML 内に追加する。既存の `<head>` または同等部分を確認し、重複タグを作らない。HTMLエスケープとJSONの安全なシリアライズを行う。

```html
<title>正式なゲーム名 | トリカゴ</title>
<meta name="description" content="実際のゲーム紹介文">
<link rel="canonical" href="https://torikago.net/games/new-game/">
<meta property="og:type" content="website">
<meta property="og:title" content="正式なゲーム名">
<meta property="og:description" content="実際のゲーム紹介文">
<meta property="og:url" content="https://torikago.net/games/new-game/">
<meta property="og:image" content="https://torikago.net/images/works/new-game.webp">
<meta property="og:locale" content="ja_JP">
<meta property="og:site_name" content="トリカゴ">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"VideoGame","name":"正式なゲーム名","description":"実際のゲーム紹介文","url":"https://torikago.net/games/new-game/","image":"https://torikago.net/images/works/new-game.webp","genre":"ゲームジャンル","inLanguage":"ja","gamePlatform":"Web browser"}
</script>
```

作品名、slug、説明、画像は実際の値に差し替える。ゲーム起動スクリプトやキャンバスを破壊しない。ゲームから `/works/#browser-games` へ戻れる導線を付ける。全画面操作やスマホのタッチ操作を妨げない位置にする。既存の4作品にある起動・戻る処理を参考にする。

### 6.6 サイトマップと自動監査の登録（必須）

現状の `astro.config.mjs` の主要設定は以下の通り。Astro 自体が生成するページに加え、`public/` のゲーム4作品を明示登録している。

```js
export default defineConfig({
  site: 'https://torikago.net',
  integrations: [sitemap({
    filter: (page) => !/\/(?:404(?:\.html)?|gyosei|shiho-shoshi)\/?$/.test(new URL(page).pathname),
    customPages: [
      'https://torikago.net/forklift/',
      'https://torikago.net/pig-sweeper/',
      'https://torikago.net/crack-arena/',
      'https://torikago.net/games/sodate-taberu/'
    ]
  })],
  build: { format: 'directory' }
});
```

新しい公開ゲームの絶対URLを `customPages` に追加する。既存ゲームの更新ではURLの重複を作らない。非公開・開発中で検索対象外とするものは追加しない。

`scripts/audit-site.mjs` も固定のゲーム配列・画像名・Godot作品配列を持つ。新作の場合は次の箇所を更新する（実ファイルに変更がある場合は最新版の構造を優先）。

- `games` 配列：新規ゲームの `/games/new-game/`。
- `works` 内サムネイル検査用のID配列：メイン画像を登録したゲームの `new-game`。
- Godotアセット検査用のルート配列：Godot作品であれば `/games/new-game/`。
- `pages` の組み立て、SEO/サイトマップチェックを維持。新作が検査の対象になったことをログとコードで確認。

既存の noindex、掲載停止作品、内部リンク、全既存ゲーム検査を削除・弱体化して PASS にしない。チェック数は登録作品やリンク数で変化するため、143・164という数値に固定する必要はない。

将来的にはサイトマップや監査の作品リストも `works.ts` に連動させたいが、現在の固定配列方式を前提に作業する。今回の新作公開のためだけに大規模な管理システム刷新をしない。

## 7. ローカル開発・検証

```powershell
$root = "$HOME\Desktop\Gemini_test\torikago_net"
Set-Location -LiteralPath $root
node --version
npm --version
git status --short
git branch --show-current
git log -1 --oneline
```

既存の `node_modules` が正常なら再インストール不要。必要時はロックファイルに従う `npm ci` を使い、意図しない依存更新を避ける。

```powershell
# 依存関係が未インストール、または再現性が必要な場合のみ
npm ci --no-audit --no-fund
# 開発サーバー
npm run dev
# Ctrl+C で停止後、公開前のビルド・検査
npm run build
if ($LASTEXITCODE -ne 0) { throw 'Build failed' }
node scripts/audit-site.mjs
if ($LASTEXITCODE -ne 0) { throw 'Site audit failed' }
if (Test-Path -LiteralPath 'scripts/test-midopen-guide.mjs') {
    node scripts/test-midopen-guide.mjs
    if ($LASTEXITCODE -ne 0) { throw 'Midopen guide test failed' }
}
# 必要に応じて型・Astro検査も実施（既存の警告を区別する）
# npm run astro -- check
npm run preview
```

プレビューの通常URLは `http://localhost:4321/`。別ポートが使われた場合はログに従う。プレビュー終了は Ctrl+C。

### 7.1 合格条件

| 検査 | 必要条件 |
|---|---|
| ビルド | 終了コード0、`[build] Complete!` |
| 自動品質監査 | 終了コード0、`PASS: site audit (...)`。新作も監査対象 |
| みどぺん | 導入済みならテストを実行、既存の案内・推薦・隠し要素を維持 |
| ページ | Home、Works、新規ゲーム、既存ゲーム、主要ページのルートが有効 |
| 画像 | メイン画像が実表示され、リンク先とSEO参照に誤りがない |
| ゲーム起動 | 実ブラウザで読み込み完了し、少なくとも開始・主要操作・リセット等を確認（作品仕様に合わせる） |
| 端末 | PC、対応を表明する場合はスマホ・タッチ、縦横画面も確認 |
| 既存作品 | 無関係なソース・ゲームバイナリに意図しない変更がない |
| 検索除外 | 勉強アプリの noindex・サイトマップ除外を維持 |
| 公開 | Git push 成功、Vercel Ready、公開URLでの表示・起動を確認して初めて本番公開完了 |

既知の Vite 警告：Astro 内部の `remotePattern.js` で未使用の外部インポートに関する WARN が出ることがある。2026-12-01の成功ビルドでも発生した。これは直ちにビルド失敗を意味しない。別の警告やエラーを一律無視しない。

現在の自動監査は静的生成物とロジックの検査であり、実際のWebGL描画・ゲーム操作・外部サイトの稼働・全画面での見栄え・通信ヘッダー等を完全に保証するものではない。ブラウザ実行を別途検証する。

## 8. 本番公開（既存 GitHub / Vercel 運用）

新規ホスティングの作成、ドメイン変更、Cloudflare Pages への移行は通常のゲーム公開に不要。既存 Vercel プロジェクトを利用する。自動デプロイ設定や環境変数は確認できた実環境の設定を優先し、推測で変更しない。

### 8.1 公開前

```powershell
Set-Location -LiteralPath "$HOME\Desktop\Gemini_test\torikago_net"
git remote -v
git branch --show-current
git status --short
git diff --stat
```

`origin` が `slime08/torikago`、公開ブランチが `main` であることを確認。未コミット変更や競合があれば無断上書きしない。`git fetch` でリモートの差分を確認し、必要なら人間と調整する。別プロジェクトの変更、作業用テキスト、秘密情報、不要な生成物が混入していないことを確認。

### 8.2 commit / push

以下は**公開を明示的に依頼された場合のみ**行う。実際の変更対象に応じて `git add` のパスを変更する。新規作品の例：

```powershell
# 例：new-game を実際のslugに置き換える。変更したものだけをstageする
$slug = 'new-game'
git add -- "public/games/$slug" "public/images/works/$slug.webp" src/data/works.ts astro.config.mjs scripts/audit-site.mjs README.md
if ($LASTEXITCODE -ne 0) { throw 'git add failed' }
git diff --cached --stat
git diff --cached --name-only
# 上記差分を人間またはAIが確認した後に実行
# 補助画像や他の必要な変更があれば個別に stage する
git commit -m "Publish $slug web game"
if ($LASTEXITCODE -ne 0) { throw 'git commit failed' }
git push origin main
if ($LASTEXITCODE -ne 0) { throw 'git push failed' }
```

ステージ済みの他人の変更もコミット対象になるため、事前に staged diff を必ず確認。更新作業なら旧作品の実際の `public/` パスを使う。追加・変更していない README や画像を無理に stage しなくてもよい。LF/CRLF 変換の警告は既存 Git 設定で発生し得る。勝手に全ファイルの改行を統一しない。

### 8.3 デプロイ後

[Vercel Dashboard](https://vercel.com/dashboard) で対象コミットの Production デプロイが `Ready` か確認。`git push` だけで本番成功と断定しない。

- https://torikago.net/
- https://torikago.net/works/
- https://torikago.net/sitemap-index.xml （参照先サイトマップも確認）
- 対象ゲームの正規URLと画像URL
- 既存4ゲームのURL（第4章）

新作の表示・起動、実際の画像、戻るリンクを確認する。CDNキャッシュや旧バイナリが残っていないか注意。問題がある場合は既存コミットの差分を確認して修正し、必要ならVercel上の適切なロールバックを人間と相談する。強制pushで解決しない。

## 9. みどぺん案内システム（既存機能の保護・開発中の状態）

### 9.1 v1.0（ローカル実機確認済み）

`src/components/MidopenGuide.astro`、`public/midopen-guide.mjs`、`src/layouts/Layout.astro`、`scripts/test-midopen-guide.mjs` で構成。

- 右下の案内ボタンに既存 `midopen-front.png` を表示。クリックで開閉し、ゲーム一覧、新作、ランダム推薦、会話、キャラクター、YouTubeを案内。
- 季節による会話（春3〜5月、夏6〜8月、秋9〜11月、冬12〜2月）。
- 隠しみどぺんは `/about/`、`/works/`、`/character/` のフッター付近に3体。発見記録は localStorage の `midopen-secrets-v1` に保存。ログイン・サーバー不要。
- 公開中のゲームを `works.ts` から自動抽出。新作公開時に別の推薦リストを手書きしない。
- キーボード操作、Escape閉じ、スマホの小型ボタンとスクロール可能なパネルを維持。
- `Layout.astro` を通る公式ページに表示し、`public/` のゲーム・勉強アプリには追加しない。プレイ操作の妨げを避ける。
- ローカル適用時の検査：案内8チェック、サイト164チェック PASS。GitHub push・本番反映は未確認。

### 9.2 v1.1（パッチ配布済み、適用未確認）

パッケージ名：`torikago_midopen_v11_20261201.zip`。3ファイルの変更（`MidopenGuide.astro`、`midopen-guide.mjs`、`test-midopen-guide.mjs`）。

| 端末のローカル時刻 | 状態 |
|---|---|
| 06:00〜09:59 | 朝の挨拶 `morning` |
| 10:00〜16:59 | 活動 `active` |
| 17:00〜21:59 | リラックス `relax` |
| 22:00〜翌05:59 | 居眠り `sleep` |

CSS呼吸・傾き・Zzz、クリック起床、起床から60秒の期限後かつ案内が閉じている場合に再び居眠り、15秒間隔・visibilitychangeで状態更新、`prefers-reduced-motion` 対応。現段階では既存静止画像をCSSで動かす。ロジックテストは19チェックを想定するが、実機成功ログなし。

新作公開作業でこのパッチの再適用やロールバックは不要。対象PCで現状を確認して維持する。

### 9.3 3D由来の画像素材（A方式、現在開発中）

ユーザーが選択した方式：ブラウザで3Dモデルを常時描画せず、VRM/FBXの既存モデルから透過画像を生成して切り替える。画像生成AIでキャラクターデザインを作り直さない。元モデルは不変。

- 使用素材：提供された `Torikago(1).vrm`（VRM 0.x）、`Torikago(1).fbx`、`TorikagoTex(1).png`、`midopen.zip`。素材は開発用であり新作公開時に再添付する必要はない。
- 表情キー：`A`, `Blink`, `Blink_L`, `Blink_R`, `E`, `I`, `LookDown`, `LookLeft`, `LookRight`, `LookUp`, `O`, `U`, `jawOpen`。喜怒哀楽の独自表情は別途作成が必要。
- 基本表情：Blender 4.4.3 の実機レンダリング・ピクセル差分測定成功。正面カメラは180度。
- v3の問題：肩・腕を過剰に変形し、腕が胴体へ埋まった。v4は `UpperArm_L` の方向計算の assertion で停止。
- ユーザー指示により、いきなり完成ポーズを作らず、各関節の段階的可動テストを先に実施。v1は16ボーン・480ケース、v2は実用37ケース・111画像。結果ZIP `081202_153641_964.zip`（2026-12-02）をレビュー済み。
- 上腕を下げるローカル回転は左 `Z +`、右 `Z -`。肩を固定し、実測で確認した軸を使用。すべての人間用ボーンがメッシュ変形に有効とは限らない。
- ユーザーはA案（採用角度を固定して実用素材を生成）を承認。通常両腕60度、案内 `guide_40`（左上腕Z+40、右上腕Z+40）、歩行候補は左右太ももX±20度。歩行素材では腕60度を使用するため、組合せとしての見た目は未確認。
- 最新配布：`midopen_sprite_builder_v5.zip`。`neutral`, `blink`, `talk`, `surprise`, `sleep`, `guide`, `walk_left`, `walk_right`, `look_left`, `look_right` の10枚（512×512透過PNG）と `report.json` を出力予定。
- 実機結果の保存先：`$HOME\Downloads\midopen_sprite_final\`。日時付き結果ZIPをレビューしてから採用画像を決める。現段階で v5 の生成成功、歩行の自然さ、サイト組み込みは未確認。v5の閉眼 `sleep` は `blink` と同じ基本ポーズ・表情であり、独立した居眠りポーズはまだ未実装。

実用素材が合格した後、同じ構図・足元基準・透明背景で軽量WebP化し、案内役の状態に応じて切り替える。サイト側の具体的な新規素材パスはまだ確定していない。既存画像を勝手に置換せず、案内パッチとの統合を別途テストする。

今後の構想（未実装）：季節イベントの衣装、散歩・釣り・休憩、歩行アニメーション、収集図鑑、ミニゲーム。Web公開依頼と無関係であれば、これらを新作登録作業に混ぜない。

## 10. AI がローカルファイルにアクセスできない場合

### 10.1 このREADMEだけで分かること／分からないこと

このREADMEで、配置先、作品データ形式、既存URL、公開ルール、品質検査、禁止事項は理解できる。実際のゲームの Web 成果物、未コミットの変更、最新ソース全文、Git/Vercelへの書き込み権限は含まれない。

ゲーム開発AIが既にゲームのファイルを持っている場合、追加でサイト全体を渡し直す必要は原則ない。対象PCでサイトの最新ファイルを読み取れるAIは直接調査する。クラウドAIで読み取れない場合は、以下の最小限の取得用スクリプトを提示してもらう。READMEを読んだだけで最新ソースが一致するとみなさない。

### 10.2 サイトの最小引き継ぎ ZIP（読み取り専用）

以下は現在の設定・登録データ・監査・案内コード・Git状態を取得する例。巨大なWASM/PCK、全画像、`.git`、`.env`、認証情報、依存フォルダを収集しない。ローカルのPowerShellで実行する。

```powershell
$root = "$HOME\Desktop\Gemini_test\torikago_net"
$stamp = Get-Date -Format 'yyyyMMdd_HHmmss_fff'
$tmp = Join-Path $env:TEMP "torikago_handoff_$stamp"
$zip = Join-Path "$HOME\Downloads" "torikago_handoff_$stamp.zip"
New-Item -ItemType Directory -Path $tmp -Force | Out-Null
$files = @(
    'README.md','package.json','package-lock.json','astro.config.mjs','tsconfig.json',
    'src/data/works.ts','src/pages/index.astro','src/pages/works.astro',
    'src/layouts/Layout.astro','src/styles/global.css','src/components/MidopenGuide.astro',
    'public/midopen-guide.mjs','public/robots.txt',
    'scripts/audit-site.mjs','scripts/test-midopen-guide.mjs'
)
foreach ($rel in $files) {
    $src = Join-Path $root $rel
    if (Test-Path -LiteralPath $src -PathType Leaf) {
        $dest = Join-Path $tmp $rel
        New-Item -ItemType Directory -Path (Split-Path -Parent $dest) -Force | Out-Null
        Copy-Item -LiteralPath $src -Destination $dest
    }
}
Push-Location -LiteralPath $root
try {
    @('HEAD:', (git log -1 --oneline), 'BRANCH:', (git branch --show-current),
      'STATUS:', (git status --short), 'NODE:', (node --version), 'NPM:', (npm --version)) |
      Out-File -LiteralPath (Join-Path $tmp 'site_state.txt') -Encoding utf8
    Get-ChildItem -LiteralPath (Join-Path $root 'public') -Recurse -File |
      ForEach-Object { "{0}`t{1}" -f $_.FullName.Substring($root.Length+1), $_.Length } |
      Out-File -LiteralPath (Join-Path $tmp 'public_inventory.txt') -Encoding utf8
} finally { Pop-Location }
Compress-Archive -Path (Join-Path $tmp '*') -DestinationPath $zip
Write-Host "HANDOFF: $zip"
```

既存ゲームの更新であれば、対象ゲームの最新 `index.html`、Web出力ファイル一覧・必要に応じて対象ゲームのZIPも取得する。全サイトの素材を毎回要求する必要はない。

### 10.3 安全な配布パッチの作成規約

ローカル操作できないAIが配布する場合は、差分ファイル・`manifest.json`（相対パス・適用前SHA256・適用後SHA256）・`apply_patch.ps1`・変更説明を1つのZIPにまとめるのが既存運用。新規ファイルの適用前ハッシュは `null`。

- 適用前に全対象ファイルのハッシュを照合。すべて一致するか、既に適用後ハッシュである場合だけ変更する。想定外のローカル変更が1つでもあれば書き込み前に停止。
- 変更対象を `$HOME\Downloads\torikago_backup_<日時>` 等にバックアップ。ZIPパストラバーサルや対象ルート外への書き込みを禁止。
- ビルド・監査・適用後ハッシュ照合を実行。失敗時は変更対象を元に戻し、新規追加分のみ撤去する。失敗した `dist/` を公開しない。再実行は安全かつ冪等にする。
- PowerShellは UTF-8 BOM **1個のみ**（先頭バイト `EF BB BF` の後に `param`）、CRLF。以前二重BOMで `param` がコマンドとして解釈されたため、配布前にバイト検査する。`$ErrorActionPreference = 'Stop'` と外部コマンドの `$LASTEXITCODE` 検査を使用する。
- 可能ならWindows PowerShellの `Parser.ParseFile` で構文を検査。Python上での構文チェックだけでPowerShell実機合格としない。
- 実機検証できないAIは検証済み範囲と未検証範囲を明示する。実行ログ・必要に応じて結果ZIPを1回の操作で生成できるようにする。

### 10.4 AI の完了報告の形式

作業を終えたら、最低限以下を報告する。

```text
対象作品：
新規／更新：
ID・正規URL：
Web成果物の配置先：
変更ファイル一覧：
既存機能への影響：
公開日・掲載状態：
使用したスクリーンショット：
ビルド結果：PASS / FAIL / 未実行
自動監査結果：PASS / FAIL / 未実行（件数）
PCブラウザ起動：PASS / FAIL / 未検証
スマホ動作：PASS / FAIL / 対象外 / 未検証
Gitコミット・push：
Vercel Production Ready：
本番URLの実動作：
未完了・次の作業：
```

ローカル実装・ビルド・GitHub push・本番反映・ブラウザ実動作を区別する。ユーザーに渡す操作コマンドは既存の固定パスを利用し、同じ情報を何度も質問しない。

## 11. README の維持と今後の改善

新規ゲームを追加した場合、作品一覧・画像一覧・自動検査仕様が変わった場合、公開コミットやみどぺん実装状態が変わった場合は、このREADMEの該当箇所を更新する。実際に確認した日付と未確認状態を明記する。

将来の改善候補：作品別紹介ページと補助画像ギャラリー、ゲーム推薦、アクセス解析・Search Console、公開登録の自動化、更新履歴、Steam・多言語対応、サイト内で暮らすみどぺん。これらは新作Web公開の前提条件ではない。

## 12. 公式リンク

- 公式サイト：https://torikago.net/
- 制作物一覧：https://torikago.net/works/
- キャラクター：https://torikago.net/character/
- 利用ガイドライン：https://torikago.net/guidelines/
- GitHub：https://github.com/slime08/torikago
- YouTube：https://www.youtube.com/@%E3%83%88%E3%83%AA%E3%82%AB%E3%82%B4-oAo
- X：https://x.com/TorikagoNoAka

---

**更新根拠（2026-12-02）：** 元README、当初 `src.zip` と設定ファイル、サイト改善第1〜5工程の配布パッチ、全4作品の画像登録パッチ、2026-12-01の実機ビルド・自動監査・Git pushログ、みどぺん案内 v1.0/v1.1 の配布ソースと v1.0 実機ログ、可動テスト v2 の結果、素材生成 v5 の配布ソース。実際の最新Windows作業ツリーやVercelの現在状態を直接取得したものではない。実作業では現行ソースを優先し、差異をこのREADMEにも反映する。


## 13. 商店街ミステリー Web 公開準備（2026-12-02）

- 2026-12-02 の結果ZIP `detective_web_review_081202_164246_939.zip` で Godot 4.6 の Web export 成功、日本語フォントおよび `lang/ja.json` と `lang/tutorial.json` の同梱を確認。非スレッド構成。ブラウザ実行は未確認。
- ローカル公開先 `/games/shopping-district-mystery/`。本パッチで作品情報、実プレイ画像2枚、ゲームHTMLのSEO・戻るリンク、サイトマップ・監査対象を追加する。公開日は暫定、Git push・Vercel Ready・本番確認は未実施。
- 10事件の経営モードと練習モード。スマホ未検証。Windows版の表示タイトルは Career v4（依頼カードに★を表示する実装）。
- 既存の未コミット変更（みどぺん等）は保持し、他の変更を一括コミットしない。
