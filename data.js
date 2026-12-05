/* ==========================================================================
   Trade Atlas — Concise Reference Data
   ========================================================================== */

window.TRADE_ATLAS_DATA = {
  timeframeStyles: [
    {
      id: "scalping",
      name: "スキャルピング",
      horizon: "数秒〜数分",
      markets: ["株", "FX", "仮想通貨"],
      targetMove: "数ティック〜10pips",
      primaryTools: "板・歩み値・1分足・VWAP",
      pros: "持ち越しリスクなし・毎日機会あり",
      cons: "手数料負荷大・張り付き必須",
      suitability: "即断即決が得意・画面監視できる人"
    },
    {
      id: "day",
      name: "デイトレード",
      horizon: "数分〜当日引け",
      markets: ["株", "FX", "仮想通貨"],
      targetMove: "0.5〜3% / 20〜80pips",
      primaryTools: "5〜15分足・VWAP・前日高安値",
      pros: "翌日の窓開けリスク回避",
      cons: "日中監視が必要・過剰売買に注意",
      suitability: "特定時間帯に集中できる人"
    },
    {
      id: "swing",
      name: "スイング",
      horizon: "数日〜数週間",
      markets: ["株", "FX", "仮想通貨"],
      targetMove: "5〜20% / 100〜400pips",
      primaryTools: "日足・4H足・水平線・出来高",
      pros: "兼業と両立しやすい・コスト比小",
      cons: "夜間・週末のギャップリスク",
      suitability: "兼業トレーダーに最もバランス良"
    },
    {
      id: "position",
      name: "ポジション・長期",
      horizon: "数ヶ月〜数年",
      markets: ["株", "仮想通貨", "FX"],
      targetMove: "30%〜数倍",
      primaryTools: "PBR・PER・ROE・金利・需給",
      pros: "複利最大化・コストと手間が最小",
      cons: "大きな含み損（-20〜50%）への耐性要",
      suitability: "資産形成・分析重視の人"
    }
  ],

  sectorPbrTable: [
    {
      sector: "銀行・保険",
      pbr: "0.5〜1.1倍",
      per: "8〜14倍",
      roe: "6〜10%",
      reason: "自己資本規制で純資産が厚い。金利上昇で再評価されやすい。"
    },
    {
      sector: "鉄鋼・海運・化学",
      pbr: "0.5〜1.2倍",
      per: "6〜15倍",
      roe: "5〜12%",
      reason: "大型設備＋景気循環株。好況天井の超低PERに注意。"
    },
    {
      sector: "総合商社・卸売",
      pbr: "0.8〜1.8倍",
      per: "9〜14倍",
      roe: "10〜15%",
      reason: "累進配当・自社株買いでPBR1倍超えが定着。"
    },
    {
      sector: "自動車・輸送機器",
      pbr: "0.6〜1.3倍",
      per: "7〜12倍",
      roe: "7〜12%",
      reason: "為替感応度とEV投資負担で倍率は控えめ。"
    },
    {
      sector: "食品・日用品・小売",
      pbr: "1.2〜3.0倍",
      per: "15〜28倍",
      roe: "8〜14%",
      reason: "安定CFとブランド力で高PBRを許容。"
    },
    {
      sector: "半導体・精密機器",
      pbr: "2.0〜6.0倍",
      per: "18〜35倍",
      roe: "12〜22%",
      reason: "高収益・高技術障壁。在庫サイクルの波に注意。"
    },
    {
      sector: "IT・SaaS",
      pbr: "2.5〜10倍+",
      per: "20〜50倍+",
      roe: "15〜30%",
      reason: "固定資産が少なくBPS小。PSRや売上成長率で評価。"
    }
  ],

  pbrChecklist: [
    {
      id: "chk-roe",
      title: "ROE 8%以上（または改善傾向）",
      desc: "資本コスト8%超がPBR1倍超えの基準"
    },
    {
      id: "chk-assets",
      title: "純資産が現金・換金性の高い資産中心",
      desc: "老朽設備・滞留在庫・過大のれんを除外"
    },
    {
      id: "chk-profit",
      title: "営業利益・営業CFが継続黒字",
      desc: "赤字続きだとBPSが減り割安が崩れる"
    },
    {
      id: "chk-catalyst",
      title: "増配・自社株買い・DOE等の改善策あり",
      desc: "再評価のきっかけ（カタリスト）が明確"
    },
    {
      id: "chk-sector",
      title: "同業平均・自社過去5年レンジ比で割安",
      desc: "絶対値1倍割れだけでなく相対比較"
    },
    {
      id: "chk-governance",
      title: "政策保有株売却などガバナンス改善姿勢",
      desc: "経営陣の株価意識・IR変化を確認"
    },
    {
      id: "chk-debt",
      title: "有利子負債が過大でない",
      desc: "自己資本比率・金利上昇耐性を確認"
    }
  ],

  stockStrategies: [
    {
      name: "バリュー × カタリスト",
      horizon: "数ヶ月〜数年",
      marketTag: "割安修正",
      summary: "低PBR・潤沢現金の銘柄に、株主還元などの変化が起きた初動を狙う。",
      entry: "PBR1倍割れ＋営業黒字＋増配・自社株買い発表",
      exit: "目標PBR/PER到達で分割利確・前提崩れで撤退",
      pitfall: "材料のない万年割安株（バリュートラップ）"
    },
    {
      name: "成長株ブレイクアウト",
      horizon: "数週〜数ヶ月",
      marketTag: "モメンタム",
      summary: "好業績成長株の保ち合い上抜け（新高値）を出来高付きで追う。",
      entry: "ベース上抜け＋平均1.5倍以上の出来高",
      exit: "起点から-7〜8%で即損切・25/50日線割れで利確",
      pitfall: "下落相場でのブレイクはダマシ連発"
    },
    {
      name: "決算PEAD（決算後ドリフト）",
      horizon: "数日〜数週間",
      marketTag: "イベント",
      summary: "サプライズ好決算後に数週間続く上昇トレンドに乗る。",
      entry: "決算跨ぎは避け、翌日ギャップ後の押し目・高値更新",
      exit: "決算ギャップ安値割れで損切・勢い鈍化で利確",
      pitfall: "好決算でも市場期待に届かず出尽くし急落"
    },
    {
      name: "トレンド押し目スイング",
      horizon: "数日〜2週間",
      marketTag: "順張り",
      summary: "上昇トレンド中の一時的な押しをサポート帯で拾う。",
      entry: "25日線・前回高値付近での下ヒゲ陽線＋出来高再増",
      exit: "サポート割れで損切・RR 1:2以上で分割利確",
      pitfall: "下落転換初動を押し目と誤認してナンピン"
    },
    {
      name: "板読み・VWAPデイトレ",
      horizon: "数分〜当日",
      marketTag: "短期需給",
      summary: "寄付き直後（9:00〜10:30）にVWAPと厚い板の消化を読む。",
      entry: "出来高急増銘柄のVWAP上抜け支持・節目板突破",
      exit: "VWAP割れで即撤退・引け前までに必ず決済",
      pitfall: "含み損を持ち越して塩漬けスイング化"
    },
    {
      name: "セクターローテーション",
      horizon: "数週〜数ヶ月",
      marketTag: "マクロ連動",
      summary: "金利・景気局面に合わせ資金流入が強い業種へ乗り換える。",
      entry: "指数比で強い業種ETF・主力株のトレンド初動",
      exit: "相対強度（RS）低下や金利トレンド変化で移行",
      pitfall: "サイクル転換に遅れて高値掴み"
    }
  ],

  fxStrategies: [
    {
      name: "ロンドン・ブレイクアウト",
      horizon: "数時間",
      marketTag: "時間帯",
      summary: "東京時間の狭いレンジを欧州勢参入（16〜17時）で抜ける波を狙う。",
      entry: "東京高安値の15分足実体抜け後のリテスト反発",
      exit: "レンジ中央〜反対側で損切・RR 1:1.5〜2で利確",
      pitfall: "初動のダマシ（ストップ狩り）への飛び乗り"
    },
    {
      name: "東京仲値（ゴトー日）",
      horizon: "8:30〜10:30",
      marketTag: "実需フロー",
      summary: "5・10日・月末の9:55に向けたUSD/JPYのドル買い実需を狙う。",
      entry: "8:00〜9:00の上昇確認、または9:55通過後の反落",
      exit: "9:55直前で買い決済・直近安値割れで即損切",
      pitfall: "前夜の米指標や要人発言で無効化される日も多い"
    },
    {
      name: "MTF押し目・戻り売り",
      horizon: "デイ〜スイング",
      marketTag: "王道順張り",
      summary: "上位足（日足/4H）で方向を決め、下位足（1H/15M）で反転を待つ。",
      entry: "上位足サポート＋下位足の安値切り上げ（ダウ転換）",
      exit: "下位足直近安値下で損切・上位足高値手前で利確",
      pitfall: "上位足がレンジなのに下位足で順張りしてしまう"
    },
    {
      name: "水平線レンジ逆張り",
      horizon: "デイ〜スイング",
      marketTag: "レンジ特化",
      summary: "相場の約7割を占めるレンジの上下限での反発を取る。",
      entry: "日足/4H水平線でピンバー・RSI逆行を確認して反転狙い",
      exit: "水平線ブレイクで即損切・レンジ中央〜反対側手前で利確",
      pitfall: "ブレイク時に粘ってトレンドに巻き込まれる"
    },
    {
      name: "金利差ファンダ・スイング",
      horizon: "数週〜数ヶ月",
      marketTag: "マクロ駆動",
      summary: "FRB・日銀・ECBの利上げ/利下げ差による大トレンドに乗る。",
      entry: "中銀スタンス転換の初期に日足ブレイク・押し目で構築",
      exit: "金利見通しの変化・週足節目到達で段階縮小",
      pitfall: "指標発表瞬間の飛び乗り（スプレッド急拡大）"
    },
    {
      name: "低レバ・スワップ運用",
      horizon: "数ヶ月〜年",
      marketTag: "金利収入",
      summary: "実効レバ1〜2倍で高金利通貨を保有しスワップと差益を狙う。",
      entry: "VIX低下・リスクオン基調で分散エントリー",
      exit: "金融危機・リスクオフ円高兆候で縮小",
      pitfall: "高レバ運用で数日の暴落により1年分が吹き飛ぶ"
    }
  ],

  fxPairs: [
    {
      pair: "USD/JPY",
      volatility: "中〜高",
      spread: "最狭",
      profile: "日米金利差・仲値・日銀会合に敏感。トレンドが続きやすい。"
    },
    {
      pair: "EUR/USD",
      volatility: "中",
      spread: "世界最狭",
      profile: "取引量世界一で水平線が素直に効く。欧州〜NY時間が主戦場。"
    },
    {
      pair: "GBP/JPY",
      volatility: "極高",
      spread: "やや広",
      profile: "値動きが荒くヒゲが長い。広い損切り幅＋低ロットが必須。"
    },
    {
      pair: "AUD/USD",
      volatility: "中",
      spread: "狭い",
      profile: "資源価格・中国指標・世界株のリスク選好に連動。"
    },
    {
      pair: "EUR/GBP",
      volatility: "低〜中",
      spread: "狭〜中",
      profile: "欧州・英国の連動性が高くレンジになりやすい。"
    }
  ],

  cryptoStrategies: [
    {
      name: "現物DCA（積立）＋サイクル",
      horizon: "1〜4年",
      marketTag: "資産形成",
      summary: "高ボラを逆手に取り、主要銘柄を定額積立で取得単価を平準化。",
      entry: "BTC・ETHなど大型現物を毎週/毎月機械的に購入",
      exit: "過熱期（MVRV高水準・熱狂時）に段階的リバランス",
      pitfall: "草コインでDCAすると二度と戻らないリスク"
    },
    {
      name: "ATR基準トレンドフォロー",
      horizon: "数日〜数週間",
      marketTag: "順張り",
      summary: "広いストップ幅（ATR基準）＋小ロットで仮想通貨の大きな波に乗る。",
      entry: "日足/4Hレンジ上抜け・20/50EMA押し目＋出来高増",
      exit: "ATR×2〜3倍で損切・高値更新ごとに分割利確",
      pitfall: "株やFX並みの狭い損切り幅でヒゲ刈り連発"
    },
    {
      name: "FR・建玉（OI）逆張り",
      horizon: "数時間〜数日",
      marketTag: "先物需給",
      summary: "無期限先物の資金調達率（FR）と建玉（OI）の偏りから清算連鎖を読む。",
      entry: "高FR＋OI急増の天井警戒、または急落清算後のFRマイナス反発",
      exit: "FRの平常化（0.01%付近）・清算一巡で利確",
      pitfall: "強気バブル期の単純ショートは踏み上げ危険"
    },
    {
      name: "デルタニュートラル（FR裁定）",
      horizon: "数週〜数ヶ月",
      marketTag: "裁定運用",
      summary: "現物買い＋先物1倍ショートで価格変動を相殺し、プラスFRを受け取る。",
      entry: "強気相場でプラスFRが年率10%超で継続する局面",
      exit: "FRマイナス転換前に同時決済（往復手数料考慮）",
      pitfall: "取引所破綻・ハッキング・急騰時のショート維持管理"
    },
    {
      name: "オンチェーン分析",
      horizon: "数ヶ月〜年",
      marketTag: "固有データ",
      summary: "MVRVや取引所入出金・長期保有者動向から大底・天井圏を把握。",
      entry: "MVRV割安圏＋取引所出金超過の蓄積期に分割購入",
      exit: "長期保有者の利確急増・MVRV過熱圏でリスク縮小",
      pitfall: "短期タイミングには遅行・ETFカストディ移動の誤読"
    },
    {
      name: "ETF資金フロー＆イベント",
      horizon: "数日〜数週間",
      marketTag: "需給テーマ",
      summary: "米現物ETFの日次純流入や大型アップグレードに沿った資金循環に乗る。",
      entry: "連続ETF純流入・大型材料前のトレンド初動",
      exit: "イベント直前〜当日で事実売り（Sell the news）前に利確",
      pitfall: "終盤のミームコイン飛び乗りで出口流動性になる"
    }
  ],

  technicalPatterns: [
    {
      category: "price-action",
      svgKey: "pinbar",
      name: "ピンバー",
      signal: "反転示唆",
      signalType: "bull",
      desc: "実体が小さく、片側に2〜3倍の長いヒゲを持つ反転足。",
      tip: "要点：日足/4Hの水平線やMAと重なる位置でのみ有効。"
    },
    {
      category: "price-action",
      svgKey: "engulfing",
      name: "包み足",
      signal: "強い転換",
      signalType: "bull",
      desc: "直前のローソク足を完全に包み込む大陽線／大陰線。",
      tip: "要点：出来高増加を伴うと信頼度が高い。"
    },
    {
      category: "chart-pattern",
      svgKey: "double-bottom",
      name: "ダブルボトム",
      signal: "底打ち上昇",
      signalType: "bull",
      desc: "同水準の安値を2回試した後、ネックライン上抜けで完成。",
      tip: "目標：安値〜ネックライン幅を上に投影。突破前の先走り注意。"
    },
    {
      category: "chart-pattern",
      svgKey: "head-shoulders",
      name: "三尊天井",
      signal: "天井下落",
      signalType: "bear",
      desc: "中央の山が最も高く、右肩で高値更新失敗→ネック割れで下落。",
      tip: "要点：下抜け後のネックライン戻り（リテスト）が売り好機。"
    },
    {
      category: "chart-pattern",
      svgKey: "cup-handle",
      name: "カップウィズハンドル",
      signal: "上昇継続",
      signalType: "bull",
      desc: "U字の丸い底＋高値圏の浅い押し（取っ手）を上抜ける成長株の王道。",
      tip: "要点：V字より丸い底が理想。突破時の出来高急増が必須。"
    },
    {
      category: "chart-pattern",
      svgKey: "triangle",
      name: "上昇トライアングル",
      signal: "上抜け優位",
      signalType: "bull",
      desc: "水平抵抗線に対し安値が切り上がる強気の保ち合い。",
      tip: "要点：全体の6〜8割の位置での出来高付きブレイクが伸びやすい。"
    },
    {
      category: "indicator",
      svgKey: "ma-granville",
      name: "移動平均線・PO",
      signal: "トレンド判定",
      signalType: "bull",
      desc: "短・中・長期線が順番に並び同方向へ傾く状態が最強トレンド。",
      tip: "注意：レンジ相場ではクロスがダマシ連発。傾きと乖離を見る。"
    },
    {
      category: "indicator",
      svgKey: "rsi-divergence",
      name: "RSI ダイバージェンス",
      signal: "勢い鈍化",
      signalType: "caution",
      desc: "価格の高値更新に対しRSIが切り下がる逆行現象（推進力低下）。",
      tip: "注意：RSI70超＝即売りは危険。価格構造の崩れと併用。"
    },
    {
      category: "indicator",
      svgKey: "bollinger",
      name: "ボリンジャーバンド",
      signal: "ボラ拡大",
      signalType: "caution",
      desc: "収縮（スクイーズ）後の拡大（エクスパンション）でバンドウォーク発生。",
      tip: "最大の罠：+2σタッチで機械的逆張りするとバンドウォークで焼かれる。"
    },
    {
      category: "indicator",
      svgKey: "macd",
      name: "MACD",
      signal: "モメンタム",
      signalType: "bull",
      desc: "EMA(12)とEMA(26)の差とシグナル線で勢いと転換を測る。",
      tip: "活用：ゼロライン上でのGCは押し目再開サイン。ヒストグラム縮小で利確準備。"
    }
  ],

  biases: [
    {
      name: "プロスペクト理論（利小損大）",
      symptom: "利益はすぐ確定し、含み損は戻るまで放置してしまう。",
      fix: "注文時に利確指値＋損切逆指値（OCO）を同時設定し動かさない。"
    },
    {
      name: "リベンジトレード",
      symptom: "損切り直後に怒りでロットを上げて根拠なく再エントリー。",
      fix: "1日の損失上限（3%）または3連敗で強制終了ルール。"
    },
    {
      name: "FOMO（飛び乗り恐怖）",
      symptom: "急騰を見て焦り、高値圏で飛び乗って高値掴み。",
      fix: "見送り＝損失0円と定義。設定価格を過ぎたら無条件で見送り。"
    },
    {
      name: "確証バイアス",
      symptom: "保有銘柄の強気情報だけ集め、悪材料やチャート崩れを無視。",
      fix: "エントリー前に「撤退条件」を3行書き出してから入る。"
    },
    {
      name: "サンクコスト効果（塩漬け）",
      symptom: "過去の買値に固執し、優位性の消えた含み損を切れずに放置。",
      fix: "「今現金ならこの価格で買うか？」と自問しNoなら即清算。"
    },
    {
      name: "結果バイアス",
      symptom: "損切り無視で助かった幸運を成功体験と誤学習する。",
      fix: "日誌は損益だけでなく「ルール遵守度（A〜D）」で採点。"
    }
  ],

  glossary: [
    { term: "PBR（株価純資産倍率）", cat: "株", target: "#pbr-guide", def: "株価÷BPS。解散価値の何倍か。PBR = PER × ROE。" },
    { term: "PER（株価収益率）", cat: "株", target: "#pbr-guide", def: "株価÷EPS。純利益の何年分で株価を回収できるか。" },
    { term: "ROE（自己資本利益率）", cat: "株", target: "#pbr-guide", def: "純利益÷自己資本。日本株の合格目安は8〜10%以上。" },
    { term: "BPS / EPS", cat: "株", target: "#pbr-guide", def: "BPS＝1株純資産（PBR分母）、EPS＝1株純利益（PER分母）。" },
    { term: "バリュートラップ", cat: "株", target: "#pbr-guide", def: "低PBRでも低ROE・衰退・無策のため永遠に上がらない割安の罠。" },
    { term: "ネットキャッシュ比率", cat: "株", target: "#pbr-guide", def: "（流動資産＋投資有価証券×0.7−総負債）÷時価総額。実質現金の厚み。" },
    { term: "DOE（株主資本配当率）", cat: "株", target: "#pbr-guide", def: "年間配当÷株主資本。単年利益のブレで減配しにくい還元指標。" },
    { term: "VWAP", cat: "株", target: "#stocks", def: "当日売買代金÷出来高。機関投資家の基準線で日中の強支持・抵抗。" },
    { term: "PEAD", cat: "株", target: "#stocks", def: "好決算後に数週間〜数ヶ月かけて株価が同方向へ伸び続ける現象。" },
    { term: "信用倍率", cat: "株", target: "#stocks", def: "信用買い残÷売り残。買い残過多は将来の売り圧力で上値が重い。" },
    { term: "pips", cat: "FX", target: "#fx", def: "FXの最小値幅単位。クロス円は0.01円、ドルストレートは0.0001。" },
    { term: "東京仲値（9:55）", cat: "FX", target: "#fx", def: "銀行の基準レート決定時刻。5・10日はドル買い実需が出やすい。" },
    { term: "スワップポイント", cat: "FX", target: "#fx", def: "2通貨の金利差調整額。高金利通貨買いで受取、逆で支払い。" },
    { term: "スリッページ", cat: "FX", target: "#fx", def: "注文価格と約定価格のズレ。指標発表時や早朝に拡大しやすい。" },
    { term: "ファンディングレート（FR）", cat: "仮想通貨", target: "#crypto", def: "無期限先物の資金調達率。極端なプラスはロング過熱の警戒サイン。" },
    { term: "建玉（OI）", cat: "仮想通貨", target: "#crypto", def: "先物の未決済ポジション総額。急増時は清算連鎖の急変動リスク大。" },
    { term: "MVRV Z-Score", cat: "仮想通貨", target: "#crypto", def: "時価総額と実現時価総額の乖離指標。長期サイクルの底・天井把握用。" },
    { term: "ダウ理論", cat: "共通", target: "#technical", def: "高値・安値の連続切り上げ＝上昇、切り下げ＝下降という基本定義。" },
    { term: "ダイバージェンス", cat: "共通", target: "#technical", def: "価格とRSI/MACD等の逆行現象。トレンドの勢い減退サイン。" },
    { term: "ロールリバーサル", cat: "共通", target: "#technical", def: "突破したレジスタンス（抵抗）がサポート（支持）へ転換する現象。" },
    { term: "リスクリワード比（RR）", cat: "共通", target: "#risk", def: "平均利益÷平均損失。RR 1:2なら勝率33.4%超で理論上プラス。" },
    { term: "期待値", cat: "共通", target: "#risk", def: "勝率×平均利益 − 敗率×平均損失。1回あたりの平均増減。" },
    { term: "2%ルール", cat: "共通", target: "#risk", def: "1回の最大損失を総資金の1〜2%以内に抑える資金管理原則。" },
    { term: "ドローダウン", cat: "共通", target: "#risk", def: "資産ピークからの下落率。-50%の回復には+100%が必要。" }
  ],

  quizQuestions: [
    {
      cat: "PBR・財務",
      target: "#pbr-guide",
      q: "PBR・PER・ROEを結ぶ正しい恒等式は？",
      options: ["PBR = PER × ROE", "PER = PBR × ROE", "ROE = PBR × PER", "PBR = PER ÷ ROE"],
      answer: 0,
      explanation: "PBR（株価÷BPS）＝ PER（株価÷EPS）× ROE（EPS÷BPS）。ROEが低いとPERが標準でもPBRは1倍未満になりやすい。"
    },
    {
      cat: "PBR・財務",
      target: "#pbr-guide",
      q: "PBR0.6倍の「バリュートラップ理由」として誤りはどれか？",
      options: [
        "純資産が老朽設備や滞留在庫で換金性が低い",
        "ROEが資本コスト（8%目安）を下回り続けている",
        "赤字続きで純資産（BPS）が毎年削られている",
        "PBR1倍未満は法律上、配当を出せない"
      ],
      answer: 3,
      explanation: "PBR1倍未満でも利益剰余金があれば配当は可能。重要なのは資産の質・ROE・黒字継続・改善策の有無。"
    },
    {
      cat: "PBR・財務",
      target: "#pbr-guide",
      q: "景気敏感株（海運・鉄鋼など）のPERの見方で正しいのは？",
      options: [
        "好況天井では利益急増で超低PERに見え「高値掴みの罠」になりやすい",
        "業種を問わずPER5倍以下なら常に割安で買い",
        "景気敏感株はPERが常に15倍で固定される",
        "赤字時はPER 0倍になり最割安サイン"
      ],
      answer: 0,
      explanation: "シクリカル株は好況ピークでPER 3〜5倍と超割安に見える一方、市場は翌期の減益を織り込み始める。"
    },
    {
      cat: "PBR・財務",
      target: "#pbr-guide",
      q: "SaaS・IT企業のPBRが高水準になりやすい主因は？",
      options: [
        "上場時にPBR5倍以上にするルールがある",
        "固定資産が少なくBPSが小さい一方、高ROE・高成長を生むため",
        "負債を純資産として計上できるため",
        "IT企業は株価を2倍して計算するため"
      ],
      answer: 1,
      explanation: "アセットライト企業は分母のBPSが小さくPBRが高くなるため、異業種とPBRの絶対値で単純比較してはいけない。"
    },
    {
      cat: "株",
      target: "#stocks",
      q: "株デイトレで重視される「VWAP」が表すものは？",
      options: [
        "過去25日の終値平均",
        "当日の総売買代金÷総出来高（出来高加重平均価格）",
        "信用買い残÷信用売り残",
        "年間配当÷株価"
      ],
      answer: 1,
      explanation: "VWAPは当日参加者の平均取得単価に近く、機関投資家の執行基準として強力な支持・抵抗線になる。"
    },
    {
      cat: "株",
      target: "#stocks",
      q: "好決算なのに翌日株価が急落する典型理由は？",
      options: [
        "事前に織り込んだ市場期待（コンセンサス）に届かなかった（出尽くし）",
        "黒字決算の翌日は必ず値下がりするルールがある",
        "好決算時はPBRが1倍にリセットされる",
        "増収増益銘柄は信用買いが禁止される"
      ],
      answer: 0,
      explanation: "株価は業績の絶対値ではなく「市場の事前期待とのギャップ」と来期見通しで動く。"
    },
    {
      cat: "FX",
      target: "#fx",
      q: "FXで最も取引量が増え値動きが活発な時間帯（日本時間）は？",
      options: [
        "早朝 6:00〜7:30（オセアニア）",
        "昼 12:00〜13:30（東京ランチ）",
        "夜 21:00〜25:00頃（ロンドン×NY重複）",
        "土曜日の午後"
      ],
      answer: 2,
      explanation: "ロンドン市場とNY市場が重なる21時〜翌1時頃（夏冬で±1h）は流動性と米指標が集中し最も動く。"
    },
    {
      cat: "FX",
      target: "#fx",
      q: "マルチタイムフレーム分析の正しい手順は？",
      options: [
        "1分足でトレンドを決め、月足で入る",
        "上位足（日足/4H）で方向と節目を決め、下位足（1H/15M）でタイミングを絞る",
        "全時間足のMAが完全一致するまで取引しない",
        "指標発表1秒前だけ1時間足で成行する"
      ],
      answer: 1,
      explanation: "上位足で大きな流れを把握し、下位足で損切り幅を小さく抑えられる反転ポイントを狙うのが基本。"
    },
    {
      cat: "FX",
      target: "#fx",
      q: "高金利通貨のスワップ・キャリー運用の最大リスクは？",
      options: [
        "スワップ受取に100%の手数料がかかる",
        "リスクオフ急落（円高）で長期間のスワップ益が一瞬で吹き飛ぶこと",
        "1日以上保有できない",
        "為替変動が一切起きない"
      ],
      answer: 1,
      explanation: "高金利通貨は危機時の下落が激しいため、実効レバレッジを1〜2倍に抑える設計が不可欠。"
    },
    {
      cat: "仮想通貨",
      target: "#crypto",
      q: "無期限先物で「極端なプラスFR」＋「OI急増」が示すリスクは？",
      options: [
        "取引が停止されるリスク",
        "レバロング過熱により、下落きっかけで清算連鎖（ロングスクイーズ）が起きやすい",
        "BTC発行上限が増えるサイン",
        "絶対に下落しない安全地帯"
      ],
      answer: 1,
      explanation: "買いレバレッジが極端に偏った過熱状態では、少しの下落で連続ロスカットが連鎖しやすい。"
    },
    {
      cat: "仮想通貨",
      target: "#crypto",
      q: "日本の現行税制（原則）における個人の仮想通貨売買益の扱いは？",
      options: [
        "株・FXと同じ一律20.315%で損益通算も可能",
        "原則「雑所得（総合課税）」で累進税率、株・FXとの損益通算や繰越控除は不可",
        "BTCからETHへの交換は非課税",
        "いくら儲けても申告不要"
      ],
      answer: 1,
      explanation: "現行原則は雑所得（総合課税）で、通貨同士の交換でも課税対象。納税資金の確保と最新改正の確認が必須。"
    },
    {
      cat: "共通",
      target: "#technical",
      q: "ボリンジャーバンドで初心者が陥りやすい罠は？",
      options: [
        "スクイーズ後の大きな値動きに備えること",
        "「+2σタッチ＝95%戻る」と誤解しエクスパンション初期に逆張り売りすること",
        "水平線と併用すること",
        "ボラティリティの収縮・拡大を把握すること"
      ],
      answer: 1,
      explanation: "エクスパンション時は+2σに沿って上昇し続けるバンドウォークが起きるため、単純な2σ逆張りは非常に危険。"
    },
    {
      cat: "共通",
      target: "#technical",
      q: "ダウ理論の「上昇トレンド」の定義は？",
      options: [
        "RSIが50以上",
        "高値と安値が連続して切り上がっている状態",
        "陽線が3本連続",
        "出来高が減少し続けている"
      ],
      answer: 1,
      explanation: "高値・安値の連続切り上げが上昇トレンド。最高値を作った起点の押し安値を割るまで継続とみなす。"
    },
    {
      cat: "共通",
      target: "#risk",
      q: "リスクリワード比「1：2」の手法で損益分岐に必要な最低勝率は？",
      options: ["50.1%以上", "33.4%以上", "66.7%以上", "20.1%以上"],
      answer: 1,
      explanation: "必要勝率 ＝ 1 ÷ (1 ＋ 2) ＝ 33.33%。RR 1:2なら3回に1回強の勝ちでトータル黒字になる。"
    },
    {
      cat: "共通",
      target: "#risk",
      q: "資金がドローダウンで「-50%（半減）」した時、元に戻すのに必要な利益率は？",
      options: ["+50%", "+75%", "+100%", "+200%"],
      answer: 2,
      explanation: "50万円を100万円に戻すには+50万円＝+100%（2倍）が必要。だからこそ2%ルールで大損を防ぐ。"
    }
  ]
};
