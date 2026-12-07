window.QT = window.QT || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

// =========================================================================
// LAB 04: Parabolic SAR Recursive State-Machine Lab
// =========================================================================
window.QT.simulators.parabolicSarLab = {
  category: "breakout_patterns", chapter: "ch4",
  title: { hu: "Parabolic SAR Rekurzív Állapotgép Labor", en: "Parabolic SAR Recursive State-Machine Lab", zh: "Parabolic SAR 递归状态机实验室", de: "Parabolic-SAR-Zustandsautomat-Labor" },
  desc: {
    hu: "Állítsd a kezdő AF-et, a lépésközt (AF step) és a maximumot (AF max), és figyeld meg élőben a parabolikus felzárkózást és a trendfordulókat!",
    en: "Tune AF init, AF step, and AF max to watch the trailing stop accelerate parabolically and flip on price crossovers.",
    zh: "调节初始加速因子、步长与上限，实时观察抛物线跟踪止损的加速贴近与趋势翻转点。",
    de: "Verändere AF-Start, AF-Schritt und AF-Max für Live-Parabolic-SAR-Kurven und Trendwechsel."
  },
  mount(el, lang) {
    const U = window.QT._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>AF Step: <span id="ps_sv">0.02</span></label><input id="ps_s" type="range" min="0.01" max="0.06" step="0.01" value="0.02"></div>
        <div class="ctrl"><label>AF Max: <span id="ps_mv">0.20</span></label><input id="ps_m" type="range" min="0.10" max="0.40" step="0.02" value="0.20"></div>
        <div class="ctrl"><label>${L({ hu: "Kétgyertyás Clamping", en: "2-Bar Clamping", zh: "两柱钳位约束", de: "2-Kerzen-Clamping" })}</label>
          <select id="ps_cl"><option value="1">${L({ hu: "Bekapcsolva (Wilder)", en: "Enabled (Wilder)", zh: "开启（标准 Wilder）", de: "Aktiv (Wilder)" })}</option><option value="0">${L({ hu: "Kikapcsolva (naiv)", en: "Disabled (Naive)", zh: "关闭（简化版）", de: "Aus (Naiv)" })}</option></select>
        </div>
      </div>
      <canvas class="sim-canvas" id="ps_cv" height="295"></canvas>
      <div class="metric-grid" id="ps_mt"></div>
    `;
    const cv = el.querySelector("#ps_cv"), mEl = el.querySelector("#ps_mt");
    function draw() {
      const afStep = +el.querySelector("#ps_s").value, afMax = +el.querySelector("#ps_m").value;
      const clamp = el.querySelector("#ps_cl").value === "1";
      el.querySelector("#ps_sv").textContent = afStep.toFixed(2);
      el.querySelector("#ps_mv").textContent = afMax.toFixed(2);

      const bars = U.genOHLC(90, 44, 0.001, 0.014, 0.018);
      const n = bars.length, sar = [bars[0].l], trend = [1];
      let ep = bars[0].h, af = afStep, flips = 0, eq = 1;
      for (let i = 1; i < n; i++) {
        eq *= 1 + trend[i - 1] * (bars[i].c / bars[i - 1].c - 1);
        let ns = sar[i - 1] + af * (ep - sar[i - 1]);
        if (trend[i - 1] === 1) {
          if (clamp) ns = Math.min(ns, bars[i - 1].l, bars[Math.max(0, i - 2)].l);
          if (bars[i].l < ns) { trend.push(-1); sar.push(ep); ep = bars[i].l; af = afStep; flips++; }
          else { trend.push(1); sar.push(ns); if (bars[i].h > ep) { ep = bars[i].h; af = Math.min(af + afStep, afMax); } }
        } else {
          if (clamp) ns = Math.max(ns, bars[i - 1].h, bars[Math.max(0, i - 2)].h);
          if (bars[i].h > ns) { trend.push(1); sar.push(ep); ep = bars[i].h; af = afStep; flips++; }
          else { trend.push(-1); sar.push(ns); if (bars[i].l < ep) { ep = bars[i].l; af = Math.min(af + afStep, afMax); } }
        }
      }

      const W = 680, H = 295, pad = { l: 48, r: 16, t: 18, b: 24 };
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawBgGrid(ctx, W, H, pad, c);
      const minV = Math.min(...bars.map((b) => b.l), ...sar) * 0.98;
      const maxV = Math.max(...bars.map((b) => b.h), ...sar) * 1.02;
      const X = (i) => pad.l + (i / (n - 1)) * (W - pad.l - pad.r);
      const Y = (v) => pad.t + ((maxV - v) / (maxV - minV || 1)) * (H - pad.t - pad.b);

      ctx.strokeStyle = c.text; ctx.lineWidth = 1.9;
      ctx.beginPath(); bars.forEach((b, i) => (i ? ctx.lineTo(X(i), Y(b.c)) : ctx.moveTo(X(i), Y(b.c)))); ctx.stroke();

      sar.forEach((s, i) => {
        ctx.fillStyle = trend[i] === 1 ? c.emerald : c.rose;
        ctx.beginPath(); ctx.arc(X(i), Y(s), 3.1, 0, Math.PI * 2); ctx.fill();
      });

      mEl.innerHTML = `
        <div class="metric"><span class="m-lbl">${L({ hu: "Stratégia Hozam", en: "SAR Strategy Return", zh: "SAR 策略收益", de: "SAR-Rendite" })}</span><span class="m-val ${eq >= 1 ? "emerald" : "rose"}">${U.fmt((eq - 1) * 100, 1)}%</span></div>
        <div class="metric"><span class="m-lbl">${L({ hu: "Trendfordulók", en: "Reversal Flips", zh: "翻转次数", de: "Trendwechsel" })}</span><span class="m-val gold">${flips}</span></div>
        <div class="metric"><span class="m-lbl">${L({ hu: "Végső AF", en: "Final AF", zh: "最终 AF", de: "Aktuelles AF" })}</span><span class="m-val sky">${af.toFixed(2)}</span></div>
        <div class="metric"><span class="m-lbl">${L({ hu: "Aktuális trend", en: "Current Regime", zh: "当前趋势", de: "Trend" })}</span><span class="m-val ${trend[n - 1] > 0 ? "emerald" : "rose"}">${trend[n - 1] > 0 ? "LONG ▲" : "SHORT ▼"}</span></div>
      `;
    }
    ["ps_s", "ps_m", "ps_cl"].forEach((id) => el.querySelector("#" + id).addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 05: Bollinger Bands (W-Bottom) & RSI Oscillator Pattern Lab
// =========================================================================
window.QT.simulators.bbRsiPatternLab = {
  category: "breakout_patterns", chapter: "ch5",
  title: { hu: "Bollinger-szalag (W-Alj) & RSI Mintázatfelismerő Labor", en: "Bollinger Bands (W-Bottom) & RSI Pattern Lab", zh: "布林带 W 底与 RSI 振荡器形态实验室", de: "Bollinger-Bänder (W-Boden) & RSI-Muster-Labor" },
  desc: {
    hu: "Állítsd a Bollinger ablakot, a szórás-szorzót (k·σ) és az RSI periódust — nézd meg élőben a W-alj alátámasztást és az RSI túlfűtött/túladott zónáit!",
    en: "Adjust Bollinger window, k·σ multiplier, and RSI period to inspect W-bottom band support, squeeze bandwidth, and RSI momentum peaks.",
    zh: "调节布林带窗口、标准差倍数与 RSI 周期，实时观测 W 底轨道支撑、带宽收口与 RSI 动量形态。",
    de: "Verändere Bollinger-Fenster, k·σ-Multiplikator und RSI-Periode für W-Böden, Bandbreite und RSI-Spitzen."
  },
  mount(el, lang) {
    const U = window.QT._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>BB Window: <span id="br_wv">20</span></label><input id="br_w" type="range" min="10" max="30" step="2" value="20"></div>
        <div class="ctrl"><label>BB k·σ: <span id="br_kv">2.0</span></label><input id="br_k" type="range" min="1.2" max="3.0" step="0.2" value="2.0"></div>
        <div class="ctrl"><label>RSI Period: <span id="br_rv">14</span></label><input id="br_r" type="range" min="7" max="21" step="1" value="14"></div>
      </div>
      <canvas class="sim-canvas" id="br_cv" height="315"></canvas>
      <div class="metric-grid" id="br_m"></div>
    `;
    const cv = el.querySelector("#br_cv"), mEl = el.querySelector("#br_m");
    function draw() {
      const win = +el.querySelector("#br_w").value, k = +el.querySelector("#br_k").value, rsiP = +el.querySelector("#br_r").value;
      el.querySelector("#br_wv").textContent = win; el.querySelector("#br_kv").textContent = k.toFixed(1); el.querySelector("#br_rv").textContent = rsiP;

      // Synthetic series featuring a clean W-bottom then rally & RSI H&S
      const n = 120, rng = U.prng(555), close = [];
      for (let i = 0; i < n; i++) {
        let base = 100;
        if (i < 35) base = 104 - i * 0.45;
        else if (i < 50) base = 88.5 + (i - 35) * 0.72;
        else if (i < 66) base = 99.3 - (i - 50) * 0.58;
        else if (i < 95) base = 90.0 + (i - 66) * 0.78;
        else base = 112.5 - (i - 95) * 0.45;
        close.push(base + 1.1 * U.randn(rng));
      }
      const mid = [], up = [], lo = [];
      for (let i = 0; i < n; i++) {
        const s = Math.max(0, i - win + 1), slice = close.slice(s, i + 1);
        const m = slice.reduce((a, b) => a + b, 0) / slice.length;
        const sd = Math.sqrt(slice.reduce((a, b) => a + (b - m) ** 2, 0) / slice.length);
        mid.push(m); up.push(m + k * sd); lo.push(m - k * sd);
      }
      const rsi = [50];
      let ag = 0.5, al = 0.5;
      for (let i = 1; i < n; i++) {
        const d = close[i] - close[i - 1];
        ag = (ag * (rsiP - 1) + Math.max(d, 0)) / rsiP;
        al = (al * (rsiP - 1) + Math.max(-d, 0)) / rsiP;
        rsi.push(100 - 100 / (1 + ag / (al || 1e-6)));
      }
      let touchesLo = 0, touchesUp = 0, obDays = 0, osDays = 0;
      for (let i = win; i < n; i++) {
        if (close[i] < lo[i]) touchesLo++;
        if (close[i] > up[i]) touchesUp++;
        if (rsi[i] > 70) obDays++;
        if (rsi[i] < 30) osDays++;
      }

      const W = 680, H = 315, pad = { l: 48, r: 16, t: 16, b: 22 }, split = 195;
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawBgGrid(ctx, W, H, pad, c);
      const minP = Math.min(...lo) * 0.98, maxP = Math.max(...up) * 1.02;
      const X = (i) => pad.l + (i / (n - 1)) * (W - pad.l - pad.r);
      const Yp = (v) => pad.t + ((maxP - v) / (maxP - minP || 1)) * (split - pad.t - 10);

      // Fill band
      ctx.fillStyle = "rgba(56,189,248,0.10)";
      ctx.beginPath();
      up.forEach((v, i) => (i ? ctx.lineTo(X(i), Yp(v)) : ctx.moveTo(X(i), Yp(v))));
      for (let i = n - 1; i >= 0; i--) ctx.lineTo(X(i), Yp(lo[i]));
      ctx.closePath(); ctx.fill();

      [up, mid, lo].forEach((arr, idx) => {
        ctx.strokeStyle = idx === 1 ? c.gold : c.sky;
        ctx.lineWidth = idx === 1 ? 1.5 : 1.2;
        ctx.setLineDash(idx === 1 ? [] : [4, 3]);
        ctx.beginPath(); arr.forEach((v, i) => (i ? ctx.lineTo(X(i), Yp(v)) : ctx.moveTo(X(i), Yp(v)))); ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.strokeStyle = c.text; ctx.lineWidth = 2.1;
      ctx.beginPath(); close.forEach((v, i) => (i ? ctx.lineTo(X(i), Yp(v)) : ctx.moveTo(X(i), Yp(v)))); ctx.stroke();

      // Mark W-bottom troughs
      ctx.fillStyle = c.rose; ctx.beginPath(); ctx.arc(X(35), Yp(close[35]), 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c.emerald; ctx.beginPath(); ctx.arc(X(66), Yp(close[66]), 5, 0, Math.PI * 2); ctx.fill();

      // RSI lower panel
      const Yr = (v) => split + 8 + ((100 - v) / 100) * (H - pad.b - split - 8);
      ctx.strokeStyle = c.rose; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(pad.l, Yr(70)); ctx.lineTo(W - pad.r, Yr(70)); ctx.stroke();
      ctx.strokeStyle = c.emerald; ctx.beginPath(); ctx.moveTo(pad.l, Yr(30)); ctx.lineTo(W - pad.r, Yr(30)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = c.violet; ctx.lineWidth = 2;
      ctx.beginPath(); rsi.forEach((v, i) => (i ? ctx.lineTo(X(i), Yr(v)) : ctx.moveTo(X(i), Yr(v)))); ctx.stroke();

      const bw = ((up[n - 1] - lo[n - 1]) / mid[n - 1]) * 100;
      mEl.innerHTML = `
        <div class="metric"><span class="m-lbl">BandWidth</span><span class="m-val sky">${U.fmt(bw, 1)}%</span></div>
        <div class="metric"><span class="m-lbl">L₁ / L₂ vs Lower</span><span class="m-val emerald">${close[35] < lo[35] ? "< Lo" : "> Lo"} / ${close[66] > lo[66] ? "> Lo ✓" : "< Lo"}</span></div>
        <div class="metric"><span class="m-lbl">RSI &gt;70 / &lt;30</span><span class="m-val violet">${obDays} / ${osDays}</span></div>
        <div class="metric"><span class="m-lbl">${L({ hu: "Szalag áttörések", en: "Band Pierces", zh: "破轨次数", de: "Band-Durchbrüche" })}</span><span class="m-val gold">${touchesUp}▲ / ${touchesLo}▼</span></div>
      `;
    }
    ["br_w", "br_k", "br_r"].forEach((id) => el.querySelector("#" + id).addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 06: Pair Trading & Cointegration Spread Z-Score Lab
// =========================================================================
window.QT.simulators.pairTradingLab = {
  category: "statarb_macro", chapter: "ch6",
  title: { hu: "Pair Trading & Kointegrált Spread Z-Score Labor", en: "Pair Trading & Cointegration Z-Score Lab", zh: "配对交易与协整价差 Z-Score 实验室", de: "Pair-Trading- & Kointegrations-Z-Score-Labor" },
  desc: {
    hu: "Állítsd az átlaghoz való visszatérés sebességét (θ), a belépési küszöböt (±z) és teszteld mi történik, ha megszakad a kointegráció!",
    en: "Adjust mean-reversion speed (θ), entry band (±z), and toggle a structural cointegration break to see why rolling ADF re-checks save portfolios.",
    zh: "调节均值回归速度 (θ) 与开仓阈值 (±z)，并一键模拟“协整破裂”冲击，直观感受统计套利收益与断层风险。",
    de: "Verändere Mean-Reversion-Tempo (θ), Einstiegsband (±z) und teste einen Kointegrationsbruch live."
  },
  mount(el, lang) {
    const U = window.QT._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>Mean-Rev θ: <span id="pt_tv">0.22</span></label><input id="pt_t" type="range" min="0.02" max="0.45" step="0.02" value="0.22"></div>
        <div class="ctrl"><label>Entry ±z: <span id="pt_zv">1.5σ</span></label><input id="pt_z" type="range" min="0.8" max="2.6" step="0.2" value="1.5"></div>
        <div class="ctrl"><label>${L({ hu: "Rezsim", en: "Pair Regime", zh: "协整状态", de: "Regime" })}</label>
          <select id="pt_brk"><option value="0">${L({ hu: "Stabil kointegráció", en: "Stable Cointegration", zh: "稳定协整", de: "Stabile Kointegration" })}</option><option value="1">${L({ hu: "Strukturális törés!", en: "Cointegration Break!", zh: "结构破裂冲击！", de: "Kointegrationsbruch!" })}</option></select>
        </div>
      </div>
      <canvas class="sim-canvas" id="pt_cv" height="295"></canvas>
      <div class="metric-grid" id="pt_m"></div>
    `;
    const cv = el.querySelector("#pt_cv"), mEl = el.querySelector("#pt_m");
    function draw() {
      const theta = +el.querySelector("#pt_t").value, zEntry = +el.querySelector("#pt_z").value;
      const brk = el.querySelector("#pt_brk").value === "1";
      el.querySelector("#pt_tv").textContent = theta.toFixed(2);
      el.querySelector("#pt_zv").textContent = zEntry.toFixed(1) + "σ";

      const n = 150, rng = U.prng(612), spread = [0];
      for (let i = 1; i < n; i++) {
        const shock = (brk && i > 95) ? 0.14 : 0;
        const th = (brk && i > 95) ? 0.01 : theta;
        spread.push(spread[i - 1] - th * spread[i - 1] + shock + 0.85 * U.randn(rng));
      }
      // Compute z-score using first 60 bars as training (no look-ahead)
      const tr = spread.slice(0, 60);
      const mu = tr.reduce((a, b) => a + b, 0) / tr.length;
      const sd = Math.sqrt(tr.reduce((a, b) => a + (b - mu) ** 2, 0) / tr.length) || 1;
      const z = spread.map((s) => (s - mu) / sd);

      let pos = 0, pnl = 0, trades = 0;
      const pts = [];
      for (let i = 1; i < n; i++) {
        pnl += pos * (spread[i] - spread[i - 1]);
        if (pos === 0 && z[i] > zEntry) { pos = -1; trades++; pts.push({ i, v: z[i], c: "s" }); }
        else if (pos === 0 && z[i] < -zEntry) { pos = 1; trades++; pts.push({ i, v: z[i], c: "l" }); }
        else if ((pos === -1 && z[i] <= 0) || (pos === 1 && z[i] >= 0)) { pos = 0; pts.push({ i, v: z[i], c: "x" }); }
      }
      // Rough AR(1) t-stat proxy for ADF
      const halfLife = Math.log(2) / Math.max(0.01, theta);
      const W = 680, H = 295, pad = { l: 48, r: 16, t: 18, b: 24 };
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawBgGrid(ctx, W, H, pad, c);
      const maxZ = Math.max(3.2, ...z.map(Math.abs)) * 1.1;
      const X = (i) => pad.l + (i / (n - 1)) * (W - pad.l - pad.r);
      const Y = (v) => pad.t + ((maxZ - v) / (2 * maxZ)) * (H - pad.t - pad.b);

      ctx.strokeStyle = c.axis; ctx.beginPath(); ctx.moveTo(pad.l, Y(0)); ctx.lineTo(W - pad.r, Y(0)); ctx.stroke();
      ctx.strokeStyle = c.rose; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(pad.l, Y(zEntry)); ctx.lineTo(W - pad.r, Y(zEntry)); ctx.stroke();
      ctx.strokeStyle = c.emerald; ctx.beginPath(); ctx.moveTo(pad.l, Y(-zEntry)); ctx.lineTo(W - pad.r, Y(-zEntry)); ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = c.accent; ctx.lineWidth = 2.1;
      ctx.beginPath(); z.forEach((v, i) => (i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v)))); ctx.stroke();
      pts.forEach((pt) => {
        ctx.fillStyle = pt.c === "l" ? c.emerald : pt.c === "s" ? c.rose : c.gold;
        ctx.beginPath(); ctx.arc(X(pt.i), Y(pt.v), 4.5, 0, Math.PI * 2); ctx.fill();
      });

      mEl.innerHTML = `
        <div class="metric"><span class="m-lbl">${L({ hu: "Spread PnL", en: "Cumulative Spread PnL", zh: "累计价差盈亏", de: "Spread-PnL" })}</span><span class="m-val ${pnl >= 0 ? "emerald" : "rose"}">${pnl >= 0 ? "+" : ""}${U.fmt(pnl, 2)}</span></div>
        <div class="metric"><span class="m-lbl">Half-Life</span><span class="m-val sky">${U.fmt(halfLife, 1)} d</span></div>
        <div class="metric"><span class="m-lbl">Trades</span><span class="m-val gold">${trades}</span></div>
        <div class="metric"><span class="m-lbl">ADF Status</span><span class="m-val ${brk ? "rose" : "emerald"}">${brk ? "BROKEN (p>0.2)" : "STATIONARY ✓"}</span></div>
      `;
    }
    ["pt_t", "pt_z", "pt_brk"].forEach((id) => el.querySelector("#" + id).addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 07: Oil Money Petrocurrency Regime OLS & ±2σ Lab
// =========================================================================
window.QT.simulators.oilMoneyLab = {
  category: "statarb_macro", chapter: "ch7",
  title: { hu: "Oil Money Olajdeviza Rezsim & R²-szűrt OLS Labor", en: "Oil Money Petrocurrency Regime & R²-Gated OLS Lab", zh: "石油货币体制聚类与 R² 过滤回归实验室", de: "Oil-Money-Regime & R²-gefiltertes OLS-Labor" },
  desc: {
    hu: "Válassz olajdeviza-modellt (NOK/Brent, RUB/Urals, CAD/WCS) és állítsd az R² kaput — nézd meg, hogyan torzítja el a rezsimváltás a globális regressziót!",
    en: "Inspect NOK/Brent, RUB/Urals, or CAD/WCS scatter regimes, toggle K-Means regime splitting, and tune the R² trading gate.",
    zh: "切换 NOK/Brent、RUB/Urals 或 CAD/WCS 样本，对比全局回归与 K-Means 分体制回归的 R² 与 ±2σ 交易带。",
    de: "Untersuche NOK/Brent, RUB/Urals oder CAD/WCS und vergleiche globale Regression vs. K-Means-Regime-Split."
  },
  mount(el, lang) {
    const U = window.QT._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>${L({ hu: "Pár", en: "Petrocurrency Pair", zh: "石油货币对", de: "Währungspaar" })}</label>
          <select id="om_pair"><option value="nok">NOK/JPY vs Brent</option><option value="rub">RUB/AUD vs Urals (Shift)</option><option value="cad">CAD/AUD vs WCS</option></select>
        </div>
        <div class="ctrl"><label>K-Means Regime Split</label>
          <select id="om_split"><option value="1">${L({ hu: "Külön rezsimek (K=2)", en: "Split Regimes (K=2)", zh: "分体制回归 (K=2)", de: "Getrennte Regime (K=2)" })}</option><option value="0">${L({ hu: "Egyesített globális OLS", en: "Pooled Global OLS", zh: "全局混合 OLS", de: "Globale OLS" })}</option></select>
        </div>
        <div class="ctrl"><label>R² Gate: <span id="om_rv">0.70</span></label><input id="om_r" type="range" min="0.40" max="0.90" step="0.05" value="0.70"></div>
      </div>
      <canvas class="sim-canvas" id="om_cv" height="295"></canvas>
      <div class="metric-grid" id="om_m"></div>
    `;
    const cv = el.querySelector("#om_cv"), mEl = el.querySelector("#om_m");
    function ols(pts) {
      const n = pts.length;
      const mx = pts.reduce((a, p) => a + p.x, 0) / n, my = pts.reduce((a, p) => a + p.y, 0) / n;
      let num = 0, den = 0;
      pts.forEach((p) => { num += (p.x - mx) * (p.y - my); den += (p.x - mx) ** 2; });
      const b = num / (den || 1e-6), a = my - b * mx;
      let ssRes = 0, ssTot = 0;
      pts.forEach((p) => { ssRes += (p.y - (a + b * p.x)) ** 2; ssTot += (p.y - my) ** 2; });
      return { a, b, r2: 1 - ssRes / (ssTot || 1e-6), sigma: Math.sqrt(ssRes / n) };
    }
    function draw() {
      const pair = el.querySelector("#om_pair").value;
      const split = el.querySelector("#om_split").value === "1";
      const gate = +el.querySelector("#om_r").value;
      el.querySelector("#om_rv").textContent = gate.toFixed(2);

      const rng = U.prng(pair === "nok" ? 701 : pair === "rub" ? 702 : 703);
      const r1 = [], r2 = [];
      for (let i = 0; i < 45; i++) {
        const x = 35 + rng() * 35;
        const slope = pair === "nok" ? 0.14 : pair === "rub" ? 0.16 : 0.11;
        r1.push({ x, y: 6 + slope * x + (pair === "cad" ? 0.9 : 0.55) * U.randn(rng), g: 1 });
      }
      for (let i = 0; i < 45; i++) {
        const x = 50 + rng() * 35;
        const shift = pair === "rub" ? -4.8 : pair === "cad" ? -2.2 : -1.2;
        const slope = pair === "nok" ? 0.13 : pair === "rub" ? 0.15 : 0.10;
        r2.push({ x, y: 6 + shift + slope * x + 0.58 * U.randn(rng), g: 2 });
      }
      const all = r1.concat(r2);
      const fitAll = ols(all), fit1 = ols(r1), fit2 = ols(r2);

      const W = 680, H = 295, pad = { l: 50, r: 16, t: 18, b: 28 };
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawBgGrid(ctx, W, H, pad, c);
      const minX = 30, maxX = 90;
      const minY = Math.min(...all.map((p) => p.y)) - 1.5, maxY = Math.max(...all.map((p) => p.y)) + 1.5;
      const X = (v) => pad.l + ((v - minX) / (maxX - minX)) * (W - pad.l - pad.r);
      const Y = (v) => pad.t + ((maxY - v) / (maxY - minY || 1)) * (H - pad.t - pad.b);

      all.forEach((p) => {
        ctx.fillStyle = p.g === 1 ? c.sky : c.emerald;
        ctx.beginPath(); ctx.arc(X(p.x), Y(p.y), 3.6, 0, Math.PI * 2); ctx.fill();
      });
      function drawFit(f, x0, x1, col) {
        ctx.strokeStyle = col; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(X(x0), Y(f.a + f.b * x0)); ctx.lineTo(X(x1), Y(f.a + f.b * x1)); ctx.stroke();
        ctx.setLineDash([4, 4]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(X(x0), Y(f.a + f.b * x0 + 2 * f.sigma)); ctx.lineTo(X(x1), Y(f.a + f.b * x1 + 2 * f.sigma)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(X(x0), Y(f.a + f.b * x0 - 2 * f.sigma)); ctx.lineTo(X(x1), Y(f.a + f.b * x1 - 2 * f.sigma)); ctx.stroke();
        ctx.setLineDash([]);
      }
      if (split) { drawFit(fit1, 35, 70, c.sky); drawFit(fit2, 50, 85, c.emerald); }
      else { drawFit(fitAll, 35, 85, c.gold); }

      const activeR2 = split ? fit2.r2 : fitAll.r2;
      const pass = activeR2 >= gate;
      mEl.innerHTML = `
        <div class="metric"><span class="m-lbl">${L({ hu: "Globális R²", en: "Pooled R²", zh: "全局混合 R²", de: "Globales R²" })}</span><span class="m-val gold">${U.fmt(fitAll.r2, 3)}</span></div>
        <div class="metric"><span class="m-lbl">${L({ hu: "Rezsim 2 R²", en: "Regime 2 R²", zh: "体制 2 拟合 R²", de: "Regime-2 R²" })}</span><span class="m-val emerald">${U.fmt(fit2.r2, 3)}</span></div>
        <div class="metric"><span class="m-lbl">±2σ Band</span><span class="m-val sky">±${U.fmt(2 * (split ? fit2.sigma : fitAll.sigma), 2)}</span></div>
        <div class="metric"><span class="m-lbl">Trade Gate</span><span class="m-val ${pass ? "emerald" : "rose"}">${pass ? "OPEN ✓" : "BLOCKED ✕"}</span></div>
      `;
    }
    ["om_pair", "om_split", "om_r"].forEach((id) => el.querySelector("#" + id).addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};
