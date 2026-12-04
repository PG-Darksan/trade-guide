/* ==========================================================================
   Trade Atlas — Precision Inline SVG Diagrams & Interactive Canvas Charts
   All SVGs use semantic CSS custom properties so light/dark themes adapt seamlessly
   ========================================================================== */

window.TRADE_ATLAS_CHARTS = (function () {
  "use strict";

  /* 1. Balance Sheet vs Market Cap (PBR Concept Diagram) */
  function renderBsPbrDiagram() {
    return `
      <svg viewBox="0 0 820 304" role="img" aria-label="貸借対照表の純資産と時価総額、PBR倍率の比較図">
        <!-- Left: Balance Sheet -->
        <text x="130" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-primary)">貸借対照表（B/S）の構造</text>
        <rect x="26" y="38" width="100" height="222" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="76" y="138" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-primary)">総資産</text>
        <text x="76" y="158" text-anchor="middle" font-size="11" fill="var(--text-secondary)">現金・在庫</text>
        <text x="76" y="174" text-anchor="middle" font-size="11" fill="var(--text-secondary)">設備・投資等</text>

        <!-- Liabilities -->
        <rect x="132" y="38" width="102" height="92" rx="6" fill="var(--bg-muted)" stroke="var(--border-subtle)" stroke-width="1.2"/>
        <text x="183" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text-primary)">負債</text>
        <text x="183" y="98" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">借入金・買掛金等</text>

        <!-- Equity (Net Assets) -->
        <rect x="132" y="136" width="102" height="124" rx="6" fill="var(--market-stock-soft)" stroke="var(--market-stock)" stroke-width="1.8"/>
        <text x="183" y="184" text-anchor="middle" font-size="13" font-weight="700" fill="var(--market-stock)">純資産</text>
        <text x="183" y="203" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">（株主の取り分）</text>
        <text x="183" y="222" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="var(--market-stock)">= 100億円</text>
        <text x="183" y="240" text-anchor="middle" font-size="10" fill="var(--text-tertiary)">÷ 株数 = BPS</text>

        <!-- Dashed baseline for 1.0x book value (placed cleanly behind boxes and labeled in open left-center whitespace) -->
        <line x1="234" y1="136" x2="794" y2="136" stroke="var(--market-stock)" stroke-width="1.4" stroke-dasharray="5 4" opacity="0.75"/>
        <rect x="252" y="108" width="204" height="22" rx="4" fill="var(--bg-surface)"/>
        <text x="354" y="123" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="var(--market-stock)">解散価値ライン (PBR 1.0倍)</text>

        <!-- Right: Three Market Cap Scenarios -->
        <text x="530" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-primary)">市場の評価（時価総額）と PBR の関係</text>

        <!-- Case 1: PBR 0.7x -->
        <rect x="304" y="173" width="116" height="87" rx="6" fill="var(--caution-soft)" stroke="var(--caution)" stroke-width="1.6"/>
        <text x="362" y="206" text-anchor="middle" font-family="var(--font-mono)" font-size="14" font-weight="700" fill="var(--caution)">PBR 0.7倍</text>
        <text x="362" y="226" text-anchor="middle" font-size="11" fill="var(--text-primary)">時価総額 70億円</text>
        <text x="362" y="244" text-anchor="middle" font-size="10" fill="var(--text-secondary)">解散価値割れ</text>
        <text x="362" y="282" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text-secondary)">割安 or 罠を見極め</text>

        <!-- Case 2: PBR 1.0x -->
        <rect x="466" y="136" width="116" height="124" rx="6" fill="var(--market-fx-soft)" stroke="var(--market-fx)" stroke-width="1.6"/>
        <text x="524" y="186" text-anchor="middle" font-family="var(--font-mono)" font-size="14" font-weight="700" fill="var(--market-fx)">PBR 1.0倍</text>
        <text x="524" y="206" text-anchor="middle" font-size="11" fill="var(--text-primary)">時価総額 100億円</text>
        <text x="524" y="224" text-anchor="middle" font-size="10" fill="var(--text-secondary)">純資産と同等</text>
        <text x="524" y="282" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text-secondary)">東証の改善基準目安</text>

        <!-- Case 3: PBR 2.4x (solid base mask so dashed line does not cut through text) -->
        <rect x="628" y="48" width="116" height="212" rx="6" fill="var(--bg-surface)"/>
        <rect x="628" y="48" width="116" height="212" rx="6" fill="var(--market-stock-soft)" stroke="var(--market-stock)" stroke-width="1.8"/>
        <rect x="628" y="48" width="116" height="86" rx="6" fill="var(--market-stock)" opacity="0.14"/>
        <line x1="628" y1="136" x2="744" y2="136" stroke="var(--market-stock)" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.65"/>
        <text x="686" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--market-stock)">将来の稼ぐ力</text>
        <text x="686" y="96" text-anchor="middle" font-size="10" fill="var(--text-secondary)">ブランド・高ROE</text>
        <text x="686" y="113" text-anchor="middle" font-size="10" fill="var(--text-secondary)">成長プレミアム</text>
        <text x="686" y="186" text-anchor="middle" font-family="var(--font-mono)" font-size="14" font-weight="700" fill="var(--market-stock)">PBR 2.4倍</text>
        <text x="686" y="206" text-anchor="middle" font-size="11" fill="var(--text-primary)">時価総額 240億円</text>
        <text x="686" y="282" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text-secondary)">資本コスト超えの高評価</text>

        <!-- Baseline -->
        <line x1="20" y1="260" x2="796" y2="260" stroke="var(--border-strong)" stroke-width="1.2"/>
      </svg>
    `;
  }

  /* 2. Interactive PBR = PER x ROE Contour Matrix */
  function renderPbrMatrixSvg(roe, per) {
    const W = 460;
    const H = 310;
    const pad = { top: 26, right: 24, bottom: 44, left: 50 };
    const pw = W - pad.left - pad.right;
    const ph = H - pad.top - pad.bottom;

    const maxRoe = 25;
    const maxPer = 40;

    const xOf = (r) => pad.left + (Math.min(maxRoe, Math.max(0, r)) / maxRoe) * pw;
    const yOf = (p) => pad.top + ph - (Math.min(maxPer, Math.max(0, p)) / maxPer) * ph;

    function contourPath(targetPbr) {
      const pts = [];
      for (let r = 1.5; r <= maxRoe; r += 0.5) {
        const p = (targetPbr * 100) / r;
        if (p <= maxPer && p >= 0) {
          pts.push(`${pts.length === 0 ? "M" : "L"}${xOf(r).toFixed(1)},${yOf(p).toFixed(1)}`);
        }
      }
      return pts.join(" ");
    }

    const px = xOf(roe);
    const py = yOf(per);
    const pbr = (per * roe) / 100;

    const xTicks = [0, 5, 8, 10, 15, 20, 25];
    const yTicks = [0, 10, 15, 20, 30, 40];

    return `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="PBR = PER × ROE 関係マップ">
        <!-- Subtle quadrant shading -->
        <rect x="${xOf(0)}" y="${yOf(maxPer)}" width="${xOf(8) - xOf(0)}" height="${ph}" fill="var(--caution)" opacity="0.06"/>
        <rect x="${xOf(8)}" y="${yOf(maxPer)}" width="${xOf(maxRoe) - xOf(8)}" height="${ph}" fill="var(--market-stock)" opacity="0.05"/>

        <!-- Axes gridlines -->
        ${yTicks.map((t) => `
          <line x1="${pad.left}" y1="${yOf(t)}" x2="${W - pad.right}" y2="${yOf(t)}" stroke="var(--border-hairline)" stroke-width="1"/>
          <text x="${pad.left - 8}" y="${yOf(t) + 4}" text-anchor="end" font-family="var(--font-mono)" font-size="10" fill="var(--text-tertiary)">${t}x</text>
        `).join("")}

        ${xTicks.map((t) => `
          <line x1="${xOf(t)}" y1="${pad.top}" x2="${xOf(t)}" y2="${H - pad.bottom}" stroke="${t === 8 ? "var(--caution)" : "var(--border-hairline)"}" stroke-width="${t === 8 ? 1.2 : 1}" ${t === 8 ? 'stroke-dasharray="4 3"' : ""}/>
          <text x="${xOf(t)}" y="${H - pad.bottom + 16}" text-anchor="middle" font-family="var(--font-mono)" font-size="10" fill="${t === 8 ? "var(--caution)" : "var(--text-tertiary)"}">${t}%</text>
        `).join("")}

        <!-- ROE 8% reference label -->
        <text x="${xOf(8) + 4}" y="${pad.top + 12}" font-size="9.5" font-weight="600" fill="var(--caution)">ROE 8%目安</text>

        <!-- Iso-PBR curves -->
        <path d="${contourPath(1.0)}" fill="none" stroke="var(--bear)" stroke-width="2" stroke-dasharray="5 4"/>
        <path d="${contourPath(2.0)}" fill="none" stroke="var(--market-fx)" stroke-width="1.5" opacity="0.75"/>
        <path d="${contourPath(3.0)}" fill="none" stroke="var(--market-stock)" stroke-width="1.5" opacity="0.75"/>

        <!-- Curve labels -->
        <text x="${xOf(22.5)}" y="${yOf(4.4) - 6}" text-anchor="end" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--bear)">PBR 1.0x</text>
        <text x="${xOf(23.5)}" y="${yOf(8.5) - 6}" text-anchor="end" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--market-fx)">PBR 2.0x</text>
        <text x="${xOf(23.5)}" y="${yOf(12.8) - 6}" text-anchor="end" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--market-stock)">PBR 3.0x</text>

        <!-- Crosshairs for active point -->
        <line x1="${px}" y1="${pad.top}" x2="${px}" y2="${H - pad.bottom}" stroke="var(--accent-primary)" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>
        <line x1="${pad.left}" y1="${py}" x2="${W - pad.right}" y2="${py}" stroke="var(--accent-primary)" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>

        <!-- Active Marker -->
        <circle cx="${px}" cy="${py}" r="11" fill="var(--accent-primary)" opacity="0.18"/>
        <circle cx="${px}" cy="${py}" r="5.5" fill="var(--accent-primary)" stroke="var(--bg-surface)" stroke-width="2"/>

        <!-- Point tooltip label -->
        <rect x="${px > W - 150 ? px - 108 : px + 10}" y="${py < 54 ? py + 8 : py - 26}" width="98" height="22" rx="4" fill="var(--bg-ink-panel)"/>
        <text x="${px > W - 150 ? px - 59 : px + 59}" y="${py < 54 ? py + 23 : py - 11}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="#ffffff">PBR ${pbr.toFixed(2)}倍</text>

        <!-- Axis Titles -->
        <text x="${pad.left + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text-secondary)">ROE（自己資本利益率 %）</text>
        <text x="15" y="${pad.top + ph / 2}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text-secondary)" transform="rotate(-90 15 ${pad.top + ph / 2})">PER（株価収益率 倍）</text>
      </svg>
    `;
  }

  /* 3. FX 24-Hour Global Session & Volatility Timeline (JST) */
  function renderFxSessionDiagram() {
    const W = 820;
    const H = 276;
    const left = 96;
    const right = 796;
    const span = right - left;
    const xH = (h) => left + (h / 24) * span;

    // Volatility curve points across 0-24 JST (typical summer/standard blended profile)
    const volPts = [
      [0, 74], [1, 58], [2, 38], [3, 28], [4, 22], [5, 18], [6, 16], [7, 22],
      [8, 36], [9, 58], [10, 62], [11, 40], [12, 30], [13, 32], [14, 38],
      [15, 52], [16, 76], [17, 72], [18, 60], [19, 55], [20, 65],
      [21, 90], [22, 98], [23, 94], [24, 78]
    ];
    const baseY = 244;
    const topY = 184;
    const poly = volPts.map(([h, v]) => `${xH(h).toFixed(1)},${(baseY - (v / 100) * (baseY - topY)).toFixed(1)}`).join(" ");
    const areaPath = `M${xH(0)},${baseY} L${volPts.map(([h, v]) => `${xH(h).toFixed(1)},${(baseY - (v / 100) * (baseY - topY)).toFixed(1)}`).join(" L")} L${xH(24)},${baseY} Z`;

    return `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="FX 24時間市場セッションとボラティリティ時間帯（日本時間）">
        <!-- Peak overlap highlight band (21:00 - 24:00 & 0:00 - 1:30) -->
        <rect x="${xH(21)}" y="34" width="${xH(24) - xH(21)}" height="210" fill="var(--market-fx)" opacity="0.09"/>
        <rect x="${xH(0)}" y="34" width="${xH(1.5) - xH(0)}" height="210" fill="var(--market-fx)" opacity="0.09"/>
        <text x="${xH(22.5)}" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--market-fx)">ロンドン×NY重複（最活発）</text>

        <!-- Vertical hour ticks -->
        ${[0, 3, 6, 9, 12, 15, 18, 21, 24].map((h) => `
          <line x1="${xH(h)}" y1="34" x2="${xH(h)}" y2="244" stroke="var(--border-hairline)" stroke-width="1"/>
          <text x="${xH(h)}" y="262" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--text-tertiary)">${String(h).padStart(2, "0")}:00</text>
        `).join("")}

        <!-- Session 1: Oceania -->
        <text x="86" y="54" text-anchor="end" font-size="11.5" font-weight="600" fill="var(--text-secondary)">オセアニア</text>
        <rect x="${xH(5)}" y="40" width="${xH(14) - xH(5)}" height="20" rx="4" fill="var(--bg-muted)"/>
        <text x="${xH(9.5)}" y="54" text-anchor="middle" font-size="10" fill="var(--text-secondary)">薄商い・早朝スプレッド拡大注意</text>

        <!-- Session 2: Tokyo (with clean non-overlapping Nakane indicator above bar) -->
        <text x="86" y="96" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--market-stock)">東京市場</text>
        <rect x="${xH(8)}" y="82" width="${xH(17) - xH(8)}" height="22" rx="4" fill="var(--market-stock-soft)" stroke="var(--market-stock)" stroke-width="1.2"/>
        <text x="${xH(13.2)}" y="97" text-anchor="middle" font-size="10" font-weight="600" fill="var(--market-stock)">08:00〜17:00（レンジ形成多）</text>
        <!-- Nakane marker cleanly positioned at 09:55 top edge -->
        <line x1="${xH(9.92)}" y1="73" x2="${xH(9.92)}" y2="104" stroke="var(--caution)" stroke-width="1.6"/>
        <circle cx="${xH(9.92)}" cy="73" r="3.5" fill="var(--caution)"/>
        <text x="${xH(9.92) + 7}" y="76" font-size="9.5" font-weight="700" fill="var(--caution)">仲値 09:55</text>

        <!-- Session 3: London (concise text that fits inside 16:00-24:00 bar with comfortable margin) -->
        <text x="86" y="128" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--market-fx)">ロンドン市場</text>
        <rect x="${xH(16)}" y="114" width="${xH(24) - xH(16)}" height="22" rx="4" fill="var(--market-fx-soft)" stroke="var(--market-fx)" stroke-width="1.2"/>
        <rect x="${xH(0)}" y="114" width="${xH(2) - xH(0)}" height="22" rx="4" fill="var(--market-fx-soft)" stroke="var(--market-fx)" stroke-width="1.2"/>
        <text x="${xH(20)}" y="129" text-anchor="middle" font-size="10" font-weight="600" fill="var(--market-fx)">16:00〜翌02:00（欧州ブレイク）</text>

        <!-- Session 4: New York -->
        <text x="86" y="160" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--accent-bronze)">NY市場</text>
        <rect x="${xH(21)}" y="146" width="${xH(24) - xH(21)}" height="22" rx="4" fill="var(--accent-bronze-soft)" stroke="var(--accent-bronze)" stroke-width="1.2"/>
        <rect x="${xH(0)}" y="146" width="${xH(6) - xH(0)}" height="22" rx="4" fill="var(--accent-bronze-soft)" stroke="var(--accent-bronze)" stroke-width="1.2"/>
        <text x="${xH(3)}" y="161" text-anchor="middle" font-size="10" font-weight="600" fill="var(--accent-bronze)">〜翌06:00</text>
        <text x="${xH(22.5)}" y="161" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-bronze)">21:30 米指標</text>

        <!-- Volatility Curve -->
        <text x="86" y="218" text-anchor="end" font-size="11" font-weight="600" fill="var(--text-secondary)">相対取引量</text>
        <text x="86" y="232" text-anchor="end" font-size="10" fill="var(--text-tertiary)">（JST目安）</text>
        <path d="${areaPath}" fill="var(--market-fx)" opacity="0.16"/>
        <polyline points="${poly}" fill="none" stroke="var(--market-fx)" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="${left}" y1="${baseY}" x2="${right}" y2="${baseY}" stroke="var(--border-strong)" stroke-width="1.2"/>
      </svg>
    `;
  }

  /* 4. Crypto Capital Rotation & Cycle Structure */
  function renderCryptoCycleDiagram() {
    return `
      <svg viewBox="0 0 820 220" role="img" aria-label="仮想通貨市場の資金循環4フェーズ構造図">
        <defs>
          <marker id="arrow-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)"/>
          </marker>
        </defs>

        <!-- Phase 1 -->
        <rect x="16" y="24" width="180" height="168" rx="10" fill="var(--bg-subtle)" stroke="var(--border-subtle)" stroke-width="1.2"/>
        <text x="32" y="48" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="var(--market-crypto)">PHASE 01</text>
        <text x="32" y="70" font-size="13.5" font-weight="700" fill="var(--text-primary)">BTC主導の上昇</text>
        <text x="32" y="94" font-size="11" fill="var(--text-secondary)">・現物ETF/機関資金が流入</text>
        <text x="32" y="114" font-size="11" fill="var(--text-secondary)">・BTCドミナンスが上昇</text>
        <text x="32" y="134" font-size="11" fill="var(--text-secondary)">・半減期前後〜金融緩和期待</text>
        <rect x="32" y="152" width="148" height="24" rx="4" fill="var(--market-stock-soft)"/>
        <text x="106" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--market-stock)">有効：現物DCA・順張り</text>

        <line x1="198" y1="108" x2="218" y2="108" stroke="var(--border-strong)" stroke-width="2" marker-end="url(#arrow-c)"/>

        <!-- Phase 2 -->
        <rect x="222" y="24" width="180" height="168" rx="10" fill="var(--bg-subtle)" stroke="var(--border-subtle)" stroke-width="1.2"/>
        <text x="238" y="48" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="var(--market-fx)">PHASE 02</text>
        <text x="238" y="70" font-size="13.5" font-weight="700" fill="var(--text-primary)">ETH・大型アルト波及</text>
        <text x="238" y="94" font-size="11" fill="var(--text-secondary)">・BTCの利益が大型銘柄へ</text>
        <text x="238" y="114" font-size="11" fill="var(--text-secondary)">・ETH/BTC比率が反転</text>
        <text x="238" y="134" font-size="11" fill="var(--text-secondary)">・FRプラス定着・出来高拡大</text>
        <rect x="238" y="152" width="148" height="24" rx="4" fill="var(--market-fx-soft)"/>
        <text x="312" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--market-fx)">有効：ATRブレイク・FR裁定</text>

        <line x1="404" y1="108" x2="424" y2="108" stroke="var(--border-strong)" stroke-width="2" marker-end="url(#arrow-c)"/>

        <!-- Phase 3 -->
        <rect x="428" y="24" width="180" height="168" rx="10" fill="var(--caution-soft)" stroke="var(--caution)" stroke-width="1.4"/>
        <text x="444" y="48" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="var(--caution)">PHASE 03（過熱警戒）</text>
        <text x="444" y="70" font-size="13.5" font-weight="700" fill="var(--text-primary)">中小型・ミーム熱狂</text>
        <text x="444" y="94" font-size="11" fill="var(--text-secondary)">・SNS狂乱・一般層参入</text>
        <text x="444" y="114" font-size="11" fill="var(--text-secondary)">・FR極端高騰・OI過去最高</text>
        <text x="444" y="134" font-size="11" fill="var(--text-secondary)">・MVRV過熱圏・大口利確</text>
        <rect x="444" y="152" width="148" height="24" rx="4" fill="var(--bear-soft)"/>
        <text x="518" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--bear)">最優先：分割利確・縮小</text>

        <line x1="610" y1="108" x2="630" y2="108" stroke="var(--border-strong)" stroke-width="2" marker-end="url(#arrow-c)"/>

        <!-- Phase 4 -->
        <rect x="634" y="24" width="170" height="168" rx="10" fill="var(--bg-subtle)" stroke="var(--border-subtle)" stroke-width="1.2"/>
        <text x="650" y="48" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="var(--text-tertiary)">PHASE 04</text>
        <text x="650" y="70" font-size="13.5" font-weight="700" fill="var(--text-primary)">清算・調整・蓄積期</text>
        <text x="650" y="94" font-size="11" fill="var(--text-secondary)">・ロング清算連鎖で急落</text>
        <text x="650" y="114" font-size="11" fill="var(--text-secondary)">・FRマイナス・市場無関心</text>
        <text x="650" y="134" font-size="11" fill="var(--text-secondary)">・取引所出金増（大口蓄積）</text>
        <rect x="650" y="152" width="138" height="24" rx="4" fill="var(--bg-muted)"/>
        <text x="719" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-primary)">有効：現金温存・静かな積立</text>
      </svg>
    `;
  }

  /* 5. Risk-Reward Ratio vs Breakeven Win Rate Curve */
  function renderRiskBreakevenSvg() {
    const W = 680;
    const H = 250;
    const pad = { top: 24, right: 28, bottom: 42, left: 56 };
    const pw = W - pad.left - pad.right;
    const ph = H - pad.top - pad.bottom;

    const xOf = (rr) => pad.left + ((rr - 0.5) / 3.5) * pw; // RR 0.5 .. 4.0
    const yOf = (wr) => pad.top + ph - (wr / 100) * ph;     // WinRate 0 .. 100%

    const curvePts = [];
    for (let rr = 0.5; rr <= 4.01; rr += 0.05) {
      const wr = (1 / (1 + rr)) * 100;
      curvePts.push([xOf(rr), yOf(wr)]);
    }
    const lineD = curvePts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
    const winAreaD = `${lineD} L${xOf(4)},${yOf(100)} L${xOf(0.5)},${yOf(100)} Z`;
    const loseAreaD = `${lineD} L${xOf(4)},${yOf(0)} L${xOf(0.5)},${yOf(0)} Z`;

    const highlights = [
      { rr: 0.5, wr: 66.7, label: "RR 0.5 : 66.7%必要" },
      { rr: 1.0, wr: 50.0, label: "RR 1.0 : 50.0%必要" },
      { rr: 2.0, wr: 33.3, label: "RR 2.0 : 33.3%必要" },
      { rr: 3.0, wr: 25.0, label: "RR 3.0 : 25.0%必要" }
    ];

    return `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="リスクリワード比と損益分岐勝率の曲線グラフ">
        <path d="${winAreaD}" fill="var(--bull)" opacity="0.09"/>
        <path d="${loseAreaD}" fill="var(--bear)" opacity="0.07"/>

        ${[0, 25, 50, 75, 100].map((v) => `
          <line x1="${pad.left}" y1="${yOf(v)}" x2="${W - pad.right}" y2="${yOf(v)}" stroke="var(--border-hairline)" stroke-width="1"/>
          <text x="${pad.left - 8}" y="${yOf(v) + 4}" text-anchor="end" font-family="var(--font-mono)" font-size="10" fill="var(--text-tertiary)">${v}%</text>
        `).join("")}

        ${[0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0].map((r) => `
          <line x1="${xOf(r)}" y1="${pad.top}" x2="${xOf(r)}" y2="${H - pad.bottom}" stroke="var(--border-hairline)" stroke-width="1"/>
          <text x="${xOf(r)}" y="${H - pad.bottom + 16}" text-anchor="middle" font-family="var(--font-mono)" font-size="10" fill="var(--text-tertiary)">1:${r.toFixed(1)}</text>
        `).join("")}

        <path d="${lineD}" fill="none" stroke="var(--accent-primary)" stroke-width="2.6"/>

        <text x="${xOf(2.85)}" y="${yOf(72)}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bull)">期待値プラス領域（長期的に資産増加）</text>
        <text x="${xOf(1.35)}" y="${yOf(16)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--bear)">期待値マイナス領域（破産方向）</text>

        ${highlights.map((h) => `
          <circle cx="${xOf(h.rr)}" cy="${yOf(h.wr)}" r="4.5" fill="var(--accent-primary)" stroke="var(--bg-surface)" stroke-width="1.8"/>
          <text x="${xOf(h.rr) + (h.rr === 0.5 ? 10 : 8)}" y="${yOf(h.wr) - 9}" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--text-primary)">${h.label}</text>
        `).join("")}

        <text x="${pad.left + pw / 2}" y="${H - 6}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text-secondary)">リスクリワード比（損切り1に対する利確倍率）</text>
        <text x="16" y="${pad.top + ph / 2}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text-secondary)" transform="rotate(-90 16 ${pad.top + ph / 2})">必要勝率 (%)</text>
      </svg>
    `;
  }

  /* 6. Technical Pattern Gallery SVG Renderer */
  function renderTechnicalSvg(key) {
    const candle = (x, o, c, h, l, w = 12) => {
      const bull = c < o; // SVG y smaller = higher price
      const color = bull ? "var(--bull)" : "var(--bear)";
      const top = Math.min(o, c);
      const height = Math.max(3, Math.abs(c - o));
      return `
        <line x1="${x}" y1="${h}" x2="${x}" y2="${l}" stroke="${color}" stroke-width="1.8"/>
        <rect x="${x - w / 2}" y="${top}" width="${w}" height="${height}" rx="1.5" fill="${color}"/>
      `;
    };

    switch (key) {
      case "pinbar":
        return `
          <svg viewBox="0 0 320 150" role="img" aria-label="サポート帯での下ヒゲピンバー図解">
            <rect x="16" y="108" width="288" height="22" fill="var(--market-stock-soft)"/>
            <line x1="16" y1="108" x2="304" y2="108" stroke="var(--market-stock)" stroke-width="1.4" stroke-dasharray="4 3"/>
            <text x="296" y="123" text-anchor="end" font-size="10" font-weight="700" fill="var(--market-stock)">重要サポート帯</text>
            ${candle(56, 36, 56, 28, 62)}
            ${candle(92, 56, 78, 50, 84)}
            ${candle(128, 78, 102, 72, 107)}
            <!-- Pinbar -->
            ${candle(168, 92, 82, 76, 134, 14)}
            <circle cx="168" cy="128" r="14" fill="none" stroke="var(--caution)" stroke-width="1.5" stroke-dasharray="3 2"/>
            <text x="190" y="133" font-size="10" font-weight="700" fill="var(--caution)">長い下ヒゲ</text>
            ${candle(210, 82, 58, 52, 88)}
            ${candle(248, 58, 36, 28, 64)}
          </svg>`;

      case "engulfing":
        return `
          <svg viewBox="0 0 320 150" role="img" aria-label="包み足（アウトサイドバー）の図解">
            <line x1="16" y1="112" x2="304" y2="112" stroke="var(--border-subtle)" stroke-dasharray="4 3"/>
            ${candle(54, 42, 66, 36, 72)}
            ${candle(92, 66, 90, 62, 96)}
            <!-- Small bear candle -->
            ${candle(136, 86, 104, 80, 110, 11)}
            <!-- Large engulfing bull candle -->
            ${candle(172, 109, 64, 56, 115, 16)}
            <rect x="122" y="54" width="66" height="64" rx="5" fill="none" stroke="var(--bull)" stroke-width="1.4" stroke-dasharray="3 2"/>
            <text x="200" y="76" font-size="10.5" font-weight="700" fill="var(--bull)">前足を完全包含</text>
            ${candle(222, 64, 46, 40, 70)}
            ${candle(262, 46, 28, 22, 52)}
          </svg>`;

      case "double-bottom":
        return `
          <svg viewBox="0 0 320 150" role="img" aria-label="ダブルボトムとネックライン突破の図解">
            <line x1="20" y1="68" x2="300" y2="68" stroke="var(--market-fx)" stroke-width="1.5" stroke-dasharray="5 3"/>
            <text x="136" y="55" text-anchor="middle" font-size="10" font-weight="700" fill="var(--market-fx)">ネックライン</text>
            <line x1="60" y1="122" x2="210" y2="122" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3"/>
            <polyline points="24,28 84,120 136,68 188,118 232,68 278,22" fill="none" stroke="var(--text-primary)" stroke-width="2.4" stroke-linejoin="round"/>
            <circle cx="84" cy="120" r="4.5" fill="var(--bull)"/>
            <circle cx="188" cy="118" r="4.5" fill="var(--bull)"/>
            <circle cx="232" cy="68" r="5" fill="var(--accent-primary)"/>
            <text x="84" y="138" text-anchor="middle" font-size="10" fill="var(--text-secondary)">一番底</text>
            <text x="188" y="138" text-anchor="middle" font-size="10" fill="var(--text-secondary)">二番底</text>
            <text x="242" y="88" font-size="10" font-weight="700" fill="var(--accent-primary)">突破で完成</text>
          </svg>`;

      case "head-shoulders":
        return `
          <svg viewBox="0 0 320 150" role="img" aria-label="三尊天井（ヘッドアンドショルダーズ）の図解">
            <line x1="20" y1="96" x2="300" y2="96" stroke="var(--bear)" stroke-width="1.5" stroke-dasharray="5 3"/>
            <text x="154" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="var(--bear)">ネックライン</text>
            <polyline points="22,130 72,56 108,96 154,24 198,96 236,62 262,96 292,136" fill="none" stroke="var(--text-primary)" stroke-width="2.4" stroke-linejoin="round"/>
            <text x="72" y="46" text-anchor="middle" font-size="10" fill="var(--text-secondary)">左肩</text>
            <text x="154" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--bear)">頭（最高値）</text>
            <text x="236" y="52" text-anchor="middle" font-size="10" fill="var(--text-secondary)">右肩</text>
            <circle cx="262" cy="96" r="5" fill="var(--bear)"/>
            <text x="252" y="136" text-anchor="end" font-size="10" font-weight="700" fill="var(--bear)">割れで下落加速</text>
          </svg>`;

      case "cup-handle":
        return `
          <svg viewBox="0 0 320 150" role="img" aria-label="カップウィズハンドルの図解">
            <line x1="56" y1="54" x2="296" y2="54" stroke="var(--market-stock)" stroke-width="1.4" stroke-dasharray="5 3"/>
            <text x="130" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="var(--market-stock)">ピボット（新高値ライン）</text>
            <path d="M 22 104 L 58 56 Q 130 144 204 58 Q 226 84 246 54 L 288 20" fill="none" stroke="var(--text-primary)" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="246" cy="54" r="5" fill="var(--bull)"/>
            <text x="130" y="120" text-anchor="middle" font-size="10" fill="var(--text-secondary)">丸いU字底（カップ）</text>
            <text x="226" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="var(--caution)">取っ手</text>
          </svg>`;

      case "triangle":
        return `
          <svg viewBox="0 0 320 150" role="img" aria-label="アセンディングトライアングルの図解">
            <line x1="36" y1="52" x2="270" y2="52" stroke="var(--market-fx)" stroke-width="1.6"/>
            <line x1="48" y1="126" x2="246" y2="52" stroke="var(--bull)" stroke-width="1.6"/>
            <polyline points="24,116 56,54 88,110 124,54 152,86 184,54 202,68 228,52 284,20" fill="none" stroke="var(--text-primary)" stroke-width="2.2" stroke-linejoin="round"/>
            <circle cx="228" cy="52" r="5" fill="var(--bull)"/>
            <text x="128" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="var(--market-fx)">水平レジスタンス</text>
            <text x="166" y="114" font-size="10" font-weight="700" fill="var(--bull)">安値切り上げ</text>
          </svg>`;

      case "ma-granville":
        return `
          <svg viewBox="0 0 320 150" role="img" aria-label="移動平均線パーフェクトオーダー図解">
            <!-- Clean top-left legend -->
            <line x1="20" y1="18" x2="34" y2="18" stroke="var(--bull)" stroke-width="2.4"/>
            <text x="39" y="21" font-size="9.5" font-weight="700" fill="var(--bull)">短期MA</text>
            <line x1="84" y1="18" x2="98" y2="18" stroke="var(--market-fx)" stroke-width="2"/>
            <text x="103" y="21" font-size="9.5" font-weight="700" fill="var(--market-fx)">中期MA</text>
            <line x1="148" y1="18" x2="162" y2="18" stroke="var(--accent-bronze)" stroke-width="2"/>
            <text x="167" y="21" font-size="9.5" font-weight="700" fill="var(--accent-bronze)">長期MA</text>
            <text x="20" y="38" font-size="10" font-weight="600" fill="var(--text-secondary)">短 ＞ 中 ＞ 長 の綺麗な上昇配列</text>
            <!-- Long MA -->
            <path d="M 18 134 Q 140 126 302 82" fill="none" stroke="var(--accent-bronze)" stroke-width="1.8"/>
            <!-- Mid MA -->
            <path d="M 18 122 Q 140 104 302 56" fill="none" stroke="var(--market-fx)" stroke-width="1.8"/>
            <!-- Short MA -->
            <path d="M 18 110 Q 130 86 302 32" fill="none" stroke="var(--bull)" stroke-width="2.2"/>
            <!-- Price wave -->
            <polyline points="22,106 68,88 102,98 154,66 184,78 240,42 266,52 302,24" fill="none" stroke="var(--text-primary)" stroke-width="1.8" stroke-dasharray="3 2"/>
          </svg>`;

      case "rsi-divergence":
        return `
          <svg viewBox="0 0 320 150" role="img" aria-label="RSI弱気ダイバージェンスの図解">
            <!-- Top half: Price making Higher High -->
            <text x="20" y="16" font-size="9.5" font-weight="700" fill="var(--text-tertiary)">価格（高値更新）</text>
            <polyline points="26,64 114,34 164,52 246,20 296,60" fill="none" stroke="var(--text-primary)" stroke-width="2.2"/>
            <line x1="114" y1="34" x2="246" y2="20" stroke="var(--bull)" stroke-width="1.5" stroke-dasharray="4 3"/>
            <line x1="16" y1="78" x2="304" y2="78" stroke="var(--border-subtle)"/>
            <!-- Bottom half: RSI making Lower High -->
            <text x="20" y="94" font-size="9.5" font-weight="700" fill="var(--text-tertiary)">RSI（高値切り下げ）</text>
            <polyline points="26,136 114,96 164,124 246,110 296,138" fill="none" stroke="var(--bear)" stroke-width="2.2"/>
            <line x1="114" y1="96" x2="246" y2="110" stroke="var(--bear)" stroke-width="1.5" stroke-dasharray="4 3"/>
            <text x="296" y="104" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--bear)">勢い減退</text>
          </svg>`;

      case "bollinger":
        return `
          <svg viewBox="0 0 320 150" role="img" aria-label="ボリンジャーバンドのスクイーズとエクスパンション図解">
            <!-- Band area -->
            <path d="M 18 64 L 116 68 Q 168 62 296 16 L 296 118 Q 168 92 116 86 L 18 90 Z" fill="var(--market-fx)" opacity="0.14"/>
            <path d="M 18 64 L 116 68 Q 168 62 296 16" fill="none" stroke="var(--market-fx)" stroke-width="1.6"/>
            <path d="M 18 90 L 116 86 Q 168 92 296 118" fill="none" stroke="var(--market-fx)" stroke-width="1.6"/>
            <path d="M 18 77 L 116 77 Q 168 77 296 67" fill="none" stroke="var(--border-strong)" stroke-width="1.2" stroke-dasharray="3 3"/>
            <!-- Price walking +2 sigma -->
            <polyline points="22,78 58,72 88,82 118,75 154,60 198,46 244,32 290,19" fill="none" stroke="var(--bull)" stroke-width="2.3"/>
            <text x="72" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-secondary)">スクイーズ</text>
            <text x="220" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="var(--bull)">バンドウォーク</text>
            <text x="230" y="136" text-anchor="middle" font-size="9.5" fill="var(--bear)">逆張り厳禁ゾーン</text>
          </svg>`;

      case "macd":
        return `
          <svg viewBox="0 0 320 150" role="img" aria-label="MACD線・シグナル線・ヒストグラムの図解">
            <line x1="16" y1="84" x2="304" y2="84" stroke="var(--border-strong)" stroke-width="1.2"/>
            <text x="298" y="80" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" fill="var(--text-tertiary)">0ライン</text>
            <!-- Histogram bars -->
            ${[-14,-22,-18,-10,-4,6,14,24,32,26,18,12,20,28].map((v, i) => {
              const x = 28 + i * 20;
              const y = v >= 0 ? 84 - v : 84;
              return `<rect x="${x}" y="${y}" width="10" height="${Math.abs(v)}" rx="1" fill="${v >= 0 ? "var(--bull)" : "var(--bear)"}" opacity="0.35"/>`;
            }).join("")}
            <!-- MACD line -->
            <path d="M 28 112 Q 96 106 138 72 T 236 52 T 296 34" fill="none" stroke="var(--market-fx)" stroke-width="2.2"/>
            <!-- Signal line -->
            <path d="M 28 104 Q 108 114 156 80 T 250 58 T 296 46" fill="none" stroke="var(--accent-bronze)" stroke-width="1.8" stroke-dasharray="4 3"/>
            <circle cx="122" cy="86" r="5" fill="var(--bull)"/>
            <text x="122" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="var(--bull)">GC（勢い反転）</text>
          </svg>`;

      default:
        return "";
    }
  }

  /* 7. Monte Carlo Equity Curve Simulator (Canvas) */
  function drawMonteCarloCanvas(canvas, winRatePct, rr, riskPct, numTrades) {
    if (!canvas) return null;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(300, rect.width || 520);
    const cssH = 240;
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);

    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const styles = getComputedStyle(document.documentElement);
    const cText = styles.getPropertyValue("--text-tertiary").trim() || "#666";
    const cGrid = styles.getPropertyValue("--border-hairline").trim() || "rgba(0,0,0,0.08)";
    const cAccent = styles.getPropertyValue("--accent-primary").trim() || "#205B45";
    const cBear = styles.getPropertyValue("--bear").trim() || "#C03D3B";
    const cFx = styles.getPropertyValue("--market-fx").trim() || "#264B7A";

    ctx.clearRect(0, 0, cssW, cssH);

    const runs = 24;
    const pWin = winRatePct / 100;
    const rFrac = riskPct / 100;
    const curves = [];
    let maxVal = 130;
    let minVal = 70;
    let maxDDs = [];
    let finals = [];

    for (let s = 0; s < runs; s++) {
      let eq = 100;
      let peak = 100;
      let maxDD = 0;
      const arr = [100];
      for (let t = 0; t < numTrades; t++) {
        if (Math.random() < pWin) {
          eq = eq * (1 + rFrac * rr);
        } else {
          eq = eq * (1 - rFrac);
        }
        eq = Math.max(1, eq);
        if (eq > peak) peak = eq;
        const dd = ((peak - eq) / peak) * 100;
        if (dd > maxDD) maxDD = dd;
        arr.push(eq);
        if (eq > maxVal) maxVal = eq;
        if (eq < minVal) minVal = eq;
      }
      curves.push(arr);
      maxDDs.push(maxDD);
      finals.push(eq);
    }

    // Clamp display ceiling to avoid extreme outliers crushing readability
    const sortedFinals = [...finals].sort((a, b) => a - b);
    const medianFinal = sortedFinals[Math.floor(runs / 2)];
    const avgMaxDD = maxDDs.reduce((a, b) => a + b, 0) / runs;
    const ruinCount = finals.filter((v) => v < 50).length;

    const displayMax = Math.min(maxVal * 1.06, Math.max(150, medianFinal * 2.2));
    const displayMin = Math.max(0, Math.min(minVal * 0.92, 65));

    const pad = { top: 18, right: 16, bottom: 28, left: 48 };
    const pw = cssW - pad.left - pad.right;
    const ph = cssH - pad.top - pad.bottom;

    const xOf = (i) => pad.left + (i / numTrades) * pw;
    const yOf = (v) => {
      const clamped = Math.min(displayMax, Math.max(displayMin, v));
      return pad.top + ph - ((clamped - displayMin) / (displayMax - displayMin || 1)) * ph;
    };

    // Grid lines
    ctx.strokeStyle = cGrid;
    ctx.lineWidth = 1;
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillStyle = cText;
    ctx.textAlign = "right";

    const steps = 4;
    for (let i = 0; i <= steps; i++) {
      const v = displayMin + ((displayMax - displayMin) * i) / steps;
      const y = yOf(v);
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(cssW - pad.right, y);
      ctx.stroke();
      ctx.fillText(`${Math.round(v)}%`, pad.left - 6, y + 3);
    }

    // 100% baseline
    const y100 = yOf(100);
    ctx.save();
    ctx.strokeStyle = cText;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(pad.left, y100);
    ctx.lineTo(cssW - pad.right, y100);
    ctx.stroke();
    ctx.restore();

    // Draw individual paths
    curves.forEach((arr) => {
      const end = arr[arr.length - 1];
      ctx.beginPath();
      ctx.strokeStyle = end >= 100 ? cFx : cBear;
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = 1.2;
      arr.forEach((v, i) => {
        const x = xOf(i);
        const y = yOf(v);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    });

    // Draw step-wise median path
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.strokeStyle = cAccent;
    ctx.lineWidth = 2.6;
    for (let t = 0; t <= numTrades; t++) {
      const col = curves.map((c) => c[t]).sort((a, b) => a - b);
      const med = col[Math.floor(runs / 2)];
      const x = xOf(t);
      const y = yOf(med);
      if (t === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // X-axis labels
    ctx.fillStyle = cText;
    ctx.textAlign = "center";
    ctx.fillText("0回", xOf(0), cssH - 8);
    ctx.fillText(`${Math.round(numTrades / 2)}回`, xOf(numTrades / 2), cssH - 8);
    ctx.fillText(`${numTrades}回`, xOf(numTrades) - 8, cssH - 8);

    return {
      medianFinal,
      avgMaxDD,
      ruinRate: (ruinCount / runs) * 100
    };
  }

  return {
    renderBsPbrDiagram,
    renderPbrMatrixSvg,
    renderFxSessionDiagram,
    renderCryptoCycleDiagram,
    renderRiskBreakevenSvg,
    renderTechnicalSvg,
    drawMonteCarloCanvas
  };
})();
