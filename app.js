/* ==========================================================================
   Trade Atlas — View Switcher, Calculators, Quiz, Ads & Visitor Counter
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.TRADE_ATLAS_DATA;
  const CHARTS = window.TRADE_ATLAS_CHARTS;

  // Footer visitor counter (Abacus API, once per browser per day — aligned with Trivia)
  const VISITOR_API = "https://abacus.jasoncameron.dev";
  const VISITOR_COUNTER = "trade-guide-hisator-notebook/visitors";
  const VISITOR_COUNT_OFFSET = 0;
  const VISITOR_DAY_KEY = "trade-guide.visitor-day";

  const VALID_VIEWS = new Set(["overview", "stock", "fx", "crypto", "common", "tools"]);
  const ANCHOR_TO_VIEW = {
    "#overview": "overview",
    "#overview-timeframes": "overview",
    "#stocks": "stock",
    "#pbr-guide": "stock",
    "#pbr-map": "stock",
    "#pbr-traps": "stock",
    "#pbr-metrics": "stock",
    "#pbr-sectors": "stock",
    "#pbr-check": "stock",
    "#fx": "fx",
    "#fx-strategies": "fx",
    "#fx-pairs": "fx",
    "#fx-risks": "fx",
    "#crypto": "crypto",
    "#crypto-strategies": "crypto",
    "#crypto-risks": "crypto",
    "#technical": "common",
    "#risk": "common",
    "#biases": "common",
    "#lab": "tools",
    "#quiz": "tools",
    "#glossary": "tools"
  };

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const fmtYen = (n) => (Number.isFinite(n) ? `${Math.round(n).toLocaleString("ja-JP")}円` : "—");
  const fmtNum = (n, d = 2) =>
    Number.isFinite(n) ? n.toLocaleString("ja-JP", { minimumFractionDigits: d, maximumFractionDigits: d }) : "—";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let currentView = "overview";
  let activateLabToolFn = null;
  let setPosModeFn = null;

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
        if (currentView === "tools") runMonteCarlo();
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
     2. Market View Switcher & Navigation
     ------------------------------------------------------------------------ */
  function switchView(viewId, opts = {}) {
    const targetView = VALID_VIEWS.has(viewId) ? viewId : "overview";
    currentView = targetView;

    $$("[data-view-pane]").forEach((pane) => {
      pane.hidden = pane.dataset.viewPane !== targetView;
    });

    $$(".view-tab[data-view]").forEach((btn) => {
      const isActive = btn.dataset.view === targetView;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    if (opts.labTool && typeof activateLabToolFn === "function") {
      activateLabToolFn(opts.labTool);
    }
    if (opts.posMode && typeof setPosModeFn === "function") {
      setPosModeFn(opts.posMode);
    }

    if (opts.updateHash !== false) {
      const nextHash = opts.anchor || (targetView === "overview" ? "" : `#${targetView}`);
      try {
        if (nextHash) {
          history.replaceState(null, "", nextHash);
        } else {
          history.replaceState(null, "", window.location.pathname + window.location.search);
        }
      } catch (_) {
        // ignore
      }
    }

    if (targetView === "tools") {
      const mcPane = $("#pane-montecarlo");
      if (mcPane && !mcPane.hidden) {
        requestAnimationFrame(runMonteCarlo);
      }
    }

    if (opts.anchor) {
      const targetEl = $(opts.anchor);
      if (targetEl) {
        requestAnimationFrame(() => {
          targetEl.scrollIntoView({ behavior: opts.instant ? "auto" : "smooth", block: "start" });
        });
        return;
      }
    }

    if (opts.scrollTop !== false) {
      window.scrollTo({ top: 0, behavior: opts.instant ? "auto" : "smooth" });
    }
  }

  function navigateToTarget(targetHash) {
    if (!targetHash) return;
    const raw = targetHash.startsWith("#") ? targetHash : `#${targetHash}`;
    const viewName = raw.slice(1);
    if (VALID_VIEWS.has(viewName)) {
      switchView(viewName);
      return;
    }
    const mapped = ANCHOR_TO_VIEW[raw];
    if (mapped) {
      switchView(mapped, { anchor: raw });
    }
  }

  function initNavigation() {
    // View tab buttons
    $$(".view-tab[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView(btn.dataset.view);
      });
    });

    // Cross-view CTA buttons
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-switch-view]");
      if (trigger) {
        switchView(trigger.dataset.switchView, {
          anchor: trigger.dataset.anchor || null,
          labTool: trigger.dataset.labTool || null,
          posMode: trigger.dataset.posMode || null
        });
        return;
      }

      // Hash links pointing to another view (e.g. Glossary / Quiz review links)
      const anchor = e.target.closest('a[href^="#"]');
      if (anchor) {
        const href = anchor.getAttribute("href");
        if (href && href.length > 1) {
          const mapped = ANCHOR_TO_VIEW[href];
          if (mapped && mapped !== currentView) {
            e.preventDefault();
            switchView(mapped, { anchor: href });
          }
        }
      }
    });

    // Reading progress & Back to Top
    const bar = $("#reading-progress");
    const backTop = $("#back-to-top");

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      if (bar) bar.style.width = `${pct}%`;
      if (backTop) backTop.classList.toggle("visible", scrollTop > 420);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backTop) {
      backTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Initial URL hash routing
    const applyHash = (instant) => {
      const hash = window.location.hash;
      if (!hash) {
        switchView("overview", { updateHash: false, scrollTop: false, instant });
        return;
      }
      const key = hash.slice(1);
      if (VALID_VIEWS.has(key)) {
        switchView(key, { updateHash: false, instant });
      } else if (ANCHOR_TO_VIEW[hash]) {
        switchView(ANCHOR_TO_VIEW[hash], { anchor: hash, updateHash: false, instant });
      }
    };

    window.addEventListener("hashchange", () => applyHash(false));
    applyHash(true);
  }

  /* ------------------------------------------------------------------------
     3. Render Static Diagrams & Structured Reference Content
     ------------------------------------------------------------------------ */
  function renderStaticContent() {
    const bsWrap = $("#bs-pbr-diagram");
    if (bsWrap) bsWrap.innerHTML = CHARTS.renderBsPbrDiagram();

    const fxSessionWrap = $("#fx-session-diagram");
    if (fxSessionWrap) fxSessionWrap.innerHTML = CHARTS.renderFxSessionDiagram();

    const cryptoCycleWrap = $("#crypto-cycle-diagram");
    if (cryptoCycleWrap) cryptoCycleWrap.innerHTML = CHARTS.renderCryptoCycleDiagram();

    const rrCurveWrap = $("#rr-breakeven-diagram");
    if (rrCurveWrap) rrCurveWrap.innerHTML = CHARTS.renderRiskBreakevenSvg();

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

    renderStrategyGrid("#stock-strategies-grid", DATA.stockStrategies, "tag-stock");
    renderStrategyGrid("#fx-strategies-grid", DATA.fxStrategies, "tag-fx");
    renderStrategyGrid("#crypto-strategies-grid", DATA.cryptoStrategies, "tag-crypto");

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

    const biasGrid = $("#biases-grid");
    if (biasGrid) {
      biasGrid.innerHTML = DATA.biases
        .map(
          (b) => `
          <article class="strategy-card compact-card">
            <h3>${escapeHtml(b.name)}</h3>
            <p class="strategy-summary">${escapeHtml(b.symptom)}</p>
            <div class="strategy-specs">
              <div class="spec-row"><span class="spec-label">対策</span><span class="spec-val">${escapeHtml(b.fix)}</span></div>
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
        <article class="strategy-card compact-card">
          <div class="strategy-meta">
            <span class="tag ${tagClass}">${escapeHtml(s.marketTag)}</span>
            <span class="tag tag-neutral">${escapeHtml(s.horizon)}</span>
          </div>
          <h3>${escapeHtml(s.name)}</h3>
          <p class="strategy-summary">${escapeHtml(s.summary)}</p>
          <div class="strategy-specs">
            <div class="spec-row"><span class="spec-label">入口</span><span class="spec-val">${escapeHtml(s.entry)}</span></div>
            <div class="spec-row"><span class="spec-label">出口</span><span class="spec-val">${escapeHtml(s.exit)}</span></div>
            <div class="spec-row"><span class="spec-label">注意</span><span class="spec-val">${escapeHtml(s.pitfall)}</span></div>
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
      grid.className = items.length === 1 ? "card-grid-1" : "card-grid-4";
      grid.innerHTML = items
        .map(
          (t) => `
          <article class="strategy-card compact-card">
            <div class="strategy-card-head">
              <h3>${escapeHtml(t.name)}</h3>
              <span class="tag tag-neutral mono">${escapeHtml(t.horizon)}</span>
            </div>
            <div class="strategy-specs" style="border-top:none;padding-top:0;">
              <div class="spec-row"><span class="spec-label">値幅</span><span class="spec-val">${escapeHtml(t.targetMove)}</span></div>
              <div class="spec-row"><span class="spec-label">道具</span><span class="spec-val">${escapeHtml(t.primaryTools)}</span></div>
              <div class="spec-row"><span class="spec-label">長所</span><span class="spec-val">${escapeHtml(t.pros)}</span></div>
              <div class="spec-row"><span class="spec-label">短所</span><span class="spec-val">${escapeHtml(t.cons)}</span></div>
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
        badge = "低ROE・解散価値割れ（罠警戒）";
        desc = "ROEが8%未満で割引中。自社株買い・増配などの改善策があるかが鍵。";
      } else if (pbr < 1.0 && roe >= 8) {
        badge = "高ROE × PBR1倍割れ（有力バリュー）";
        desc = "稼ぐ力は合格圏なのにPER放置の歪みゾーン。一時利益でないか確認。";
      } else if (roe >= 12 && per >= 18) {
        badge = "高成長プレミアム型";
        desc = "高ROE×成長期待で高PBR。絶対値ではなく成長持続性で評価。";
      } else if (roe < 8 && per >= 18) {
        badge = "回復期待先行ゾーン";
        desc = "足元ROEは低いが将来のV字回復を織り込み済み。期待外れに注意。";
      } else {
        badge = "バランス適正圏";
        desc = "ROEとPERが均衡。今後のEPS成長＋株主還元がリターンの源泉。";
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
      if (scoreEl) scoreEl.textContent = `${count} / ${checks.length}`;
      if (verdictEl) {
        if (count === 0) verdictEl.textContent = "気になる低PBR銘柄でチェック";
        else if (count <= 2) verdictEl.textContent = "バリュートラップ警戒度高め。";
        else if (count <= 4) verdictEl.textContent = "標準的。改善策（カタリスト）の有無が決め手。";
        else verdictEl.textContent = "質の高いバリュー候補。";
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
     7. Technical Patterns Gallery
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
     8. Practical Lab: 3 Calculators
     ------------------------------------------------------------------------ */
  function initLabTabs() {
    const bar = $("#lab-tabs");
    if (!bar) return;

    function activateTool(target) {
      $$(".tab-btn", bar).forEach((b) => b.classList.toggle("active", b.dataset.tool === target));
      $$(".lab-pane").forEach((pane) => {
        pane.hidden = pane.id !== `pane-${target}`;
      });
      if (target === "montecarlo") {
        requestAnimationFrame(runMonteCarlo);
      }
    }

    activateLabToolFn = activateTool;

    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      activateTool(btn.dataset.tool);
    });
  }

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
      $("#sim-out-pbr-sub").textContent = pbr < 1 ? "解散価値割れ" : pbr <= 2 ? "標準圏" : "成長期待圏";

      $("#sim-out-per").textContent = Number.isFinite(per) ? `${fmtNum(per, 1)}倍` : eps <= 0 ? "赤字" : "—";
      $("#sim-out-per-sub").textContent = Number.isFinite(per)
        ? per < 12 ? "低PER" : per <= 20 ? "標準レンジ" : "高期待"
        : "純利益マイナス/ゼロ";

      const roeEl = $("#sim-out-roe");
      roeEl.textContent = Number.isFinite(roe) ? `${fmtNum(roe, 1)}%` : "—";
      roeEl.className = `kpi-val ${roe >= 10 ? "bull" : roe < 5 ? "bear" : "caution"}`;
      $("#sim-out-roe-sub").textContent = roe >= 10 ? "優秀（10%超）" : roe >= 8 ? "8%目安クリア" : "改善余地あり";

      $("#sim-out-div").textContent = Number.isFinite(divYield) ? `${fmtNum(divYield, 2)}%` : "—";
      $("#sim-out-div-sub").textContent = Number.isFinite(payout) ? `配当性向 ${fmtNum(payout, 0)}%` : "無配/赤字配当";

      const notes = [];
      if (Number.isFinite(pbr) && Number.isFinite(roe)) {
        notes.push(`PER ${Number.isFinite(per) ? fmtNum(per, 1) : "—"}倍 × ROE ${fmtNum(roe, 1)}% ＝ PBR ${fmtNum(pbr, 2)}倍`);
      }
      if (pbr < 1.0 && roe < 6) {
        notes.push("【罠注意】PBR1倍割れ＋低ROE（6%未満）。現金比率と改善策を確認。");
      } else if (pbr < 1.0 && roe >= 8) {
        notes.push("【割安候補】ROE8%以上でPBR1倍割れ。過去5年利益の安定性を確認。");
      } else if (pbr >= 3.0) {
        notes.push("【高評価帯】高ROE・高成長が前提。成長鈍化時のPER縮小に注意。");
      } else {
        notes.push("【標準評価】PBR1〜3倍。EPS成長率＋配当利回りがリターン軸。");
      }

      if (Number.isFinite(payout) && payout > 80) {
        notes.push(`【減配警戒】配当性向${fmtNum(payout, 0)}%。FCFで配当を賄えているか確認。`);
      }
      if (equity > 0 && equity < 20) {
        notes.push(`【負債点検】自己資本比率${equity}%（金融業以外は金利耐性を確認）。`);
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
      stock: { capital: 1000000, risk: 1.5, entry: 2000, stop: 1880, target: 2300, entryLbl: "エントリー（円）", stopLbl: "損切り（円）", targetLbl: "利確目標（円）" },
      fx: { capital: 500000, risk: 1.0, entry: 150.0, stop: 149.6, target: 150.8, entryLbl: "エントリー（例150.00）", stopLbl: "損切り（例149.60）", targetLbl: "利確目標（例150.80）" },
      crypto: { capital: 500000, risk: 1.0, entry: 12000000, stop: 11200000, target: 13800000, entryLbl: "エントリー（円）", stopLbl: "損切り（円）", targetLbl: "利確目標（円）" }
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

    setPosModeFn = (mode) => {
      if (modeDefaults[mode]) {
        modeSel.value = mode;
        syncModeUI(true);
      }
    };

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
      $("#pos-out-loss-sub").textContent = `資金比 ${fmtNum(riskPct, 1)}%（推奨2%以内）`;

      const rrEl = $("#pos-out-rr");
      rrEl.textContent = Number.isFinite(rr) ? `1 : ${fmtNum(rr, 2)}` : "価格確認";
      rrEl.className = `kpi-val ${rr >= 2 ? "bull" : rr < 1 ? "bear" : ""}`;
      $("#pos-out-rr-sub").textContent = Number.isFinite(breakEvenWr)
        ? `必要勝率 ${fmtNum(breakEvenWr, 1)}%`
        : "価格の向きを揃えてください";

      if (!Number.isFinite(capital) || riskDist <= 0) {
        $("#pos-out-size").textContent = "—";
        $("#pos-out-size-sub").textContent = "エントリー≠損切りに設定";
        $("#pos-out-profit").textContent = "—";
        $("#pos-out-profit-sub").textContent = "";
        return;
      }

      if (m === "stock") {
        const rawShares = maxLoss / riskDist;
        const unitShares = Math.floor(rawShares / 100) * 100;
        const estCost = rawShares * entry;
        $("#pos-out-size").textContent = unitShares >= 100 ? `${unitShares.toLocaleString("ja-JP")} 株` : `${Math.floor(rawShares)} 株（単元未満）`;
        $("#pos-out-size-sub").textContent = `理論 ${Math.floor(rawShares).toLocaleString("ja-JP")}株 / 必要資金 ${fmtYen(estCost)}`;
        const expProfit = Number.isFinite(rr) ? maxLoss * rr : NaN;
        $("#pos-out-profit").textContent = Number.isFinite(expProfit) ? `+${fmtYen(expProfit)}` : "—";
        $("#pos-out-profit-sub").textContent = `損切り幅 ${fmtNum((riskDist / entry) * 100, 2)}%`;
      } else if (m === "fx") {
        const pipSize = parseFloat(fxPipValInp.value) || 0.01;
        const pips = riskDist / pipSize;
        const yenPerPipPer10k = pipSize === 0.01 ? 100 : 150;
        const lots10k = maxLoss / (pips * yenPerPipPer10k);
        const units = Math.floor(lots10k * 10000);
        $("#pos-out-size").textContent = `${fmtNum(lots10k, 2)} 万通貨`;
        $("#pos-out-size-sub").textContent = `${units.toLocaleString("ja-JP")}通貨（損切 ${fmtNum(pips, 1)}pips）`;
        const expProfit = Number.isFinite(rr) ? maxLoss * rr : NaN;
        $("#pos-out-profit").textContent = Number.isFinite(expProfit) ? `+${fmtYen(expProfit)}` : "—";
        $("#pos-out-profit-sub").textContent = `利確幅 ${fmtNum(rewardDist / pipSize, 1)}pips`;
      } else {
        const qty = maxLoss / riskDist;
        const notional = qty * entry;
        $("#pos-out-size").textContent = `${fmtNum(qty, 4)} 単位`;
        $("#pos-out-size-sub").textContent = `建玉 ${fmtYen(notional)}（資金比 ${fmtNum((notional / capital) * 100, 0)}%）`;
        const expProfit = Number.isFinite(rr) ? maxLoss * rr : NaN;
        $("#pos-out-profit").textContent = Number.isFinite(expProfit) ? `+${fmtYen(expProfit)}` : "—";
        $("#pos-out-profit-sub").textContent = `損切り幅 ${fmtNum((riskDist / entry) * 100, 2)}%`;
      }

      const rem5 = capital * Math.pow(1 - riskPct / 100, 5);
      const rem10 = capital * Math.pow(1 - riskPct / 100, 10);
      const warn = riskPct > 3 ? "警告：1回3%超は連敗で急減。1〜2%以内を推奨。" : "健全なリスク設計（連敗耐性あり）。";
      $("#pos-dd-summary").innerHTML = `
        <li>5連敗後：<strong>${fmtYen(rem5)}</strong>（${fmtNum((rem5 / capital) * 100, 1)}%）</li>
        <li>10連敗後：<strong>${fmtYen(rem10)}</strong>（${fmtNum((rem10 / capital) * 100, 1)}%）</li>
        <li>${escapeHtml(warn)}</li>
      `;
    }

    modeSel.addEventListener("change", () => syncModeUI(true));
    [capitalInp, riskInp, entryInp, stopInp, targetInp, fxPipValInp].forEach((el) => {
      if (el) el.addEventListener("input", calc);
    });
    syncModeUI(true);
  }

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
    $("#mc-out-exp-sub").textContent = expectancyR > 0 ? "プラス期待値" : "マイナス期待値";

    $("#mc-out-pf").textContent = fmtNum(pf, 2);
    $("#mc-out-pf-sub").textContent = pf >= 1.5 ? "優秀" : pf >= 1.0 ? "黒字圏" : "赤字圏";

    const res = CHARTS.drawMonteCarloCanvas(canvas, wr, rr, risk, trades);
    if (res) {
      $("#mc-out-median").textContent = `${fmtNum(res.medianFinal, 1)}%`;
      $("#mc-out-median-sub").textContent = `${trades}回後（開始100%）`;
      $("#mc-out-dd").textContent = `-${fmtNum(res.avgMaxDD, 1)}%`;
      $("#mc-out-dd-sub").textContent = `半減率 ${fmtNum(res.ruinRate, 0)}%`;
    }
  }

  function initMonteCarlo() {
    ["#mc-winrate", "#mc-rr", "#mc-risk", "#mc-trades"].forEach((id) => {
      const el = $(id);
      if (el) el.addEventListener("input", runMonteCarlo);
    });
    const rerun = $("#mc-rerun-btn");
    if (rerun) rerun.addEventListener("click", runMonteCarlo);
    window.addEventListener("resize", () => {
      const pane = $("#pane-montecarlo");
      if (currentView === "tools" && pane && !pane.hidden) runMonteCarlo();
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
        let msg = "基礎から実践までしっかり定着しています。";
        if (pct < 50) msg = "PBRの公式と資金管理から復習しましょう。";
        else if (pct < 80) msg = "良い理解度です。間違えた分野を図解で復習しましょう。";

        qArea.innerHTML = `
          <div style="text-align:center;padding:16px 8px;">
            <span class="chapter-eyebrow">QUIZ COMPLETED</span>
            <h3 style="font-size:1.7rem;margin:6px 0 8px;">正答率 ${pct}%（${score} / ${currentList.length}問）</h3>
            <p style="max-width:44ch;margin:0 auto 18px;">${escapeHtml(msg)}</p>
            <button type="button" class="btn btn-primary" id="quiz-restart-btn">もう一度挑戦</button>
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
          <span class="quiz-progress-text">Q ${idx + 1} / ${currentList.length} ・ 正解 ${score}</span>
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
          <a href="${item.target}" class="btn btn-secondary btn-sm">該当ページを復習</a>
          <button type="button" class="btn btn-primary btn-sm" id="quiz-next-btn" hidden>${idx + 1 === currentList.length ? "結果を見る" : "次へ →"}</button>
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
            <strong style="color:${isRight ? "var(--bull)" : "var(--bear)"}">${isRight ? "正解" : `不正解（正解：${letters[item.answer]}）`}</strong>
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
      else if (filter === "pbr") currentList = DATA.quizQuestions.filter((q) => q.cat === "PBR・財務");
      else if (filter === "markets") currentList = DATA.quizQuestions.filter((q) => ["株", "FX", "仮想通貨"].includes(q.cat));
      else currentList = DATA.quizQuestions.filter((q) => q.cat === "共通");
      idx = 0;
      score = 0;
      renderQuestion();
    });

    renderQuestion();
  }

  /* ------------------------------------------------------------------------
     10. Glossary & Global Search (Ctrl+K)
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
        grid.innerHTML = `<p style="grid-column:1/-1;color:var(--text-tertiary);">該当する用語がありません。</p>`;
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

    const searchIndex = [
      ...DATA.glossary.map((g) => ({ title: g.term, cat: g.cat, snippet: g.def, target: g.target })),
      ...DATA.stockStrategies.map((s) => ({ title: s.name, cat: "株", snippet: s.summary, target: "#stocks" })),
      ...DATA.fxStrategies.map((s) => ({ title: s.name, cat: "FX", snippet: s.summary, target: "#fx" })),
      ...DATA.cryptoStrategies.map((s) => ({ title: s.name, cat: "仮想通貨", snippet: s.summary, target: "#crypto" })),
      ...DATA.technicalPatterns.map((p) => ({ title: p.name, cat: "テクニカル", snippet: p.desc, target: "#technical" })),
      ...DATA.biases.map((b) => ({ title: b.name, cat: "心理", snippet: b.symptom, target: "#biases" })),
      { title: "PBR・指標診断シミュレーター", cat: "計算", snippet: "株価・BPS・EPSからPBR/PER/ROEと罠を自動診断", target: "#lab" },
      { title: "ロット・リスク計算機", cat: "計算", snippet: "株・FX・仮想通貨の推奨ロット・RR比・連敗耐性", target: "#lab" },
      { title: "期待値・モンテカルロ試算", cat: "計算", snippet: "勝率とRR比から24通りの資産推移カーブを描画", target: "#lab" }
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
        ? searchIndex
            .filter(
              (item) =>
                item.title.toLowerCase().includes(needle) ||
                item.snippet.toLowerCase().includes(needle) ||
                item.cat.toLowerCase().includes(needle)
            )
            .slice(0, 14)
        : searchIndex.slice(0, 8);

      if (!matched.length) {
        results.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-tertiary);font-size:0.86rem;">「${escapeHtml(q)}」に一致する項目はありません。</div>`;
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
          navigateToTarget(target);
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
     11. HisatorNotebook Ad Popup & Ad-Free UID Dialog (Trivia-aligned)
     ------------------------------------------------------------------------ */
  function initHisatorAds() {
    const adOverlay = $("#dialog-ad-popup");
    const adFreeOverlay = $("#dialog-adfree");
    const adFreeBody = $("#adfree-dialog-body");
    const headerAdBtn = $("#header-ad-btn");
    const footerAdLink = $("#footer-ad-link");
    const footerLicenseBtn = $("#footer-license-btn");
    const adPopupLicenseBtn = $("#ad-popup-license-btn");
    const adPopupDismissBtn = $("#ad-popup-dismiss-btn");

    let activeDialogName = null;
    let modalOpenerEl = null;
    let currentAdIsPreview = false;
    let pendingAdPopup = false;

    const getLicenseApi = () => window.hisatorLicense || null;
    const getLicenseStatus = () => {
      const api = getLicenseApi();
      return api && typeof api.getStatus === "function"
        ? api.getStatus()
        : { plan: "free", isAdFree: false, uid: null, verifiedAt: null, reason: null };
    };

    function getOverlay(name) {
      if (name === "ad") return adOverlay;
      if (name === "adfree") return adFreeOverlay;
      return null;
    }

    function formatDateTime(ts) {
      try {
        return new Date(ts).toLocaleString("ja-JP", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit"
        });
      } catch (_) {
        return new Date(ts).toLocaleString();
      }
    }

    function openDialog(name, openerEl) {
      const overlay = getOverlay(name);
      if (!overlay) return;
      if (activeDialogName && activeDialogName !== name) {
        closeDialog({ restoreFocus: false, suppressPendingAd: true });
      }
      activeDialogName = name;
      modalOpenerEl = openerEl || document.activeElement;
      if (name === "adfree") renderAdFreeDialog();
      overlay.hidden = false;
      document.body.classList.add("modal-open");
      const titleEl = $(".modal-title", overlay);
      if (titleEl && typeof titleEl.focus === "function") {
        setTimeout(() => titleEl.focus(), 20);
      }
    }

    function closeDialog(opts = {}) {
      if (!activeDialogName) return;
      const closingName = activeDialogName;
      const overlay = getOverlay(closingName);
      if (overlay) overlay.hidden = true;
      activeDialogName = null;
      document.body.classList.remove("modal-open");

      if (closingName === "ad") {
        const wasPreview = currentAdIsPreview;
        currentAdIsPreview = false;
        const api = getLicenseApi();
        if (!wasPreview && api && typeof api.recordAdDismissed === "function") {
          api.recordAdDismissed();
        }
      }

      if (opts.restoreFocus !== false && modalOpenerEl && typeof modalOpenerEl.focus === "function") {
        modalOpenerEl.focus();
      }
      modalOpenerEl = null;

      if (!opts.suppressPendingAd && pendingAdPopup && !activeDialogName) {
        pendingAdPopup = false;
        if (!getLicenseStatus().isAdFree) {
          setTimeout(() => showAdPopupDialog({ preview: false }), 0);
        }
      }
    }

    function showAdPopupDialog(options = {}) {
      const preview = Boolean(options.preview);
      const manual = Boolean(options.manual);
      if (!preview && !manual && getLicenseStatus().isAdFree) return;

      const searchOpen = $("#search-modal-backdrop")?.classList.contains("open");
      if (!preview && !manual && (activeDialogName || searchOpen)) {
        pendingAdPopup = true;
        return;
      }
      if (activeDialogName && activeDialogName !== "ad") {
        closeDialog({ restoreFocus: false, suppressPendingAd: true });
      }
      if (activeDialogName === "ad") return;

      currentAdIsPreview = preview;
      if (adPopupDismissBtn) {
        adPopupDismissBtn.textContent = preview ? "閉じる（プレビュー）" : "閉じる（次は30分後）";
      }
      openDialog("ad", options.openerEl || document.activeElement);

      const api = getLicenseApi();
      if (!preview && api && typeof api.recordAdShown === "function") {
        api.recordAdShown();
      }
    }

    function applyLicenseUi() {
      const lic = getLicenseStatus();
      const adFree = Boolean(lic.isAdFree);

      if (headerAdBtn) headerAdBtn.hidden = adFree;
      if (footerAdLink) footerAdLink.hidden = adFree;
      if (footerLicenseBtn) {
        footerLicenseBtn.textContent = adFree ? `Hisator ${lic.plan.toUpperCase()}（広告非表示）` : "広告非表示";
        footerLicenseBtn.classList.toggle("is-ad-free", adFree);
      }

      if (adFree && activeDialogName === "ad") {
        pendingAdPopup = false;
        closeDialog({ restoreFocus: true });
      }
      if (activeDialogName === "adfree") {
        renderAdFreeDialog();
      }
    }

    function renderAdFreeDialog() {
      if (!adFreeBody) return;
      adFreeBody.textContent = "";

      const api = getLicenseApi();
      const lic = getLicenseStatus();

      const statusBox = document.createElement("div");
      statusBox.className = "license-status-card" + (lic.isAdFree ? " is-pro" : "");

      const head = document.createElement("div");
      head.className = "license-status-head";

      const badge = document.createElement("span");
      badge.className = "license-plan-badge";
      badge.textContent = lic.isAdFree ? `✓ HisatorNotebook ${lic.plan.toUpperCase()} で広告非表示中` : "広告あり";
      head.appendChild(badge);

      if (lic.uid) {
        const clearBtn = document.createElement("button");
        clearBtn.type = "button";
        clearBtn.className = "btn btn-secondary btn-sm";
        clearBtn.textContent = "登録を解除";
        clearBtn.addEventListener("click", () => {
          if (api) api.clearUid();
        });
        head.appendChild(clearBtn);
      }

      const desc = document.createElement("p");
      desc.className = "license-status-desc";
      if (lic.isAdFree) {
        desc.textContent = `HisatorNotebook ${lic.plan.toUpperCase()} の利用者 ID で広告を非表示にしています。`;
      } else if (lic.reason === "lapsed") {
        desc.textContent = "登録した利用者 ID をログイン済みアカウントとして確認できなくなったため、広告表示に戻りました。";
      } else if (lic.reason === "unverified") {
        desc.textContent = "しばらく利用者 ID を確認できていないため広告表示に戻っています。接続時に自動再確認します。";
      } else {
        desc.textContent = "HisatorNotebook に Google アカウントでログインしている方は、Free プランでも利用者 ID (UID) で広告を非表示にできます。";
      }

      statusBox.appendChild(head);
      statusBox.appendChild(desc);

      const metaList = document.createElement("ul");
      metaList.className = "license-meta-list";
      if (lic.uid) {
        const li = document.createElement("li");
        li.textContent = `登録中の利用者 ID：${lic.uid}`;
        metaList.appendChild(li);
      }
      if (lic.isAdFree && lic.verifiedAt) {
        const li = document.createElement("li");
        li.textContent = `最終確認：${formatDateTime(lic.verifiedAt)}`;
        metaList.appendChild(li);
      }
      if (!lic.isAdFree && api) {
        const nextAt = api.getNextAdAt();
        if (nextAt) {
          const mins = Math.max(0, Math.ceil((nextAt - Date.now()) / 60000));
          const li = document.createElement("li");
          li.textContent = mins === 0 ? "次回の広告：間もなく表示（30分に1回）" : `次回の広告まで：約 ${mins} 分（30分に1回）`;
          metaList.appendChild(li);
        }
      }
      if (metaList.children.length > 0) statusBox.appendChild(metaList);

      if (!lic.isAdFree && api) {
        const previewWrap = document.createElement("div");
        previewWrap.style.marginTop = "10px";
        const previewBtn = document.createElement("button");
        previewBtn.type = "button";
        previewBtn.className = "btn btn-secondary btn-sm";
        previewBtn.textContent = "画面中央の広告をプレビュー";
        previewBtn.addEventListener("click", () => api.triggerAdPreview());
        previewWrap.appendChild(previewBtn);
        statusBox.appendChild(previewWrap);
      }

      adFreeBody.appendChild(statusBox);

      const feedbackP = document.createElement("p");
      feedbackP.className = "auth-message";
      feedbackP.setAttribute("role", "alert");
      feedbackP.hidden = true;

      function setMessage(kind, text) {
        feedbackP.className = "auth-message " + (kind === "error" ? "is-error" : "is-success");
        feedbackP.textContent = text;
        feedbackP.hidden = false;
      }

      if (!lic.isAdFree) {
        const form = document.createElement("form");
        form.className = "adfree-form";
        form.noValidate = true;

        const field = document.createElement("div");
        field.className = "field";

        const label = document.createElement("label");
        label.htmlFor = "adfree-uid-input";
        label.textContent = "HisatorNotebook の利用者 ID (UID)";

        const input = document.createElement("input");
        input.id = "adfree-uid-input";
        input.type = "text";
        input.autocomplete = "off";
        input.spellcheck = false;
        input.placeholder = "利用者 ID を貼り付け";
        if (lic.uid) input.value = lic.uid;

        const howTo = document.createElement("p");
        howTo.className = "tiny-note";
        howTo.style.margin = "4px 0 0";
        howTo.textContent = "HisatorNotebook の設定 →「Google アカウント」にある「利用者 ID (UID)」をコピーして貼り付けてください。";

        field.appendChild(label);
        field.appendChild(input);
        field.appendChild(howTo);
        form.appendChild(field);

        const submitBtn = document.createElement("button");
        submitBtn.type = "submit";
        submitBtn.className = "btn btn-primary";
        submitBtn.style.width = "100%";
        submitBtn.style.marginTop = "12px";
        submitBtn.textContent = "確認して広告を非表示にする";
        form.appendChild(submitBtn);

        form.addEventListener("submit", async (e) => {
          e.preventDefault();
          if (!api) return;
          submitBtn.disabled = true;
          submitBtn.textContent = "確認中...";
          feedbackP.hidden = true;
          const res = await api.applyUid(input.value);
          submitBtn.disabled = false;
          submitBtn.textContent = "確認して広告を非表示にする";
          if (res.ok) {
            setMessage("success", `HisatorNotebook ${res.status.plan.toUpperCase()} を確認しました！広告を非表示にしました。`);
          } else {
            const errMap = {
              empty: "利用者 ID (UID) を入力してください。",
              format: "利用者 ID の形式が正しくありません。",
              "not-pro": "ログイン済みアカウントではありません。HisatorNotebook でログイン後に UID を入力してください。",
              "rate-limit": "確認の回数が多すぎます。1分ほど待ってから再度お試しください。",
              storage: "ブラウザの保存領域が利用できないため登録できません。",
              network: "確認できませんでした。接続を確認して再度お試しください。"
            };
            setMessage("error", errMap[res.reason] || errMap.network);
          }
        });

        adFreeBody.appendChild(form);
      }

      adFreeBody.appendChild(feedbackP);
    }

    // Bind open/close buttons
    $$("[data-open-ad]").forEach((btn) => {
      btn.addEventListener("click", () => showAdPopupDialog({ manual: true, openerEl: btn }));
    });
    $$("[data-open-license]").forEach((btn) => {
      btn.addEventListener("click", () => openDialog("adfree", btn));
    });
    if (adPopupLicenseBtn) {
      adPopupLicenseBtn.addEventListener("click", () => {
        closeDialog({ restoreFocus: false, suppressPendingAd: true });
        openDialog("adfree", footerLicenseBtn);
      });
    }

    [adOverlay, adFreeOverlay].forEach((overlay) => {
      if (!overlay) return;
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay || e.target.closest("[data-dialog-close]")) {
          closeDialog();
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && activeDialogName) {
        closeDialog();
      }
    });

    const api = getLicenseApi();
    if (api) {
      api.onChange(applyLicenseUi);
      api.setAdTriggerHandler((opts) => showAdPopupDialog(opts));
    }
    applyLicenseUi();
  }

  /* ------------------------------------------------------------------------
     12. Visitor Counter (Abacus API, once per browser per day)
     ------------------------------------------------------------------------ */
  function initVisitorCounter() {
    const wrap = $("#footer-visitors");
    const countEl = $("#footer-visitors-count");
    if (!wrap || !countEl || typeof window.fetch !== "function") return;
    if (!/^https?:$/.test(window.location.protocol)) return;

    const now = new Date();
    const today = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
    let lastDay = null;
    try {
      lastDay = window.localStorage.getItem(VISITOR_DAY_KEY);
    } catch (_) {
      lastDay = null;
    }
    const alreadyCounted = lastDay === today;

    function showCount(rawVal) {
      const n = Number(rawVal);
      if (rawVal === undefined || rawVal === null || !Number.isFinite(n) || n < 0) return false;
      const total = Math.floor(n) + VISITOR_COUNT_OFFSET;
      countEl.textContent = total.toLocaleString("ja-JP");
      wrap.hidden = false;
      return true;
    }

    function fetchCounter(mode) {
      const url = `${VISITOR_API}/${mode}/${VISITOR_COUNTER}`;
      const controller = typeof AbortController === "function" ? new AbortController() : null;
      const timer = controller ? window.setTimeout(() => controller.abort(), 8000) : 0;
      return window
        .fetch(url, { cache: "no-store", credentials: "omit", signal: controller ? controller.signal : undefined })
        .then((res) => {
          if (res.status === 404 && mode === "get") {
            return fetchCounter("hit");
          }
          if (!res.ok) return null;
          return res.json();
        })
        .then((data) => {
          if (!data) return;
          const raw = data.value !== undefined ? data.value : data.count;
          if (showCount(raw) && !alreadyCounted) {
            try {
              window.localStorage.setItem(VISITOR_DAY_KEY, today);
            } catch (_) {
              // ignore private mode
            }
          }
        })
        .catch(() => {})
        .finally(() => {
          if (timer) window.clearTimeout(timer);
        });
    }

    fetchCounter(alreadyCounted ? "get" : "hit");
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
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
    initNavigation();
    initHisatorAds();
    initVisitorCounter();
  });
})();
