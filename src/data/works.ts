// 作品情報の編集はこのファイルに集約します。
export interface Work {
  id: string;
  category: 'game' | 'tool' | 'video' | 'webapp' | 'learning';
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
// dateProvisional: 「そだてて、たべる。」の公開日は要確認。
export const works: Work[] = [
  {"id": "sharoshi", "title": "社労士ドリル", "publishedAt": "2026-12-28", "announce": true, "category": "learning", "url": "/sharoshi/", "description": "社会保険労務士試験10年分の過去問を収録。一問一答、択一式、選択式で学び、苦手な問題を復習できます。", "visible": true, "status": "released", "tags": ["法律", "労働・社会保険"]},
  {"id": "shiho-shoshi", "title": "司法書士ドリル", "category": "learning", "url": "/shiho-shoshi/", "description": "過去問を一問一答と本番形式で練習。条文を確認しながら苦手な論点を復習できます。", "visible": true, "status": "released", "tags": ["法律"]},
  {"id": "security-drill", "title": "情報セキュリティドリル", "category": "learning", "url": "/security-drill/", "description": "情報処理安全確保支援士と旧試験の問題を、年度・科目・分野から選べます。", "visible": true, "status": "released", "tags": ["情報処理"]},
  {"id": "caremane", "title": "ケアマネドリル", "category": "learning", "url": "/caremane/", "description": "第24〜28回の問題冊子を見ながら本番形式で解答。選択肢ごとの解説を確認できます。", "visible": true, "status": "released", "tags": ["介護"]},
  {"id": "statistics-drill", "title": "統計ドリル", "category": "learning", "url": "/statistics-drill/", "description": "データの読み方から確率や推定まで。難易度を選び、図表や計算問題に取り組めます。", "visible": true, "status": "released", "tags": ["統計"]},
  {
    "id": "forklift",
    "thumbnail": "/images/works/forklift.webp",
    "genre": "倉庫整理パズル",
    "devices": "PC・スマホ（対応設計）",
    "category": "game",
    "title": "フォークリフト倉庫パズル",
    "url": "/forklift/",
    "description": "フォークリフトで段ボールを運び、倉庫を片付けるパズルゲーム。ドット絵を積み重ねた疑似3D（スプライトスタッキング）で描画しています。",
    "tags": [
      "JavaScript",
      "Canvas",
      "Sprite Stacking"
    ],
    "features": [
      "車体＋フォークの2マス操作。1マス通路では旋回できない",
      "箱6個を緑のゾーンに並べたらクリア",
      "アンドゥ・リセット対応、スマホでも遊べる"
    ],
    "visible": true,
    "status": "released",
    "publishedAt": "2026-11-25",
    "announce": true,
    "featuredOrder": 1
  },
  {
    "id": "pig-sweeper",
    "thumbnail": "/images/works/pig-sweeper.webp",
    "genre": "推理パズル",
    "devices": "PC・スマホ（対応設計）",
    "category": "game",
    "title": "Pig Sweeper",
    "url": "/pig-sweeper",
    "description": "黒ブタが主役のマインスイーパ風パズル。ブタを歩かせてリンゴを食べ、地雷を踏まないように進もう。盤面は必ず解けるよう生成されるので、運ではなく推理で勝負できる。",
    "tags": [
      "JavaScript"
    ],
    "features": [],
    "visible": true,
    "status": "released",
    "publishedAt": "2026-11-30",
    "announce": true
  },
  {
    "id": "crack-arena",
    "thumbnail": "/images/works/crack-arena.webp",
    "genre": "TPS・バトルロイヤル",
    "devices": "PC・スマホ（横画面）",
    "category": "game",
    "title": "CRACK ARENA",
    "url": "/crack-arena/",
    "description": "三人称視点のバトルロイヤル・シューター。時間とともに崩壊していくステージで、最後の1人を目指す。弾速は遅めに設計されており、偏差打ち（リードショット）の読み合いが勝負を分ける。制限時間5分、対戦相手はNPC 9人。",
    "tags": [
      "Godot"
    ],
    "features": [],
    "visible": true,
    "status": "released",
    "publishedAt": "2026-11-30",
    "announce": true,
    "featuredOrder": 2
  },
  {
    "id": "sodate-taberu",
    "thumbnail": "/images/works/sodate-taberu.webp",
    "genre": "育成シミュレーション",
    "devices": "PC推奨・スマホ未検証",
    "category": "game",
    "title": "そだてて、たべる。",
    "url": "/games/sodate-taberu/",
    "description": "ヒヨコを育てて、立派な鶏になったら料理して食べる育成シミュレーション。育て方によって最後の料理が変わる（唐揚げ／焼き鳥／親子丼／ローストチキン／出汁スープ）。1周5〜10分のお手軽プレイで、料理図鑑のコンプリートを目指そう。",
    "tags": [
      "Godot"
    ],
    "features": [],
    "visible": true,
    "status": "released",
    "publishedAt": "2026-12-01",
    "announce": true,
    "dateProvisional": true
  },
  {
    "id": "shopping-district-mystery",
    "thumbnail": "/images/works/shopping-district-mystery.webp",
    "genre": "推理・探偵事務所経営",
    "devices": "PC推奨・スマホ未検証",
    "category": "game",
    "title": "商店街ミステリー",
    "url": "/games/shopping-district-mystery/",
    "description": "依頼人から事件を引き受け、証言と証拠の矛盾から犯人を見つける、自動生成型の推理・探偵事務所経営ゲーム。10件の事件を通じて評判を高めよう。",
    "tags": [
      "Godot"
    ],
    "features": [
      "事件を自動生成し、複数の証言・証拠から犯人を推理",
      "依頼料・調査費・成功報酬と評判を管理",
      "10事件の経営モードと練習モード"
    ],
    "visible": true,
    "status": "released",
    "publishedAt": "2026-12-02",
    "announce": true,
    "dateProvisional": true
  },
  {
    "id": "momotaro",
    "thumbnail": "/images/works/momotaro.webp",
    "genre": "物理演算アクション",
    "devices": "PC推奨・スマホ未検証",
    "category": "game",
    "title": "桃太郎紙人形アクション",
    "url": "/games/momotaro/",
    "description": "色鉛筆で描かれた紙人形たちが織りなす、昔話「桃太郎」のアクションゲーム。剣を自由に振り回し、犬・猿・雉と協力して鬼ヶ島を目指そう。物理演算を利用した独特の剣操作で、敵ごとに異なる攻略を楽しめます。",
    "tags": [
      "Godot"
    ],
    "features": [
      "全9章の紙人形劇と5種類の敵との戦闘",
      "ドラッグやクランクによる剣操作",
      "通常・激ムズの2難易度"
    ],
    "visible": true,
    "status": "released",
    "publishedAt": "2026-12-06",
    "announce": true,
    "dateProvisional": false
  },
  {
    "id": "ocr-whisper",
    "category": "tool",
    "title": "OCR_Whisper_LMStudio",
    "url": "https://github.com/slime08/OCR_Whisper_LMStudio",
    "description": "OCR・音声認識・LLMを組み合わせたツール。画像からテキスト抽出、音声文字起こし、LLM応答を統合。",
    "tags": [],
    "visible": true,
    "status": "released"
  },
  {
    "id": "yt-overlay",
    "category": "tool",
    "title": "YT-Live-Chat-Overlay",
    "url": "https://github.com/slime08/YT-Live-Chat-Overlay",
    "description": "YouTubeライブ配信のチャットをOBSでオーバーレイ表示するツール。WebSocket経由でリアルタイム配信。",
    "tags": [],
    "visible": true,
    "status": "released"
  },
  {
    "id": "zundamon",
    "category": "tool",
    "title": "ずんだもん自動化",
    "url": "https://github.com/slime08/zundamon-automation",
    "description": "ずんだもんを使った動画自動生成ツール。VOICEVOX音声合成、リップシンク、字幕生成を自動化。",
    "tags": [],
    "visible": true,
    "status": "released"
  },
  {
    "id": "youtube",
    "category": "video",
    "title": "トリカゴ YouTube チャンネル",
    "url": "https://www.youtube.com/@%E3%83%88%E3%83%AA%E3%82%AB%E3%82%B4-oAo",
    "description": "みどぺんが登場する動画コンテンツを公開しています。\n          チャンネル登録よろしくお願いします。",
    "tags": [],
    "visible": true,
    "status": "released"
  },
  {
    "id": "postnavi",
    "category": "webapp",
    "title": "PostNavi",
    "url": "https://postnavi-clean.vercel.app/",
    "description": "ポスティング業務向けの記録・ルート追跡アプリ。現在地を地図上で確認しながら配布数やメモを記録できます。",
    "tags": [
      "React Native",
      "Supabase",
      "Mapbox"
    ],
    "features": [
      "地図上で現在地をリアルタイム追跡",
      "ポスティング数・メモを記録",
      "Mapbox APIでルートを道路にスナップ",
      "履歴をCSV出力"
    ],
    "visible": false,
    "status": "suspended"
  },
  {
    "id": "visit-booking",
    "category": "webapp",
    "title": "訪問予約管理",
    "url": "https://visit-booking-mvp.vercel.app/",
    "description": "訪問整体や家事代行などの訪問サービス事業者向け予約管理システム。顧客との予約をスムーズに管理できます。",
    "tags": [
      "Next.js",
      "Supabase",
      "TypeScript"
    ],
    "features": [
      "カレンダー表示で予約状況を確認",
      "空き枠URLを顧客に共有（ログイン不要）",
      "翌日の予約を自動リマインド通知",
      "デモアカウントで試用可能"
    ],
    "visible": false,
    "status": "suspended"
  }
];

export const publicWorks = works.filter(w => w.visible && w.status !== 'suspended');
export const featuredWorks = publicWorks.filter(w => w.featuredOrder !== undefined)
  .sort((a,b) => a.featuredOrder! - b.featuredOrder!).slice(0,2);
export const releaseNews = publicWorks.filter(w => w.status === 'released' && w.announce && w.publishedAt)
  .sort((a,b) => b.publishedAt!.localeCompare(a.publishedAt!));
