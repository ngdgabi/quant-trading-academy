window.QT = window.QT || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

window.QT._u = {
  tL(lang, obj) { return (obj && (obj[lang] || obj.hu || obj.en || obj.de)) || ""; },
  colors() {
    const light = document.documentElement.getAttribute("data-theme") === "light";
    return {
      bg: light ? "#f7fafc" : "#070d17",
      panel: light ? "#ebf2f8" : "#0e1726",
      grid: light ? "rgba(15,23,42,0.08)" : "rgba(226,232,240,0.08)",
      axis: light ? "rgba(15,23,42,0.38)" : "rgba(226,232,240,0.35)",
      text: light ? "#0f172a" : "#e2e8f0",
      muted: light ? "#475569" : "#94a3b8",
      accent: light ? "#0d9488" : "#2dd4bf",
      emerald: light ? "#059669" : "#34d399",
      gold: light ? "#d97706" : "#fbbf24",
      rose: light ? "#e11d48" : "#fb7185",
      sky: light ? "#0284c7" : "#38bdf8",
      violet: light ? "#7c3aed" : "#a78bfa"
    };
  },
  setupCanvas(canvas, w, h) {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = "100%";
    canvas.style.maxWidth = w + "px";
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  },
  observeTheme(redraw) {
    const obs = new MutationObserver(redraw);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  },
  fmt(v, d = 2) {
    if (!Number.isFinite(v)) return "∞";
    const r = Math.abs(v) < 1e-9 ? 0 : v;
    return Number(r.toFixed(d)).toString();
  },
  prng(seed) {
    let s = (seed >>> 0) || 123456789;
    return () => {
      s = (1664525 * s + 1013904223) >>> 0;
      return s / 4294967296;
    };
  },
  randn(rng) {
    const u1 = Math.max(1e-9, rng()), u2 = rng();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  },
  genOHLC(n, seed, drift = 0.0004, vol = 0.015, trendWave = 0.0) {
    const rng = this.prng(seed), bars = [];
    let p = 100;
    for (let i = 0; i < n; i++) {
      const wave = trendWave * Math.sin(i / 14);
      const o = p;
      const r = drift + wave + vol * this.randn(rng);
      const c = Math.max(15, o * Math.exp(r));
      const h = Math.max(o, c) * (1 + Math.abs(vol * 0.55 * this.randn(rng)));
      const l = Math.max(10, Math.min(o, c) * (1 - Math.abs(vol * 0.55 * this.randn(rng))));
      bars.push({ o, h, l, c });
      p = c;
    }
    return bars;
  },
  drawBgGrid(ctx, W, H, pad, c) {
    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = c.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
      const y = pad.t + ((H - pad.t - pad.b) * i) / 5;
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
    }
    for (let i = 0; i <= 6; i++) {
      const x = pad.l + ((W - pad.l - pad.r) * i) / 6;
      ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, H - pad.b); ctx.stroke();
    }
  }
};

// =========================================================================
// LAB 00: Backtest Equity, Friction, Edge vs. Frequency & Sharpe/Sortino/Omega
// =========================================================================
window.QT.simulators.backtestMetricsLab = {
  category: "backtest_momentum", chapter: "ch0",
  title: { hu: "Backtest Metrikák & Mercer 50,75% Él Labor", en: "Backtest Metrics & Mercer 50.75% Edge Lab", zh: "回测绩效指标与 50.75% 微小优势实验室", de: "Backtest-Metriken & Mercer-50,75%-Edge-Labor" },
  desc: {
    hu: "Állítsd a találati arányt (p), az ügyletek számát (N) és a tranzakciós költséget (bps) — nézd meg élőben a tőkegörbét, a visszaesést (MDD), a Sharpe-, Sortino- és Omega-rátát!",
    en: "Tune win rate (p), trade count (N), and round-trip friction (bps) to see live equity curve, Maximum Drawdown (MDD), Sharpe, Sortino, and Omega ratios.",
    zh: "调节胜率 (p)、交易次数 (N) 与单次摩擦成本 (bps)，实时观察资金曲线、最大回撤、夏普、索提诺与欧米茄比率变化。",
    de: "Verändere Trefferquote (p), Trade-Anzahl (N) und Kosten (bps) für Live-Equity-Kurve, MDD, Sharpe, Sortino und Omega."
  },
  mount(el, lang) {
    const U = window.QT._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>${L({ hu: "Találati arány p", en: "Win Rate p", zh: "胜率 p", de: "Trefferquote p" })}: <span id="bm_pv">52.0%</span></label><input id="bm_p" type="range" min="48" max="60" step="0.25" value="52"></div>
        <div class="ctrl"><label>${L({ hu: "Ügyletek száma N", en: "Trades N", zh: "交易次数 N", de: "Trades N" })}: <span id="bm_nv">400</span></label><input id="bm_n" type="range" min="50" max="1200" step="50" value="400"></div>
        <div class="ctrl"><label>${L({ hu: "Költség (bps)", en: "Friction (bps)", zh: "摩擦成本 (bps)", de: "Kosten (bps)" })}: <span id="bm_cv">5</span></label><input id="bm_c" type="range" min="0" max="25" step="1" value="5"></div>
        <div class="ctrl"><label>${L({ hu: "Minta", en: "Seed", zh: "随机种子", de: "Seed" })}</label><select id="bm_s"><option value="11">Seed #1</option><option value="42">Seed #2</option><option value="99">Seed #3</option></select></div>
      </div>
      <canvas class="sim-canvas" id="bm_cv_el" height="290"></canvas>
      <div class="metric-grid" id="bm_m"></div>
    `;
    const cv = el.querySelector("#bm_cv_el"), mEl = el.querySelector("#bm_m");
    const ids = ["bm_p", "bm_n", "bm_c", "bm_s"];
    function draw() {
      const p = +el.querySelector("#bm_p").value / 100;
      const N = +el.querySelector("#bm_n").value;
      const bps = +el.querySelector("#bm_c").value;
      const seed = +el.querySelector("#bm_s").value;
      el.querySelector("#bm_pv").textContent = (p * 100).toFixed(2) + "%";
      el.querySelector("#bm_nv").textContent = N;
      el.querySelector("#bm_cv").textContent = bps + " bps";

      const rng = U.prng(seed * 7919);
      const eqGross = [10000], eqNet = [10000], retsNet = [];
      const bet = 0.008, cost = bps / 10000;
      for (let i = 0; i < N; i++) {
        const win = rng() < p ? 1 : -1;
        const rG = win * bet * (0.7 + 0.6 * rng());
        const rN = rG - cost;
        eqGross.push(eqGross[eqGross.length - 1] * (1 + rG));
        eqNet.push(Math.max(100, eqNet[eqNet.length - 1] * (1 + rN)));
        retsNet.push(rN);
      }
      const mean = retsNet.reduce((a, b) => a + b, 0) / N;
      const sd = Math.sqrt(retsNet.reduce((a, b) => a + (b - mean) ** 2, 0) / N) || 1e-6;
      const dsd = Math.sqrt(retsNet.reduce((a, b) => a + Math.min(b, 0) ** 2, 0) / N) || 1e-6;
      const sharpe = (mean / sd) * Math.sqrt(252);
      const sortino = (mean / dsd) * Math.sqrt(252);
      const gains = retsNet.reduce((a, b) => a + Math.max(b, 0), 0);
      const losses = retsNet.reduce((a, b) => a + Math.max(-b, 0), 0) || 1e-6;
      const omega = gains / losses;
      let peak = eqNet[0], mdd = 0;
      const dd = eqNet.map((v) => { peak = Math.max(peak, v); const d = (v - peak) / peak; mdd = Math.min(mdd, d); return d; });

      const W = 680, H = 290, pad = { l: 54, r: 16, t: 18, b: 28 };
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawBgGrid(ctx, W, H, pad, c);
      const allV = eqGross.concat(eqNet);
      const minV = Math.min(...allV) * 0.96, maxV = Math.max(...allV) * 1.04;
      const X = (i) => pad.l + (i / N) * (W - pad.l - pad.r);
      const Y = (v) => pad.t + ((maxV - v) / (maxV - minV || 1)) * (H - pad.t - pad.b);

      // Drawdown shading
      ctx.fillStyle = "rgba(251,113,133,0.14)";
      ctx.beginPath();
      for (let i = 0; i <= N; i++) {
        const x = X(i), y = H - pad.b + dd[i] * 90;
        if (i === 0) ctx.moveTo(x, H - pad.b);
        ctx.lineTo(x, Math.max(pad.t, y));
      }
      ctx.lineTo(X(N), H - pad.b); ctx.closePath(); ctx.fill();

      // Gross (frictionless)
      ctx.strokeStyle = c.sky; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]);
      ctx.beginPath();
      eqGross.forEach((v, i) => (i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v))));
      ctx.stroke(); ctx.setLineDash([]);

      // Net equity
      ctx.strokeStyle = eqNet[N] >= 10000 ? c.emerald : c.rose; ctx.lineWidth = 2.4;
      ctx.beginPath();
      eqNet.forEach((v, i) => (i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v))));
      ctx.stroke();

      ctx.fillStyle = c.muted; ctx.font = "11px ui-monospace, monospace";
      ctx.fillText("$" + Math.round(maxV), 6, pad.t + 10);
      ctx.fillText("$" + Math.round(minV), 6, H - pad.b);
      ctx.fillStyle = c.sky; ctx.fillText("— Frictionless (0 bps)", pad.l + 8, pad.t + 12);
      ctx.fillStyle = eqNet[N] >= 10000 ? c.emerald : c.rose; ctx.fillText("— Net Equity (" + bps + " bps)", pad.l + 170, pad.t + 12);

      const retPct = ((eqNet[N] / 10000 - 1) * 100);
      mEl.innerHTML = `
        <div class="metric"><span class="m-lbl">${L({ hu: "Nettó Hozam", en: "Net Return", zh: "净收益率", de: "Nettorendite" })}</span><span class="m-val ${retPct >= 0 ? "emerald" : "rose"}">${retPct >= 0 ? "+" : ""}${U.fmt(retPct, 1)}%</span></div>
        <div class="metric"><span class="m-lbl">Sharpe</span><span class="m-val sky">${U.fmt(sharpe, 2)}</span></div>
        <div class="metric"><span class="m-lbl">Sortino</span><span class="m-val violet">${U.fmt(sortino, 2)}</span></div>
        <div class="metric"><span class="m-lbl">Omega (τ=0)</span><span class="m-val gold">${U.fmt(omega, 2)}</span></div>
        <div class="metric"><span class="m-lbl">Max Drawdown</span><span class="m-val rose">${U.fmt(mdd * 100, 1)}%</span></div>
      `;
    }
    ids.forEach((id) => el.querySelector("#" + id).addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 01: MACD vs. Awesome Oscillator (Saucer) Control-Group Benchmark
// =========================================================================
window.QT.simulators.macdAwesomeLab = {
  category: "backtest_momentum", chapter: "ch1",
  title: { hu: "MACD vs. Awesome Oscillator (Saucer) Összehasonlító Labor", en: "MACD vs. Awesome Oscillator (Saucer) Benchmark Lab", zh: "MACD 与 AO（茶托形态）对照组回测实验室", de: "MACD vs. Awesome Oscillator (Saucer) Benchmark-Labor" },
  desc: {
    hu: "Hasonlítsd össze élőben a MACD mozgóátlag-keresztezést és az Awesome Oscillator Saucer jelzéseket trendelő vagy oldalazó piacon!",
    en: "Compare MACD crossovers head-to-head against Awesome Oscillator Saucer signals across trending vs. choppy regimes.",
    zh: "在趋势行情与震荡行情中，实时对比 MACD 均线交叉与 AO 茶托信号的买卖点及收益表现。",
    de: "Vergleiche MACD-Crossovers direkt gegen Awesome-Oscillator-Saucer in Trend- und Seitwärtsmärkten."
  },
  mount(el, lang) {
    const U = window.QT._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>MACD Fast: <span id="ma_fv">12</span></label><input id="ma_f" type="range" min="5" max="18" step="1" value="12"></div>
        <div class="ctrl"><label>MACD Slow: <span id="ma_sv">26</span></label><input id="ma_s" type="range" min="20" max="45" step="1" value="26"></div>
        <div class="ctrl"><label>${L({ hu: "Piaci rezsim", en: "Market Regime", zh: "市场体制", de: "Marktregime" })}</label>
          <select id="ma_reg"><option value="trend">${L({ hu: "Trendelő hullám", en: "Trending Wave", zh: "趋势波段", de: "Trendwelle" })}</option><option value="chop">${L({ hu: "Oldalazó zaj", en: "Sideways Chop", zh: "横盘震荡", de: "Seitwärts-Chop" })}</option></select>
        </div>
      </div>
      <canvas class="sim-canvas" id="ma_cv" height="310"></canvas>
      <div class="metric-grid" id="ma_m"></div>
    `;
    const cv = el.querySelector("#ma_cv"), mEl = el.querySelector("#ma_m");
    function sma(arr, w) {
      return arr.map((_, i) => {
        if (i < w - 1) return null;
        let s = 0; for (let j = i - w + 1; j <= i; j++) s += arr[j];
        return s / w;
      });
    }
    function ema(arr, w) {
      const k = 2 / (w + 1), out = [arr[0]];
      for (let i = 1; i < arr.length; i++) out.push(arr[i] * k + out[i - 1] * (1 - k));
      return out;
    }
    function draw() {
      const f = +el.querySelector("#ma_f").value, sl = +el.querySelector("#ma_s").value;
      const reg = el.querySelector("#ma_reg").value;
      el.querySelector("#ma_fv").textContent = f; el.querySelector("#ma_sv").textContent = sl;
      const bars = U.genOHLC(140, reg === "trend" ? 31 : 77, reg === "trend" ? 0.0018 : 0.0, reg === "trend" ? 0.012 : 0.018, reg === "trend" ? 0.012 : 0.004);
      const close = bars.map((b) => b.c), mid = bars.map((b) => (b.h + b.l) / 2);
      const ef = ema(close, f), es = ema(close, sl);
      const macd = close.map((_, i) => ef[i] - es[i]);
      const ao5 = sma(mid, 5), ao34 = sma(mid, 34);
      const ao = mid.map((_, i) => (ao5[i] !== null && ao34[i] !== null ? ao5[i] - ao34[i] : 0));

      // Backtest simple long/flat
      let mPos = 0, aPos = 0, mEq = 1, aEq = 1, mTrades = 0, aTrades = 0;
      const saucers = [];
      for (let i = 35; i < bars.length; i++) {
        const ret = close[i] / close[i - 1] - 1;
        mEq *= 1 + mPos * ret;
        aEq *= 1 + aPos * ret;
        const newM = macd[i] > 0 ? 1 : 0;
        if (newM !== mPos) { mPos = newM; mTrades++; }
        if (ao[i] > 0 && ao[i - 2] > ao[i - 1] && ao[i - 1] > 0 && ao[i] > ao[i - 1]) {
          if (aPos !== 1) { aPos = 1; aTrades++; }
          saucers.push({ i, dir: 1 });
        } else if (ao[i] < 0 && ao[i - 2] < ao[i - 1] && ao[i - 1] < 0 && ao[i] < ao[i - 1]) {
          if (aPos !== 0) { aPos = 0; aTrades++; }
          saucers.push({ i, dir: -1 });
        }
      }

      const W = 680, H = 310, pad = { l: 48, r: 16, t: 16, b: 22 };
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawBgGrid(ctx, W, H, pad, c);
      const splitY = 185;
      const minP = Math.min(...close) * 0.97, maxP = Math.max(...close) * 1.03;
      const X = (i) => pad.l + (i / (bars.length - 1)) * (W - pad.l - pad.r);
      const Yp = (v) => pad.t + ((maxP - v) / (maxP - minP || 1)) * (splitY - pad.t - 10);

      ctx.strokeStyle = c.text; ctx.lineWidth = 1.6;
      ctx.beginPath(); close.forEach((v, i) => (i ? ctx.lineTo(X(i), Yp(v)) : ctx.moveTo(X(i), Yp(v)))); ctx.stroke();
      ctx.strokeStyle = c.accent; ctx.lineWidth = 1.8;
      ctx.beginPath(); ef.forEach((v, i) => (i ? ctx.lineTo(X(i), Yp(v)) : ctx.moveTo(X(i), Yp(v)))); ctx.stroke();
      ctx.strokeStyle = c.gold; ctx.lineWidth = 1.8;
      ctx.beginPath(); es.forEach((v, i) => (i ? ctx.lineTo(X(i), Yp(v)) : ctx.moveTo(X(i), Yp(v)))); ctx.stroke();

      // Lower panel: AO bars
      const maxAO = Math.max(1e-3, ...ao.map(Math.abs));
      const zeroY = splitY + (H - pad.b - splitY) / 2;
      ctx.strokeStyle = c.axis; ctx.beginPath(); ctx.moveTo(pad.l, zeroY); ctx.lineTo(W - pad.r, zeroY); ctx.stroke();
      const bw = Math.max(2, (W - pad.l - pad.r) / bars.length - 1);
      for (let i = 34; i < bars.length; i++) {
        const h = (ao[i] / maxAO) * ((H - pad.b - splitY) * 0.44);
        ctx.fillStyle = ao[i] >= ao[i - 1] ? c.emerald : c.rose;
        ctx.fillRect(X(i) - bw / 2, h >= 0 ? zeroY - h : zeroY, bw, Math.abs(h));
      }
      saucers.forEach((sc) => {
        ctx.fillStyle = sc.dir > 0 ? c.emerald : c.rose;
        ctx.beginPath(); ctx.arc(X(sc.i), Yp(close[sc.i]), 4.5, 0, Math.PI * 2); ctx.fill();
      });

      const bh = (close[close.length - 1] / close[35] - 1) * 100;
      mEl.innerHTML = `
        <div class="metric"><span class="m-lbl">MACD Return</span><span class="m-val sky">${U.fmt((mEq - 1) * 100, 1)}%</span></div>
        <div class="metric"><span class="m-lbl">Awesome Saucer</span><span class="m-val emerald">${U.fmt((aEq - 1) * 100, 1)}%</span></div>
        <div class="metric"><span class="m-lbl">Buy &amp; Hold</span><span class="m-val gold">${U.fmt(bh, 1)}%</span></div>
        <div class="metric"><span class="m-lbl">MACD / AO Trades</span><span class="m-val violet">${mTrades} / ${aTrades}</span></div>
      `;
    }
    ["ma_f", "ma_s", "ma_reg"].forEach((id) => el.querySelector("#" + id).addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 02: Heikin-Ashi Transformer & Shooting Star Ratio Inspector
// =========================================================================
window.QT.simulators.heikinAshiCandleLab = {
  category: "backtest_momentum", chapter: "ch2",
  title: { hu: "Heikin-Ashi Gyertyaszűrő & Shooting Star Detektor", en: "Heikin-Ashi Filter & Shooting Star Detector", zh: "Heikin-Ashi 平均 K 线与流星线检测器", de: "Heikin-Ashi-Filter & Shooting-Star-Detektor" },
  desc: {
    hu: "Válts a nyers OHLC és a Heikin-Ashi gyertyák között — figyeld, mennyivel kevesebb a színváltás (zaj), és állítsd a Shooting Star kanóc/test küszöbét!",
    en: "Toggle raw OHLC vs. Heikin-Ashi bars to measure noise-flip reduction, and adjust Shooting Star wick-to-body criteria.",
    zh: "切换原始 OHLC 与 Heikin-Ashi 平均 K 线以量化降噪效果，并实时调节流星线上影线/实体比例阈值。",
    de: "Wechsle zwischen Roh-OHLC und Heikin-Ashi zur Messung der Rauschreduktion und passe das Shooting-Star-Verhältnis an."
  },
  mount(el, lang) {
    const U = window.QT._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>${L({ hu: "Ábrázolás", en: "Chart Mode", zh: "K 线模式", de: "Darstellung" })}</label>
          <select id="ha_mode"><option value="ha">Heikin-Ashi</option><option value="raw">Standard OHLC</option></select>
        </div>
        <div class="ctrl"><label>${L({ hu: "Min. felső kanóc/test", en: "Min Upper Wick/Body", zh: "最小上影线/实体比", de: "Min. Docht/Körper" })}: <span id="ha_wv">2.0×</span></label><input id="ha_w" type="range" min="1.2" max="3.5" step="0.1" value="2.0"></div>
        <div class="ctrl"><label>${L({ hu: "Adatsor", en: "Series", zh: "行情样本", de: "Datenreihe" })}</label><select id="ha_sd"><option value="17">Series A</option><option value="53">Series B</option><option value="88">Series C</option></select></div>
      </div>
      <canvas class="sim-canvas" id="ha_cv" height="295"></canvas>
      <div class="metric-grid" id="ha_m"></div>
    `;
    const cv = el.querySelector("#ha_cv"), mEl = el.querySelector("#ha_m");
    function draw() {
      const mode = el.querySelector("#ha_mode").value;
      const wRatio = +el.querySelector("#ha_w").value;
      const seed = +el.querySelector("#ha_sd").value;
      el.querySelector("#ha_wv").textContent = wRatio.toFixed(1) + "×";

      const raw = U.genOHLC(48, seed, 0.001, 0.022, 0.015);
      // Inject 2 realistic Shooting Star peaks
      [15, 34].forEach((idx) => {
        const b = raw[idx];
        b.c = b.o * 0.992;
        b.l = b.c * 0.998;
        b.h = b.o + (b.o - b.c) * 2.8;
      });

      const ha = [];
      for (let i = 0; i < raw.length; i++) {
        const r = raw[i];
        const hc = (r.o + r.h + r.l + r.c) / 4;
        const ho = i === 0 ? r.o : (ha[i - 1].o + ha[i - 1].c) / 2;
        ha.push({ o: ho, c: hc, h: Math.max(r.h, ho, hc), l: Math.min(r.l, ho, hc) });
      }
      const flips = (arr) => {
        let f = 0;
        for (let i = 1; i < arr.length; i++) if ((arr[i].c >= arr[i].o) !== (arr[i - 1].c >= arr[i - 1].o)) f++;
        return f;
      };
      const stars = [];
      raw.forEach((b, i) => {
        const body = Math.max(1e-4, Math.abs(b.o - b.c));
        const up = b.h - Math.max(b.o, b.c);
        const lo = Math.min(b.o, b.c) - b.l;
        if (b.c < b.o && up >= wRatio * body && lo <= 0.4 * body) stars.push(i);
      });

      const bars = mode === "ha" ? ha : raw;
      const W = 680, H = 295, pad = { l: 48, r: 16, t: 18, b: 24 };
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawBgGrid(ctx, W, H, pad, c);
      const minV = Math.min(...bars.map((b) => b.l)) * 0.98;
      const maxV = Math.max(...bars.map((b) => b.h)) * 1.02;
      const step = (W - pad.l - pad.r) / bars.length;
      const Y = (v) => pad.t + ((maxV - v) / (maxV - minV || 1)) * (H - pad.t - pad.b);

      bars.forEach((b, i) => {
        const x = pad.l + (i + 0.5) * step;
        const bull = b.c >= b.o;
        const col = bull ? c.emerald : c.rose;
        ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x, Y(b.h)); ctx.lineTo(x, Y(b.l)); ctx.stroke();
        const top = Y(Math.max(b.o, b.c)), bot = Y(Math.min(b.o, b.c));
        ctx.fillRect(x - step * 0.34, top, step * 0.68, Math.max(2, bot - top));
        if (stars.includes(i)) {
          ctx.fillStyle = c.gold;
          ctx.font = "700 12px sans-serif";
          ctx.fillText("★", x - 5, Y(b.h) - 5);
        }
      });

      mEl.innerHTML = `
        <div class="metric"><span class="m-lbl">${L({ hu: "OHLC színváltások", en: "Raw OHLC Color Flips", zh: "原始 K 线变色次数", de: "OHLC-Farbwechsel" })}</span><span class="m-val rose">${flips(raw)}</span></div>
        <div class="metric"><span class="m-lbl">${L({ hu: "Heikin-Ashi váltások", en: "Heikin-Ashi Flips", zh: "HA 变色次数", de: "Heikin-Ashi-Wechsel" })}</span><span class="m-val emerald">${flips(ha)}</span></div>
        <div class="metric"><span class="m-lbl">${L({ hu: "Zajcsökkentés", en: "Noise Reduction", zh: "降噪幅度", de: "Rauschreduktion" })}</span><span class="m-val sky">${U.fmt((1 - flips(ha) / Math.max(1, flips(raw))) * 100, 0)}%</span></div>
        <div class="metric"><span class="m-lbl">Shooting Stars (★)</span><span class="m-val gold">${stars.length}</span></div>
      `;
    }
    ["ha_mode", "ha_w", "ha_sd"].forEach((id) => el.querySelector("#" + id).addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 03: Dual Thrust & Opening Range Breakout Lab
// =========================================================================
window.QT.simulators.breakoutDualThrustLab = {
  category: "breakout_patterns", chapter: "ch3",
  title: { hu: "Dual Thrust & Nyitósáv-Kitörés (k₁ / k₂) Labor", en: "Dual Thrust & Opening Range Breakout (k₁ / k₂) Lab", zh: "Dual Thrust 非对称开盘区间突破实验室", de: "Dual-Thrust- & Opening-Range-Labor (k₁ / k₂)" },
  desc: {
    hu: "Állítsd az előző N-napos Range-et és az aszimmetrikus k₁ (Long) / k₂ (Short) szorzókat a napon belüli kitörés és fordulás megfigyeléséhez!",
    en: "Adjust prior N-day Range and asymmetric k₁ (Long) / k₂ (Short) multipliers to simulate intraday breakout triggers, reversals, and EOD exit.",
    zh: "调节前 N 日振幅与非对称乘数 k₁（做多）/ k₂（做空），观察日内突破、反手与收盘强平收益。",
    de: "Passe N-Tage-Range sowie asymmetrische Multiplikatoren k₁/k₂ für Intraday-Ausbrüche und EOD-Schluss an."
  },
  mount(el, lang) {
    const U = window.QT._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>k₁ (Long): <span id="dt_k1v">0.50</span></label><input id="dt_k1" type="range" min="0.15" max="1.0" step="0.05" value="0.50"></div>
        <div class="ctrl"><label>k₂ (Short): <span id="dt_k2v">0.50</span></label><input id="dt_k2" type="range" min="0.15" max="1.0" step="0.05" value="0.50"></div>
        <div class="ctrl"><label>${L({ hu: "Előző Range", en: "Prior Range", zh: "前序振幅", de: "Vor-Range" })}: <span id="dt_rv">3.2</span></label><input id="dt_r" type="range" min="1.5" max="6.0" step="0.2" value="3.2"></div>
        <div class="ctrl"><label>${L({ hu: "Napi forgatókönyv", en: "Intraday Session", zh: "日内情景", de: "Session" })}</label>
          <select id="dt_sc"><option value="up">${L({ hu: "London Bika-kitörés", en: "London Bull Breakout", zh: "多头单边突破", de: "Bull-Ausbruch" })}</option><option value="rev">${L({ hu: "Hamis kitörés → Forduló", en: "Fakeout → Reversal", zh: "假突破反手下跌", de: "Fehlausbruch → Umkehr" })}</option></select>
        </div>
      </div>
      <canvas class="sim-canvas" id="dt_cv" height="285"></canvas>
      <div class="metric-grid" id="dt_m"></div>
    `;
    const cv = el.querySelector("#dt_cv"), mEl = el.querySelector("#dt_m");
    function draw() {
      const k1 = +el.querySelector("#dt_k1").value, k2 = +el.querySelector("#dt_k2").value;
      const rng = +el.querySelector("#dt_r").value, sc = el.querySelector("#dt_sc").value;
      el.querySelector("#dt_k1v").textContent = k1.toFixed(2);
      el.querySelector("#dt_k2v").textContent = k2.toFixed(2);
      el.querySelector("#dt_rv").textContent = rng.toFixed(1);

      const openP = 100, upper = openP + k1 * rng, lower = openP - k2 * rng;
      const rgen = U.prng(sc === "up" ? 105 : 209);
      const pts = [openP];
      for (let i = 1; i <= 78; i++) {
        const t = i / 78;
        const drift = sc === "up" ? (t < 0.2 ? 0.03 : 0.055) : (t < 0.35 ? 0.08 : -0.11);
        pts.push(pts[i - 1] + drift + 0.24 * U.randn(rgen));
      }
      let pos = 0, entry = 0, pnl = 0, trades = 0;
      const events = [];
      for (let i = 1; i < pts.length; i++) {
        if (pts[i] > upper && pos !== 1) {
          if (pos === -1) pnl += entry - pts[i];
          pos = 1; entry = pts[i]; trades++; events.push({ i, p: pts[i], t: "L" });
        } else if (pts[i] < lower && pos !== -1) {
          if (pos === 1) pnl += pts[i] - entry;
          pos = -1; entry = pts[i]; trades++; events.push({ i, p: pts[i], t: "S" });
        }
      }
      if (pos === 1) pnl += pts[pts.length - 1] - entry;
      if (pos === -1) pnl += entry - pts[pts.length - 1];

      const W = 680, H = 285, pad = { l: 50, r: 16, t: 18, b: 26 };
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawBgGrid(ctx, W, H, pad, c);
      const minV = Math.min(...pts, lower) - 0.8, maxV = Math.max(...pts, upper) + 0.8;
      const X = (i) => pad.l + (i / (pts.length - 1)) * (W - pad.l - pad.r);
      const Y = (v) => pad.t + ((maxV - v) / (maxV - minV || 1)) * (H - pad.t - pad.b);

      ctx.fillStyle = "rgba(45,212,191,0.08)";
      ctx.fillRect(pad.l, Y(upper), W - pad.l - pad.r, Y(lower) - Y(upper));
      ctx.strokeStyle = c.emerald; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(pad.l, Y(upper)); ctx.lineTo(W - pad.r, Y(upper)); ctx.stroke();
      ctx.strokeStyle = c.rose;
      ctx.beginPath(); ctx.moveTo(pad.l, Y(lower)); ctx.lineTo(W - pad.r, Y(lower)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = c.muted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(pad.l, Y(openP)); ctx.lineTo(W - pad.r, Y(openP)); ctx.stroke();

      ctx.strokeStyle = c.gold; ctx.lineWidth = 2.3;
      ctx.beginPath(); pts.forEach((v, i) => (i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v)))); ctx.stroke();
      events.forEach((e) => {
        ctx.fillStyle = e.t === "L" ? c.emerald : c.rose;
        ctx.beginPath(); ctx.arc(X(e.i), Y(e.p), 5.5, 0, Math.PI * 2); ctx.fill();
      });

      const bias = k1 < k2 ? "Bullish (k₁<k₂)" : k1 > k2 ? "Bearish (k₁>k₂)" : "Neutral";
      mEl.innerHTML = `
        <div class="metric"><span class="m-lbl">Upper / Lower</span><span class="m-val sky">${U.fmt(upper, 2)} / ${U.fmt(lower, 2)}</span></div>
        <div class="metric"><span class="m-lbl">${L({ hu: "Napi EOD PnL", en: "Intraday EOD PnL", zh: "日内平仓盈亏", de: "EOD-PnL" })}</span><span class="m-val ${pnl >= 0 ? "emerald" : "rose"}">${pnl >= 0 ? "+" : ""}${U.fmt(pnl, 2)}%</span></div>
        <div class="metric"><span class="m-lbl">${L({ hu: "Fordulók", en: "Triggers", zh: "触发次数", de: "Auslösungen" })}</span><span class="m-val gold">${trades}</span></div>
        <div class="metric"><span class="m-lbl">Bias</span><span class="m-val violet">${bias}</span></div>
      `;
    }
    ["dt_k1", "dt_k2", "dt_r", "dt_sc"].forEach((id) => el.querySelector("#" + id).addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};
