/* ==========================================================================
   Trade Atlas — Application Logic, Calculators, Quiz & Search Engine
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.TRADE_ATLAS_DATA;
  const CHARTS = window.TRADE_ATLAS_CHARTS;

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const fmtYen = (n) => Number.isFinite(n) ? `${Math.round(n).toLocaleString("ja-JP")}円` : "—";
  const fmtNum = (n, d = 2) => Number.isFinite(n) ? n.toLocaleString("ja-JP", { minimumFractionDigits: d, maximumFractionDigits: d }) : "—";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     1. Theme Management (Light / Dark)
     ------------------------------------------------------------------------ */
  function initTheme() {
    const saved = localStorage.getItem("trade-atlas-theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved || (prefersDark ? "dark" : "light");
    applyTheme(initial);

    const btn = $("#theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        localStorage.setItem("trade-atlas-theme", next);
        runMonteCarlo();
      });
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const label = $("#theme-toggle-label");
    if (label) {
      label.textContent = theme === "dark" ? "ライト" : "ダーク";
    }
  }

  /* ------------------------------------------------------------------------
     2. Reading Progress, Back-to-Top, TOC Spy & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const bar = $("#reading-progress");
    const backTop = $("#back-to-top");

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      if (bar) bar.style.width = `${pct}%`;
      if (backTop) backTop.classList.toggle("visible", scrollTop > 480);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backTop) {
      backTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Active TOC highlight using IntersectionObserver
    const sections = $$("section.chapter[id]");
    const tocLinks = $$(".toc-link, .top-nav a");

    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = `#${entry.target.id}`;
              tocLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === id);
              });
            }
          });
        },
        { rootMargin: "-18% 0px -68% 0px", threshold: 0 }
      );
      sections.forEach((sec) => observer.observe(sec));
    }

    // Mobile drawer
    const menuBtn = $("#mobile-menu-btn");
    const drawer = $("#mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const open = drawer.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      $$("a", drawer).forEach((a) => {
        a.addEventListener("click", () => {
          drawer.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Render Static Diagrams & Structured Reference Content
     ------------------------------------------------------------------------ */
  function renderStaticContent() {
    // Diagrams
    const bsWrap = $("#bs-pbr-diagram");
    if (bsWrap) bsWrap.innerHTML = CHARTS.renderBsPbrDiagram();

    const fxSessionWrap = $("#fx-session-diagram");
    if (fxSessionWrap) fxSessionWrap.innerHTML = CHARTS.renderFxSessionDiagram();

    const cryptoCycleWrap = $("#crypto-cycle-diagram");
    if (cryptoCycleWrap) cryptoCycleWrap.innerHTML = CHARTS.renderCryptoCycleDiagram();

    const rrCurveWrap = $("#rr-breakeven-diagram");
    if (rrCurveWrap) rrCurveWrap.innerHTML = CHARTS.renderRiskBreakevenSvg();

    // Sector PBR Table
    const sectorBody = $("#sector-pbr-tbody");
    if (sectorBody) {
      sectorBody.innerHTML = DATA.sectorPbrTable
        .map(
          (row) => `
          <tr>
            <td><strong>${escapeHtml(row.sector)}</strong></td>
            <td class="mono">${escapeHtml(row.pbr)}</td>
            <td class="mono">${escapeHtml(row.per)}</td>
            <td class="mono">${escapeHtml(row.roe)}</td>
            <td>${escapeHtml(row.reason)}</td>
          </tr>`
        )
        .join("");
    }

    // Strategy Grids
    renderStrategyGrid("#stock-strategies-grid", DATA.stockStrategies, "tag-stock");
    renderStrategyGrid("#fx-strategies-grid", DATA.fxStrategies, "tag-fx");
    renderStrategyGrid("#crypto-strategies-grid", DATA.cryptoStrategies, "tag-crypto");

    // FX Pairs Table
    const fxPairBody = $("#fx-pairs-tbody");
    if (fxPairBody) {
      fxPairBody.innerHTML = DATA.fxPairs
        .map(
          (p) => `
          <tr>
            <td class="mono"><strong>${escapeHtml(p.pair)}</strong></td>
            <td>${escapeHtml(p.volatility)}</td>
            <td>${escapeHtml(p.spread)}</td>
            <td>${escapeHtml(p.profile)}</td>
          </tr>`
        )
        .join("");
    }

    // Behavioral Biases
    const biasGrid = $("#biases-grid");
    if (biasGrid) {
      biasGrid.innerHTML = DATA.biases
        .map(
          (b) => `
          <article class="strategy-card">
            <h3>${escapeHtml(b.name)}</h3>
            <p class="strategy-summary">${escapeHtml(b.symptom)}</p>
            <div class="strategy-specs">
              <div class="spec-row">
                <span class="spec-label">仕組み対策</span>
                <span class="spec-val">${escapeHtml(b.fix)}</span>
              </div>
            </div>
          </article>`
        )
        .join("");
    }
  }

  function renderStrategyGrid(containerSel, list, tagClass) {
    const el = $(containerSel);
    if (!el) return;
    el.innerHTML = list
      .map(
        (s) => `
        <article class="strategy-card">
          <div class="strategy-card-head">
            <h3>${escapeHtml(s.name)}</h3>
          </div>
          <div class="strategy-meta">
            <span class="tag ${tagClass}">${escapeHtml(s.marketTag)}</span>
            <span class="tag tag-neutral">${escapeHtml(s.horizon)}</span>
          </div>
          <p class="strategy-summary">${escapeHtml(s.summary)}</p>
          <div class="strategy-specs">
            <div class="spec-row"><span class="spec-label">エントリー</span><span class="spec-val">${escapeHtml(s.entry)}</span></div>
            <div class="spec-row"><span class="spec-label">利確・損切</span><span class="spec-val">${escapeHtml(s.exit)}</span></div>
            <div class="spec-row"><span class="spec-label">向く相場</span><span class="spec-val">${escapeHtml(s.bestMarket)}</span></div>
            <div class="spec-row"><span class="spec-label">失敗の罠</span><span class="spec-val">${escapeHtml(s.pitfall)}</span></div>
          </div>
        </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     4. Timeframe Style Interactive Tabs
     ------------------------------------------------------------------------ */
  function initTimeframeTabs() {
    const tabBar = $("#timeframe-tabs");
    const grid = $("#timeframe-cards");
    if (!tabBar || !grid) return;

    function render(filterId) {
      const items = filterId === "all" ? DATA.timeframeStyles : DATA.timeframeStyles.filter((t) => t.id === filterId);
      grid.innerHTML = items
        .map(
          (t) => `
          <article class="strategy-card">
            <div class="strategy-card-head">
              <h3>${escapeHtml(t.name)}</h3>
              <span class="tag tag-neutral mono">${escapeHtml(t.horizon)}</span>
            </div>
            <div class="strategy-meta">
              ${t.markets.map((m) => `<span class="tag ${m === "株" ? "tag-stock" : m === "FX" ? "tag-fx" : "tag-crypto"}">${escapeHtml(m)}</span>`).join("")}
            </div>
            <div class="strategy-specs" style="border-top:none;padding-top:0;">
              <div class="spec-row"><span class="spec-label">狙う値幅</span><span class="spec-val">${escapeHtml(t.targetMove)}</span></div>
              <div class="spec-row"><span class="spec-label">主要ツール</span><span class="spec-val">${escapeHtml(t.primaryTools)}</span></div>
              <div class="spec-row"><span class="spec-label">長所</span><span class="spec-val">${escapeHtml(t.pros)}</span></div>
              <div class="spec-row"><span class="spec-label">注意点</span><span class="spec-val">${escapeHtml(t.cons)}</span></div>
              <div class="spec-row"><span class="spec-label">適性</span><span class="spec-val">${escapeHtml(t.suitability)}</span></div>
            </div>
          </article>`
        )
        .join("");
    }

    tabBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      $$(".tab-btn", tabBar).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      render(btn.dataset.filter);
    });

    render("all");
  }

  /* ------------------------------------------------------------------------
     5. Interactive PBR = PER x ROE Explorer
     ------------------------------------------------------------------------ */
  function initPbrExplorer() {
    const roeSlider = $("#explorer-roe");
    const perSlider = $("#explorer-per");
    if (!roeSlider || !perSlider) return;

    const update = () => {
      const roe = parseFloat(roeSlider.value);
      const per = parseFloat(perSlider.value);
      const pbr = (per * roe) / 100;

      $("#explorer-roe-val").textContent = `${roe.toFixed(1)}%`;
      $("#explorer-per-val").textContent = `${per.toFixed(1)}倍`;
      $("#explorer-pbr-num").textContent = `PBR ${pbr.toFixed(2)}倍`;

      let badge = "";
      let desc = "";
      if (pbr < 1.0 && roe < 8) {
        badge = "低ROE・解散価値割れゾーン（バリュートラップ警戒）";
        desc = "資本効率（ROE）が株主資本コストの目安8%を下回っているため、市場から純資産以下で割り引かれています。増配・自社株買い・事業構造改革などのカタリストがあるかが投資判断の鍵です。";
      } else if (pbr < 1.0 && roe >= 8) {
        badge = "高ROE × PBR1倍割れ（有力バリュー候補）";
        desc = "資本効率は合格圏（8%以上）なのにPERが低く放置されており、結果としてPBR1倍未満になっている歪みゾーンです。業績一時要因や市場の見落としがないか精査する価値が高い領域です。";
      } else if (roe >= 12 && per >= 18) {
        badge = "高成長・高収益プレミアム型";
        desc = "高いROEと市場からの強い成長期待（高PER）が掛け合わさり高PBRになっています。PBRの絶対値だけで割高と決めつけず、成長率の持続性と競争優位性（経済的な堀）を評価します。";
      } else if (roe < 8 && per >= 18) {
        badge = "業績ボトム・回復期待先行ゾーン";
        desc = "足元の利益（ROE）は低いものの、将来の業績V字回復を織り込んでPERが高くなっている状態です。シクリカル株の不況底か、期待先行の割高かの見極めが必要です。";
      } else {
        badge = "バランス優良・適正バリュエーション圏";
        desc = "資本効率（ROE）と市場評価（PER）のバランスが取れ、PBR1倍超えを維持している健全ゾーンです。中長期的なEPS成長と株主還元の継続性がリターンの源泉になります。";
      }

      $("#explorer-quadrant-badge").textContent = badge;
      $("#explorer-quadrant-text").textContent = desc;
      $("#pbr-matrix-svg").innerHTML = CHARTS.renderPbrMatrixSvg(roe, per);
    };

    roeSlider.addEventListener("input", update);
    perSlider.addEventListener("input", update);
    update();
  }

  /* ------------------------------------------------------------------------
     6. PBR 1x Checklist (7 Interactive Items)
     ------------------------------------------------------------------------ */
  function initPbrChecklist() {
    const wrap = $("#pbr-checklist");
    const scoreEl = $("#pbr-checklist-score");
    const verdictEl = $("#pbr-checklist-verdict");
    if (!wrap) return;

    wrap.innerHTML = DATA.pbrChecklist
      .map(
        (item, idx) => `
        <label class="check-item" for="${item.id}">
          <input type="checkbox" id="${item.id}" data-idx="${idx}" />
          <span>
            <span class="check-item-title">${idx + 1}. ${escapeHtml(item.title)}</span>
            <span class="check-item-desc">${escapeHtml(item.desc)}</span>
          </span>
        </label>`
      )
      .join("");

    const updateScore = () => {
      const checks = $$("input[type='checkbox']", wrap);
      let count = 0;
      checks.forEach((cb) => {
        if (cb.checked) count++;
        cb.closest(".check-item").classList.toggle("checked", cb.checked);
      });
      if (scoreEl) scoreEl.textContent = `${count} / ${checks.length} 項目該当`;
      if (verdictEl) {
        if (count === 0) verdictEl.textContent = "気になる低PBR銘柄を当てはめてチェックしてみてください。";
        else if (count <= 2) verdictEl.textContent = "バリュートラップ警戒度が高め。安さだけで飛びつかず資産の質と収益源を再確認しましょう。";
        else if (count <= 4) verdictEl.textContent = "改善途上または標準的。カタリスト（増配・自社株買い・業績転換）の有無が決め手になります。";
        else verdictEl.textContent = "質の高いバリュー候補。あとはエントリー時期・分散比率・撤退基準を設計する段階です。";
      }
    };

    wrap.addEventListener("change", updateScore);
    const resetBtn = $("#pbr-checklist-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        $$("input[type='checkbox']", wrap).forEach((cb) => (cb.checked = false));
        updateScore();
      });
    }
    updateScore();
  }

  /* ------------------------------------------------------------------------
     7. Technical Patterns Gallery with Category Filter
     ------------------------------------------------------------------------ */
  function initTechnicalGallery() {
    const tabs = $("#tech-tabs");
    const grid = $("#tech-pattern-grid");
    if (!tabs || !grid) return;

    function render(cat) {
      const items = cat === "all" ? DATA.technicalPatterns : DATA.technicalPatterns.filter((p) => p.category === cat);
      grid.innerHTML = items
        .map(
          (p) => `
          <article class="pattern-card">
            <div class="pattern-canvas">${CHARTS.renderTechnicalSvg(p.svgKey)}</div>
            <div class="pattern-body">
              <h4>
                <span>${escapeHtml(p.name)}</span>
                <span class="tag tag-${p.signalType}">${escapeHtml(p.signal)}</span>
              </h4>
              <p>${escapeHtml(p.desc)}</p>
              <div class="pattern-tip">${escapeHtml(p.tip)}</div>
            </div>
          </article>`
        )
        .join("");
    }

    tabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      $$(".tab-btn", tabs).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      render(btn.dataset.cat);
    });

    render("all");
  }

  /* ------------------------------------------------------------------------
     8. Practical Lab: Tool Tabs + 3 Interactive Calculators
     ------------------------------------------------------------------------ */
  function initLabTabs() {
    const bar = $("#lab-tabs");
    if (!bar) return;
    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      const target = btn.dataset.tool;
      $$(".tab-btn", bar).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      $$(".lab-pane").forEach((pane) => {
        pane.hidden = pane.id !== `pane-${target}`;
      });
      if (target === "montecarlo") {
        requestAnimationFrame(runMonteCarlo);
      }
    });
  }

  /* Tool 1: Stock Fundamental & PBR Diagnosis Simulator */
  function initStockSimulator() {
    const presets = {
      value: { price: 1800, bps: 2200, eps: 200, div: 70, equity: 62 },
      trap: { price: 650, bps: 1300, eps: 25, div: 15, equity: 34 },
      saas: { price: 4800, bps: 800, eps: 160, div: 0, equity: 68 },
      bank: { price: 1650, bps: 1750, eps: 165, div: 66, equity: 5 }
    };

    const inputs = {
      price: $("#sim-price"),
      bps: $("#sim-bps"),
      eps: $("#sim-eps"),
      div: $("#sim-div"),
      equity: $("#sim-equity")
    };
    if (!inputs.price) return;

    function calc() {
      const price = parseFloat(inputs.price.value);
      const bps = parseFloat(inputs.bps.value);
      const eps = parseFloat(inputs.eps.value);
      const div = parseFloat(inputs.div.value) || 0;
      const equity = parseFloat(inputs.equity.value) || 0;

      const pbr = bps > 0 && price > 0 ? price / bps : NaN;
      const per = eps > 0 && price > 0 ? price / eps : NaN;
      const roe = bps > 0 && Number.isFinite(eps) ? (eps / bps) * 100 : NaN;
      const divYield = price > 0 ? (div / price) * 100 : NaN;
      const payout = eps > 0 ? (div / eps) * 100 : NaN;

      const pbrEl = $("#sim-out-pbr");
      pbrEl.textContent = Number.isFinite(pbr) ? `${fmtNum(pbr, 2)}倍` : "算出不可";
      pbrEl.className = `kpi-val ${pbr < 1 ? "bull" : pbr > 4 ? "caution" : ""}`;
      $("#sim-out-pbr-sub").textContent = pbr < 1 ? "解散価値（1.0倍）未満" : pbr <= 2 ? "標準〜穏健水準" : "成長期待を織り込み";

      $("#sim-out-per").textContent = Number.isFinite(per) ? `${fmtNum(per, 1)}倍` : (eps <= 0 ? "赤字（算出外）" : "—");
      $("#sim-out-per-sub").textContent = Number.isFinite(per) ? (per < 12 ? "低PER（割安 or 成長鈍化）" : per <= 20 ? "日本株平均レンジ" : "高成長期待を織り込み") : "純利益がマイナスまたはゼロ";

      const roeEl = $("#sim-out-roe");
      roeEl.textContent = Number.isFinite(roe) ? `${fmtNum(roe, 1)}%` : "—";
      roeEl.className = `kpi-val ${roe >= 10 ? "bull" : roe < 5 ? "bear" : "caution"}`;
      $("#sim-out-roe-sub").textContent = roe >= 10 ? "優秀な資本効率（10%超）" : roe >= 8 ? "株主資本コスト目安クリア" : "資本効率に改善余地";

      $("#sim-out-div").textContent = Number.isFinite(divYield) ? `${fmtNum(divYield, 2)}%` : "—";
      $("#sim-out-div-sub").textContent = Number.isFinite(payout) ? `配当性向：${fmtNum(payout, 1)}%` : "無配または赤字配当";

      // Generate diagnostic bullet points
      const notes = [];
      if (Number.isFinite(pbr) && Number.isFinite(roe)) {
        notes.push(`恒等式検算：PER ${Number.isFinite(per) ? fmtNum(per, 1) : "—"}倍 × ROE ${fmtNum(roe, 1)}% ＝ PBR ${fmtNum(pbr, 2)}倍`);
      }
      if (pbr < 1.0 && roe < 6) {
        notes.push("【バリュートラップ注意】PBRは1倍割れですがROEが6%未満と低く、低評価には収益構造上の理由がある可能性が高いです。キャッシュ残高と資本改善計画（自社株買い・増配）を確認してください。");
      } else if (pbr < 1.0 && roe >= 8) {
        notes.push("【優良割安シグナル】ROEが8%以上あるにもかかわらずPBR1倍未満に置かれています。シクリカル要因の一時好業績でないか過去5年の利益推移を確認すると精度が上がります。");
      } else if (pbr >= 3.0) {
        notes.push("【高PBR評価】純資産の3倍以上の評価です。高いROEと売上・EPS成長が続く限り正当化されますが、成長鈍化時はPER縮小による株価調整が大きくなりやすい点に注意してください。");
      } else {
        notes.push("【標準評価帯】PBR1〜3倍の標準的な評価レンジです。今後のリターンは主に「EPS成長率＋配当利回り」に連動しやすくなります。");
      }

      if (Number.isFinite(payout) && payout > 80) {
        notes.push(`【タコ足配当警戒】配当性向が${fmtNum(payout, 0)}%と高水準です。業績減益時の減配リスクがないか、フリーキャッシュフローを確認しましょう。`);
      }
      if (equity > 0 && equity < 20) {
        notes.push(`【自己資本比率 ${equity}%】銀行・金融業以外で自己資本比率が20%未満の場合は有利子負債の重さと金利上昇耐性を必ず点検してください。`);
      } else if (equity >= 50) {
        notes.push(`【財務健全性】自己資本比率${equity}%は高水準で倒産耐性が高い一方、現金を貯め込みすぎてROEを押し下げていないかも確認ポイントです。`);
      }

      $("#sim-diagnosis-list").innerHTML = notes.map((n) => `<li>${escapeHtml(n)}</li>`).join("");
    }

    Object.values(inputs).forEach((inp) => inp.addEventListener("input", calc));
    $$("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = presets[btn.dataset.preset];
        if (!p) return;
        inputs.price.value = p.price;
        inputs.bps.value = p.bps;
        inputs.eps.value = p.eps;
        inputs.div.value = p.div;
        inputs.equity.value = p.equity;
        calc();
      });
    });

    calc();
  }

  /* Tool 2: Position Sizing & Risk Management Calculator */
  function initPositionCalculator() {
    const modeSel = $("#pos-mode");
    if (!modeSel) return;

    const capitalInp = $("#pos-capital");
    const riskInp = $("#pos-risk");
    const entryInp = $("#pos-entry");
    const stopInp = $("#pos-stop");
    const targetInp = $("#pos-target");
    const fxPipValInp = $("#pos-fx-pipval");

    const modeDefaults = {
      stock: { capital: 1000000, risk: 1.5, entry: 2000, stop: 1880, target: 2300, entryLbl: "エントリー株価（円）", stopLbl: "損切り株価（円）", targetLbl: "利確目標株価（円）" },
      fx: { capital: 500000, risk: 1.0, entry: 150.0, stop: 149.6, target: 150.8, entryLbl: "エントリー価格（例：150.00）", stopLbl: "損切り価格（例：149.60）", targetLbl: "利確目標価格（例：150.80）" },
      crypto: { capital: 500000, risk: 1.0, entry: 12000000, stop: 11200000, target: 13800000, entryLbl: "エントリー価格（円）", stopLbl: "損切り価格（円）", targetLbl: "利確目標価格（円）" }
    };

    function syncModeUI(resetValues) {
      const m = modeSel.value;
      const cfg = modeDefaults[m];
      $("#pos-entry-lbl").textContent = cfg.entryLbl;
      $("#pos-stop-lbl").textContent = cfg.stopLbl;
      $("#pos-target-lbl").textContent = cfg.targetLbl;
      $("#pos-fx-extra").hidden = m !== "fx";

      if (resetValues) {
        capitalInp.value = cfg.capital;
        riskInp.value = cfg.risk;
        entryInp.value = cfg.entry;
        stopInp.value = cfg.stop;
        targetInp.value = cfg.target;
      }
      calc();
    }

    function calc() {
      const m = modeSel.value;
      const capital = parseFloat(capitalInp.value);
      const riskPct = parseFloat(riskInp.value);
      const entry = parseFloat(entryInp.value);
      const stop = parseFloat(stopInp.value);
      const target = parseFloat(targetInp.value);

      const maxLoss = capital * (riskPct / 100);
      const riskDist = Math.abs(entry - stop);
      const rewardDist = Math.abs(target - entry);
      const validDir = (entry > stop && target > entry) || (entry < stop && target < entry);
      const rr = riskDist > 0 && validDir ? rewardDist / riskDist : NaN;
      const breakEvenWr = Number.isFinite(rr) ? (1 / (1 + rr)) * 100 : NaN;

      $("#pos-out-loss").textContent = fmtYen(maxLoss);
      $("#pos-out-loss-sub").textContent = `総資金の ${fmtNum(riskPct, 1)}%（推奨：2%以内）`;

      const rrEl = $("#pos-out-rr");
      rrEl.textContent = Number.isFinite(rr) ? `1 : ${fmtNum(rr, 2)}` : "価格設定を確認";
      rrEl.className = `kpi-val ${rr >= 2 ? "bull" : rr < 1 ? "bear" : ""}`;
      $("#pos-out-rr-sub").textContent = Number.isFinite(breakEvenWr)
        ? `損益分岐勝率：${fmtNum(breakEvenWr, 1)}%`
        : "エントリー・損切り・利確の向きを揃えてください";

      if (!Number.isFinite(capital) || riskDist <= 0) {
        $("#pos-out-size").textContent = "—";
        $("#pos-out-size-sub").textContent = "エントリーと損切り価格を異なる値にしてください";
        $("#pos-out-profit").textContent = "—";
        $("#pos-out-profit-sub").textContent = "";
        return;
      }

      if (m === "stock") {
        const rawShares = maxLoss / riskDist;
        const unitShares = Math.floor(rawShares / 100) * 100;
        const estCost = rawShares * entry;
        $("#pos-out-size").textContent = unitShares >= 100 ? `${unitShares.toLocaleString("ja-JP")} 株` : `${Math.floor(rawShares)} 株（単元未満）`;
        $("#pos-out-size-sub").textContent = `理論値 ${Math.floor(rawShares).toLocaleString("ja-JP")}株 / 必要資金目安 ${fmtYen(estCost)}`;
        const expProfit = Number.isFinite(rr) ? maxLoss * rr : NaN;
        $("#pos-out-profit").textContent = Number.isFinite(expProfit) ? `+${fmtYen(expProfit)}` : "—";
        $("#pos-out-profit-sub").textContent = `損切り幅：${fmtNum((riskDist / entry) * 100, 2)}%`;
      } else if (m === "fx") {
        // Cross-yen default: 100 pips = 1.00 yen; pip size 0.01 yen -> 1 unit = 1 yen per 1.00 move
        const pipSize = parseFloat(fxPipValInp.value) || 0.01; // 0.01 for JPY pairs, 0.0001 for USD pairs
        const pips = riskDist / pipSize;
        const yenPerPipPer10k = pipSize === 0.01 ? 100 : 150; // Approx 150 JPY/USD for non-JPY quote
        const lots10k = maxLoss / (pips * yenPerPipPer10k);
        const units = Math.floor(lots10k * 10000);
        $("#pos-out-size").textContent = `${fmtNum(lots10k, 2)} 万通貨`;
        $("#pos-out-size-sub").textContent = `${units.toLocaleString("ja-JP")}通貨（損切り幅 ${fmtNum(pips, 1)} pips）`;
        const expProfit = Number.isFinite(rr) ? maxLoss * rr : NaN;
        $("#pos-out-profit").textContent = Number.isFinite(expProfit) ? `+${fmtYen(expProfit)}` : "—";
        $("#pos-out-profit-sub").textContent = `利確幅：${fmtNum(rewardDist / pipSize, 1)} pips`;
      } else {
        const qty = maxLoss / riskDist;
        const notional = qty * entry;
        $("#pos-out-size").textContent = `${fmtNum(qty, 4)} 単位`;
        $("#pos-out-size-sub").textContent = `建玉総額 ${fmtYen(notional)}（資金比 ${fmtNum((notional / capital) * 100, 0)}%）`;
        const expProfit = Number.isFinite(rr) ? maxLoss * rr : NaN;
        $("#pos-out-profit").textContent = Number.isFinite(expProfit) ? `+${fmtYen(expProfit)}` : "—";
        $("#pos-out-profit-sub").textContent = `損切り幅：${fmtNum((riskDist / entry) * 100, 2)}%`;
      }

      // Drawdown resilience summary
      const rem5 = capital * Math.pow(1 - riskPct / 100, 5);
      const rem10 = capital * Math.pow(1 - riskPct / 100, 10);
      const warn = riskPct > 3 ? "警告：1回リスク3%超は連敗時の資金減少が急激です。1〜2%以内を推奨します。" : "健全なリスク設計です。連敗しても退場せず期待値収束まで耐えられます。";
      $("#pos-dd-summary").innerHTML = `
        <li>5連敗した場合の残高：<strong>${fmtYen(rem5)}</strong>（元本比 ${fmtNum((rem5 / capital) * 100, 1)}%）</li>
        <li>10連敗した場合の残高：<strong>${fmtYen(rem10)}</strong>（元本比 ${fmtNum((rem10 / capital) * 100, 1)}%）</li>
        <li>${escapeHtml(warn)}</li>
      `;
    }

    modeSel.addEventListener("change", () => syncModeUI(true));
    [capitalInp, riskInp, entryInp, stopInp, targetInp, fxPipValInp].forEach((el) => {
      if (el) el.addEventListener("input", calc);
    });
    syncModeUI(true);
  }

  /* Tool 3: Expectancy & Monte Carlo Simulator */
  function runMonteCarlo() {
    const canvas = $("#mc-canvas");
    if (!canvas) return;
    const wr = parseFloat($("#mc-winrate").value) || 45;
    const rr = parseFloat($("#mc-rr").value) || 1.8;
    const risk = parseFloat($("#mc-risk").value) || 1.5;
    const trades = parseInt($("#mc-trades").value, 10) || 100;

    const pWin = wr / 100;
    const expectancyR = pWin * rr - (1 - pWin) * 1;
    const pf = pWin < 1 ? (pWin * rr) / (1 - pWin) : 99;

    const expEl = $("#mc-out-exp");
    expEl.textContent = `${expectancyR >= 0 ? "+" : ""}${fmtNum(expectancyR, 2)} R`;
    expEl.className = `kpi-val ${expectancyR > 0 ? "bull" : "bear"}`;
    $("#mc-out-exp-sub").textContent = expectancyR > 0 ? "1トレードあたりプラス期待値" : "続ければ資金が減る設定";

    $("#mc-out-pf").textContent = fmtNum(pf, 2);
    $("#mc-out-pf-sub").textContent = pf >= 1.5 ? "優秀（1.5以上）" : pf >= 1.0 ? "黒字圏（1.0超）" : "赤字圏（1.0未満）";

    const res = CHARTS.drawMonteCarloCanvas(canvas, wr, rr, risk, trades);
    if (res) {
      $("#mc-out-median").textContent = `${fmtNum(res.medianFinal, 1)}%`;
      $("#mc-out-median-sub").textContent = `${trades}回後の24試行中央値（開始100%）`;
      $("#mc-out-dd").textContent = `-${fmtNum(res.avgMaxDD, 1)}%`;
      $("#mc-out-dd-sub").textContent = `資産半減発生率：${fmtNum(res.ruinRate, 0)}%`;
    }
  }

  function initMonteCarlo() {
    const ids = ["#mc-winrate", "#mc-rr", "#mc-risk", "#mc-trades"];
    ids.forEach((id) => {
      const el = $(id);
      if (el) el.addEventListener("input", runMonteCarlo);
    });
    const rerun = $("#mc-rerun-btn");
    if (rerun) rerun.addEventListener("click", runMonteCarlo);
    window.addEventListener("resize", () => {
      const pane = $("#pane-montecarlo");
      if (pane && !pane.hidden) runMonteCarlo();
    });
  }

  /* ------------------------------------------------------------------------
     9. Interactive 15-Question Quiz Engine
     ------------------------------------------------------------------------ */
  function initQuiz() {
    const qArea = $("#quiz-stage");
    const catBar = $("#quiz-cat-tabs");
    if (!qArea || !catBar) return;

    let currentList = [...DATA.quizQuestions];
    let idx = 0;
    let score = 0;
    let answered = false;

    function renderQuestion() {
      if (idx >= currentList.length) {
        const pct = Math.round((score / currentList.length) * 100);
        let msg = "基礎から実践まで幅広く押さえられています！";
        if (pct < 50) msg = "まずはPBRの恒等式と資金管理の章から復習してみましょう。";
        else if (pct < 80) msg = "良い理解度です！間違えた分野の図解を読み直すと定着します。";

        qArea.innerHTML = `
          <div style="text-align:center;padding:18px 8px;">
            <span class="chapter-eyebrow">QUIZ COMPLETED</span>
            <h3 style="font-size:1.8rem;margin:8px 0 10px;">正答率 ${pct}%（${score} / ${currentList.length}問）</h3>
            <p style="max-width:48ch;margin:0 auto 22px;">${escapeHtml(msg)}</p>
            <button type="button" class="btn btn-primary" id="quiz-restart-btn">もう一度挑戦する</button>
          </div>`;
        $("#quiz-restart-btn").addEventListener("click", () => {
          idx = 0;
          score = 0;
          answered = false;
          renderQuestion();
        });
        return;
      }

      const item = currentList[idx];
      answered = false;
      const letters = ["A", "B", "C", "D"];

      qArea.innerHTML = `
        <div class="quiz-top">
          <span class="tag tag-stock">${escapeHtml(item.cat)}</span>
          <span class="quiz-progress-text">Q ${idx + 1} / ${currentList.length} ・ 現在の正解：${score}</span>
        </div>
        <div class="quiz-q">${escapeHtml(item.q)}</div>
        <div class="quiz-options">
          ${item.options
            .map(
              (opt, i) => `
              <button type="button" class="quiz-opt" data-opt="${i}">
                <span class="opt-letter">${letters[i]}</span>
                <span>${escapeHtml(opt)}</span>
              </button>`
            )
            .join("")}
        </div>
        <div class="quiz-feedback" id="quiz-feedback" hidden></div>
        <div class="quiz-nav">
          <a href="${item.target}" class="btn btn-secondary" style="font-size:0.82rem;padding:8px 14px;">該当章を復習する</a>
          <button type="button" class="btn btn-primary" id="quiz-next-btn" hidden>${idx + 1 === currentList.length ? "結果を見る" : "次の問題へ"}</button>
        </div>`;

      $$(".quiz-opt", qArea).forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const picked = parseInt(btn.dataset.opt, 10);
          const isRight = picked === item.answer;
          if (isRight) score++;

          $$(".quiz-opt", qArea).forEach((b, bi) => {
            b.disabled = true;
            if (bi === item.answer) b.classList.add("correct");
            else if (bi === picked && !isRight) b.classList.add("wrong");
          });

          const fb = $("#quiz-feedback", qArea);
          fb.hidden = false;
          fb.innerHTML = `
            <strong style="color:${isRight ? "var(--bull)" : "var(--bear)"}">${isRight ? "正解です" : `不正解（正解は ${letters[item.answer]}）`}</strong>
            <div>${escapeHtml(item.explanation)}</div>`;

          const nextBtn = $("#quiz-next-btn", qArea);
          nextBtn.hidden = false;
          nextBtn.focus();
        });
      });

      $("#quiz-next-btn", qArea).addEventListener("click", () => {
        idx++;
        renderQuestion();
      });
    }

    catBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      $$(".tab-btn", catBar).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.qcat;
      if (filter === "all") currentList = [...DATA.quizQuestions];
      else if (filter === "pbr") currentList = DATA.quizQuestions.filter((q) => q.cat === "PBR・財務指標");
      else if (filter === "markets") currentList = DATA.quizQuestions.filter((q) => ["株式トレード", "FXトレード", "仮想通貨トレード"].includes(q.cat));
      else currentList = DATA.quizQuestions.filter((q) => ["テクニカル分析", "資金管理・心理"].includes(q.cat));
      idx = 0;
      score = 0;
      renderQuestion();
    });

    renderQuestion();
  }

  /* ------------------------------------------------------------------------
     10. Glossary & Global Command-Palette Search (Ctrl+K)
     ------------------------------------------------------------------------ */
  function initGlossaryAndSearch() {
    const grid = $("#glossary-grid");
    const filterInput = $("#glossary-filter");

    function renderGlossary(q = "") {
      if (!grid) return;
      const needle = q.trim().toLowerCase();
      const hits = DATA.glossary.filter(
        (g) => !needle || g.term.toLowerCase().includes(needle) || g.def.toLowerCase().includes(needle) || g.cat.toLowerCase().includes(needle)
      );
      if (!hits.length) {
        grid.innerHTML = `<p style="grid-column:1/-1;color:var(--text-tertiary);">該当する用語が見つかりませんでした。</p>`;
        return;
      }
      grid.innerHTML = hits
        .map(
          (g) => `
          <div class="glossary-card">
            <div class="glossary-term">
              <span>${escapeHtml(g.term)}</span>
              <a href="${g.target}" class="tag tag-neutral">${escapeHtml(g.cat)} →</a>
            </div>
            <p class="glossary-def">${escapeHtml(g.def)}</p>
          </div>`
        )
        .join("");
    }

    if (filterInput) {
      filterInput.addEventListener("input", () => renderGlossary(filterInput.value));
    }
    renderGlossary();

    // Build global search index
    const searchIndex = [
      ...DATA.glossary.map((g) => ({ title: g.term, cat: g.cat, snippet: g.def, target: g.target })),
      ...DATA.stockStrategies.map((s) => ({ title: s.name, cat: "株トレード", snippet: s.summary, target: "#stocks" })),
      ...DATA.fxStrategies.map((s) => ({ title: s.name, cat: "FXトレード", snippet: s.summary, target: "#fx" })),
      ...DATA.cryptoStrategies.map((s) => ({ title: s.name, cat: "仮想通貨", snippet: s.summary, target: "#crypto" })),
      ...DATA.technicalPatterns.map((p) => ({ title: p.name, cat: "テクニカル", snippet: p.desc, target: "#technical" })),
      ...DATA.biases.map((b) => ({ title: b.name, cat: "心理・資金管理", snippet: b.symptom, target: "#risk" })),
      { title: "PBR・ファンダメンタルズ診断シミュレーター", cat: "計算ツール", snippet: "株価・BPS・EPS・配当からPBR/PER/ROEとバリュートラップ診断を自動計算", target: "#lab" },
      { title: "ポジションサイズ＆リスク管理計算機", cat: "計算ツール", snippet: "株・FX・仮想通貨の推奨ロット・最大損失・RR比・連敗耐久を算出", target: "#lab" },
      { title: "期待値＆モンテカルロシミュレーター", cat: "計算ツール", snippet: "勝率とリスクリワード比から24通りの資産推移カーブを可視化", target: "#lab" }
    ];

    const backdrop = $("#search-modal-backdrop");
    const input = $("#global-search-input");
    const results = $("#global-search-results");
    const openBtn = $("#search-open-btn");
    const closeBtn = $("#search-close-btn");

    if (!backdrop || !input || !results) return;

    function openModal() {
      backdrop.classList.add("open");
      input.value = "";
      renderHits("");
      setTimeout(() => input.focus(), 30);
    }

    function closeModal() {
      backdrop.classList.remove("open");
    }

    function renderHits(q) {
      const needle = q.trim().toLowerCase();
      const matched = needle
        ? searchIndex.filter((item) => item.title.toLowerCase().includes(needle) || item.snippet.toLowerCase().includes(needle) || item.cat.toLowerCase().includes(needle)).slice(0, 14)
        : searchIndex.slice(0, 8);

      if (!matched.length) {
        results.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-tertiary);font-size:0.88rem;">「${escapeHtml(q)}」に一致する項目はありません。</div>`;
        return;
      }

      results.innerHTML = matched
        .map(
          (item) => `
          <button type="button" class="search-hit" data-target="${item.target}">
            <div class="search-hit-head">
              <span class="search-hit-title">${escapeHtml(item.title)}</span>
              <span class="tag tag-neutral">${escapeHtml(item.cat)}</span>
            </div>
            <div class="search-hit-snippet">${escapeHtml(item.snippet)}</div>
          </button>`
        )
        .join("");

      $$(".search-hit", results).forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.dataset.target;
          closeModal();
          const el = $(target);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        });
      });
    }

    if (openBtn) openBtn.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    input.addEventListener("input", () => renderHits(input.value));

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (backdrop.classList.contains("open")) closeModal();
        else openModal();
      } else if (e.key === "Escape" && backdrop.classList.contains("open")) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initNavigation();
    renderStaticContent();
    initTimeframeTabs();
    initPbrExplorer();
    initPbrChecklist();
    initTechnicalGallery();
    initLabTabs();
    initStockSimulator();
    initPositionCalculator();
    initMonteCarlo();
    initQuiz();
    initGlossaryAndSearch();
  });
})();
