window.QT = window.QT || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

// =========================================================================
// LAB 08: Smart Farmers QP, Markowitz Frontier & Wisdom of Crowds Lab
// =========================================================================
window.QT.simulators.smartPortfolioLab = {
  category: "statarb_macro", chapter: "ch8",
  title: { hu: "Smart Farmers QP, Markowitz & Wisdom of Crowds Labor", en: "Smart Farmers QP, Markowitz Frontier & Crowds Lab", zh: "智慧农场凸优化、有效前沿与群体智慧实验室", de: "Smart-Farmers-QP, Markowitz & Wisdom-of-Crowds-Labor" },
  desc: {
    hu: "Válts a 3 quantamental motor között: (1) Malajziai termőföld konvex QP, (2) Markowitz hatékony front korrelációval, (3) Dawid–Skene elemzői konszenzus!",
    en: "Switch between all three quantamental engines: (1) Malaysian Crop Land QP, (2) Markowitz Mean-Variance Frontier, and (3) Dawid–Skene Analyst Debiasing.",
    zh: "一键切换三大基本面量化实验室：(1) 农作物二次规划种植分配；(2) 马科维茨有效前沿；(3) Dawid–Skene 卖方分析师偏差校正。",
    de: "Wechsle zwischen den drei Quantamental-Modellen: (1) Agrar-QP, (2) Markowitz-Frontier und (3) Dawid-Skene-Konsens."
  },
  mount(el, lang) {
    const U = window.QT._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>${L({ hu: "Projekt", en: "Project Mode", zh: "研究模块", de: "Modul" })}</label>
          <select id="sp_mode">
            <option value="qp">Smart Farmers (QP)</option>
            <option value="mpt">Portfolio Frontier (MPT)</option>
            <option value="crowd">Wisdom of Crowds (EM)</option>
          </select>
        </div>
        <div class="ctrl"><label><span id="sp_p1lbl">Land Budget</span>: <span id="sp_p1v">100</span></label><input id="sp_p1" type="range" min="40" max="160" step="5" value="100"></div>
        <div class="ctrl"><label><span id="sp_p2lbl">Palm Demand</span>: <span id="sp_p2v">1.0</span></label><input id="sp_p2" type="range" min="0.5" max="1.6" step="0.1" value="1.0"></div>
      </div>
      <canvas class="sim-canvas" id="sp_cv" height="285"></canvas>
      <div class="metric-grid" id="sp_m"></div>
    `;
    const cv = el.querySelector("#sp_cv"), mEl = el.querySelector("#sp_m");
    function draw() {
      const mode = el.querySelector("#sp_mode").value;
      const p1 = +el.querySelector("#sp_p1").value, p2 = +el.querySelector("#sp_p2").value;
      const W = 680, H = 285, pad = { l: 54, r: 20, t: 22, b: 34 };
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawBgGrid(ctx, W, H, pad, c);

      if (mode === "qp") {
        el.querySelector("#sp_p1lbl").textContent = L({ hu: "Földterület (ha)", en: "Arable Land (ha)", zh: "总耕地面积", de: "Ackerfläche" });
        el.querySelector("#sp_p2lbl").textContent = L({ hu: "Olajpálma kereslet", en: "Oil Palm Demand", zh: "油棕需求系数", de: "Ölpalmen-Nachfrage" });
        el.querySelector("#sp_p1v").textContent = p1; el.querySelector("#sp_p2v").textContent = p2.toFixed(1) + "×";

        // 4 crops: max sum (a_i * x_i - 0.5 * b_i * x_i^2) s.t. sum x_i <= Land, x_i >= 0 via water-filling KKT!
        const crops = [
          { name: "Oil Palm", a: 18 * p2, b: 0.24, col: c.emerald },
          { name: "Rubber", a: 14.5, b: 0.28, col: c.sky },
          { name: "Cocoa", a: 12.0, b: 0.34, col: c.gold },
          { name: "Coconut", a: 10.5, b: 0.38, col: c.violet }
        ];
        // Binary search Lagrange multiplier lambda >= 0
        let lo = 0, hi = 40;
        for (let it = 0; it < 40; it++) {
          const mid = (lo + hi) / 2;
          const sumX = crops.reduce((s, cr) => s + Math.max(0, (cr.a - mid) / cr.b), 0);
          if (sumX > p1) lo = mid; else hi = mid;
        }
        const lam = (lo + hi) / 2;
        const alloc = crops.map((cr) => Math.max(0, (cr.a - lam) / cr.b));
        const profit = crops.reduce((s, cr, i) => s + cr.a * alloc[i] - 0.5 * cr.b * alloc[i] * alloc[i], 0);
        const maxA = Math.max(10, ...alloc) * 1.15;
        const bw = 96;
        crops.forEach((cr, i) => {
          const x = pad.l + 32 + i * 146;
          const h = (alloc[i] / maxA) * (H - pad.t - pad.b - 12);
          ctx.fillStyle = cr.col;
          ctx.fillRect(x, H - pad.b - h, bw, h);
          ctx.fillStyle = c.text; ctx.font = "700 12px sans-serif"; ctx.textAlign = "center";
          ctx.fillText(cr.name, x + bw / 2, H - 10);
          ctx.fillText(U.fmt(alloc[i], 1) + " ha", x + bw / 2, H - pad.b - h - 6);
        });
        ctx.textAlign = "left";
        mEl.innerHTML = `
          <div class="metric"><span class="m-lbl">Total Profit</span><span class="m-val emerald">$${U.fmt(profit, 0)}</span></div>
          <div class="metric"><span class="m-lbl">Shadow Price λ</span><span class="m-val gold">${U.fmt(lam, 2)} /ha</span></div>
          <div class="metric"><span class="m-lbl">Oil Palm Share</span><span class="m-val sky">${U.fmt((alloc[0] / p1) * 100, 1)}%</span></div>
        `;
      } else if (mode === "mpt") {
        const rho = Math.max(-0.8, Math.min(0.95, (p1 - 100) / 60));
        el.querySelector("#sp_p1lbl").textContent = "Correlation ρ";
        el.querySelector("#sp_p2lbl").textContent = "Asset B Vol";
        el.querySelector("#sp_p1v").textContent = rho.toFixed(2); el.querySelector("#sp_p2v").textContent = (p2 * 18).toFixed(0) + "%";
        const rA = 0.08, sA = 0.14, rB = 0.14, sB = 0.18 * p2;
        const pts = [];
        let bestSR = -9, bestW = 0, minSig = 9, minW = 0;
        for (let i = 0; i <= 100; i++) {
          const w = i / 100;
          const ret = w * rA + (1 - w) * rB;
          const sig = Math.sqrt(w * w * sA * sA + (1 - w) * (1 - w) * sB * sB + 2 * w * (1 - w) * rho * sA * sB);
          const sr = (ret - 0.02) / sig;
          if (sr > bestSR) { bestSR = sr; bestW = w; }
          if (sig < minSig) { minSig = sig; minW = w; }
          pts.push({ w, ret, sig });
        }
        const X = (s) => pad.l + (s / 0.32) * (W - pad.l - pad.r);
        const Y = (r) => H - pad.b - ((r - 0.05) / 0.12) * (H - pad.t - pad.b);
        ctx.strokeStyle = c.accent; ctx.lineWidth = 2.6;
        ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(X(p.sig), Y(p.ret)) : ctx.moveTo(X(p.sig), Y(p.ret)))); ctx.stroke();
        const tp = pts[Math.round(bestW * 100)], mp = pts[Math.round(minW * 100)];
        ctx.fillStyle = c.gold; ctx.beginPath(); ctx.arc(X(tp.sig), Y(tp.ret), 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = c.sky; ctx.beginPath(); ctx.arc(X(mp.sig), Y(mp.ret), 6, 0, Math.PI * 2); ctx.fill();
        const mstDist = Math.sqrt(2 * (1 - rho));
        mEl.innerHTML = `
          <div class="metric"><span class="m-lbl">Max Sharpe</span><span class="m-val gold">${U.fmt(bestSR, 2)}</span></div>
          <div class="metric"><span class="m-lbl">Min-Var Vol</span><span class="m-val sky">${U.fmt(minSig * 100, 1)}%</span></div>
          <div class="metric"><span class="m-lbl">Graph Dist √2(1−ρ)</span><span class="m-val emerald">${U.fmt(mstDist, 2)}</span></div>
        `;
      } else {
        const noise = p1 / 100, skill = p2;
        el.querySelector("#sp_p1lbl").textContent = "Analyst Noise";
        el.querySelector("#sp_p2lbl").textContent = "Top-Bank Skill";
        el.querySelector("#sp_p1v").textContent = noise.toFixed(2); el.querySelector("#sp_p2v").textContent = skill.toFixed(1) + "×";
        const trueVal = 100;
        const banks = [
          { n: "Bank A (Pro)", w: 0.45 * skill, est: trueVal + 1.8 * noise },
          { n: "Bank B (Pro)", w: 0.35 * skill, est: trueVal - 2.1 * noise },
          { n: "Bank C (Bull Bias)", w: 0.12, est: trueVal + 16 * noise },
          { n: "Bank D (Hype)", w: 0.08, est: trueVal + 24 * noise }
        ];
        const naive = banks.reduce((s, b) => s + b.est, 0) / banks.length;
        const wSum = banks.reduce((s, b) => s + b.w, 0);
        const debiased = banks.reduce((s, b) => s + b.est * b.w, 0) / wSum;
        const X = (v) => pad.l + ((v - 85) / 55) * (W - pad.l - pad.r);
        ctx.strokeStyle = c.emerald; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(X(trueVal), pad.t); ctx.lineTo(X(trueVal), H - pad.b); ctx.stroke();
        ctx.setLineDash([]);
        banks.forEach((b, i) => {
          const y = pad.t + 26 + i * 44;
          ctx.fillStyle = c.muted; ctx.font = "12px sans-serif"; ctx.fillText(b.n, pad.l + 4, y - 6);
          ctx.fillStyle = i < 2 ? c.sky : c.rose;
          ctx.beginPath(); ctx.arc(X(Math.min(138, b.est)), y + 8, 6, 0, Math.PI * 2); ctx.fill();
        });
        ctx.strokeStyle = c.rose; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(naive), pad.t); ctx.lineTo(X(naive), H - pad.b); ctx.stroke();
        ctx.strokeStyle = c.gold; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(X(debiased), pad.t); ctx.lineTo(X(debiased), H - pad.b); ctx.stroke();
        mEl.innerHTML = `
          <div class="metric"><span class="m-lbl">True Intrinsic</span><span class="m-val emerald">100.0</span></div>
          <div class="metric"><span class="m-lbl">Naive Mean Error</span><span class="m-val rose">+${U.fmt(naive - trueVal, 1)}</span></div>
          <div class="metric"><span class="m-lbl">Dawid–Skene Error</span><span class="m-val gold">${debiased >= trueVal ? "+" : ""}${U.fmt(debiased - trueVal, 1)}</span></div>
        `;
      }
    }
    ["sp_mode", "sp_p1", "sp_p2"].forEach((id) => el.querySelector("#" + id).addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 09: Monte Carlo GBM Overfitting vs. True Uncertainty Cone Lab
// =========================================================================
window.QT.simulators.monteCarloLab = {
  category: "stochastic_options", chapter: "ch9",
  title: { hu: "Monte Carlo GBM & „Best-Fit” Túlillesztés Labor", en: "Monte Carlo GBM & Best-Fit Path Overfitting Lab", zh: "蒙特卡洛 GBM 与“最拟合路径”过拟合实验室", de: "Monte-Carlo-GBM & Best-Fit-Overfitting-Labor" },
  desc: {
    hu: "Növeld a szimulált pályák számát (N) és nézd meg élőben: a múltban tökéletesen illeszkedő pálya (piros) miért marad véletlenszerű a jövőben!",
    en: "Increase simulated GBM paths (N) and watch how tightening in-sample fit (red dashed) leaves out-of-sample directional accuracy near 50%.",
    zh: "增加蒙特卡洛路径数量 N，直观验证：样本内误差越小，样本外方向预测依然接近随机抛硬币！",
    de: "Erhöhe die Pfadanzahl N und beobachte, wie perfekter Trainings-Fit out-of-sample zufällig divergiert."
  },
  mount(el, lang) {
    const U = window.QT._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>Paths N: <span id="mc_nv">60</span></label><input id="mc_n" type="range" min="15" max="200" step="15" value="60"></div>
        <div class="ctrl"><label>Vol σ: <span id="mc_sv">25%</span></label><input id="mc_s" type="range" min="10" max="55" step="5" value="25"></div>
        <div class="ctrl"><label>Drift μ: <span id="mc_mv">8%</span></label><input id="mc_m" type="range" min="-10" max="25" step="5" value="8"></div>
        <div class="ctrl"><label>${L({ hu: "Kísérlet", en: "Trial", zh: "实验批次", de: "Versuch" })}</label><select id="mc_sd"><option value="91">GE Trial</option><option value="92">NVDA Trial</option><option value="93">SPY Trial</option></select></div>
      </div>
      <canvas class="sim-canvas" id="mc_cv" height="295"></canvas>
      <div class="metric-grid" id="mc_mt"></div>
    `;
    const cv = el.querySelector("#mc_cv"), mEl = el.querySelector("#mc_mt");
    function draw() {
      const N = +el.querySelector("#mc_n").value, vol = +el.querySelector("#mc_s").value / 100;
      const mu = +el.querySelector("#mc_m").value / 100, seed = +el.querySelector("#mc_sd").value;
      el.querySelector("#mc_nv").textContent = N; el.querySelector("#mc_sv").textContent = Math.round(vol * 100) + "%"; el.querySelector("#mc_mv").textContent = Math.round(mu * 100) + "%";

      const T = 80, split = 40, dt = 1 / 252;
      const rngA = U.prng(seed * 31);
      const actual = [100];
      for (let i = 1; i < T; i++) actual.push(actual[i - 1] * Math.exp((mu - 0.5 * vol * vol) * dt + vol * Math.sqrt(dt) * U.randn(rngA)));

      const rng = U.prng(seed * 97 + N);
      const paths = [];
      let bestIdx = 0, bestErr = Infinity, dirMatches = 0;
      const actDir = actual[T - 1] >= actual[split] ? 1 : -1;
      for (let k = 0; k < N; k++) {
        const p = [100];
        let err = 0;
        for (let i = 1; i < T; i++) {
          const nxt = p[i - 1] * Math.exp((mu - 0.5 * vol * vol) * dt + vol * Math.sqrt(dt) * U.randn(rng));
          p.push(nxt);
          if (i <= split) err += (nxt - actual[i]) ** 2;
        }
        paths.push(p);
        if (err < bestErr) { bestErr = err; bestIdx = k; }
        if ((p[T - 1] >= p[split] ? 1 : -1) === actDir) dirMatches++;
      }
      const best = paths[bestIdx];
      const bestRight = (best[T - 1] >= best[split] ? 1 : -1) === actDir;
      const ends = paths.map((p) => p[T - 1]).sort((a, b) => a - b);
      const p05 = ends[Math.floor(N * 0.05)], p95 = ends[Math.floor(N * 0.95)];

      const W = 680, H = 295, pad = { l: 48, r: 16, t: 18, b: 24 };
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawBgGrid(ctx, W, H, pad, c);
      let minV = Math.min(...actual), maxV = Math.max(...actual);
      paths.slice(0, 40).forEach((p) => p.forEach((v) => { minV = Math.min(minV, v); maxV = Math.max(maxV, v); }));
      const X = (i) => pad.l + (i / (T - 1)) * (W - pad.l - pad.r);
      const Y = (v) => pad.t + ((maxV - v) / (maxV - minV || 1)) * (H - pad.t - pad.b);

      ctx.strokeStyle = "rgba(148,163,184,0.22)"; ctx.lineWidth = 1;
      paths.slice(0, 40).forEach((p) => {
        ctx.beginPath(); p.forEach((v, i) => (i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v)))); ctx.stroke();
      });
      ctx.strokeStyle = c.gold; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(X(split), pad.t); ctx.lineTo(X(split), H - pad.b); ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = c.rose; ctx.lineWidth = 2.2; ctx.setLineDash([6, 3]);
      ctx.beginPath(); best.forEach((v, i) => (i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v)))); ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = c.text; ctx.lineWidth = 2.6;
      ctx.beginPath(); actual.forEach((v, i) => (i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v)))); ctx.stroke();

      mEl.innerHTML = `
        <div class="metric"><span class="m-lbl">Best-Fit Train RMSE</span><span class="m-val sky">${U.fmt(Math.sqrt(bestErr / split), 2)}</span></div>
        <div class="metric"><span class="m-lbl">Best-Fit Test Call</span><span class="m-val ${bestRight ? "emerald" : "rose"}">${bestRight ? "HIT" : "MISS ✕"}</span></div>
        <div class="metric"><span class="m-lbl">All-Paths Dir Match</span><span class="m-val gold">${U.fmt((dirMatches / N) * 100, 0)}%</span></div>
        <div class="metric"><span class="m-lbl">90% VaR Cone</span><span class="m-val violet">${U.fmt(p05, 1)} – ${U.fmt(p95, 1)}</span></div>
      `;
    }
    ["mc_n", "mc_s", "mc_m", "mc_sd"].forEach((id) => el.querySelector("#" + id).addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 10: Black-Scholes Options Straddle Payoff & Greeks Lab
// =========================================================================
window.QT.simulators.optionsStraddleLab = {
  category: "stochastic_options", chapter: "ch10",
  title: { hu: "Options Straddle Kifizetés & Görögök (Δ, Γ, ν, Θ) Labor", en: "Options Straddle Payoff & Black–Scholes Greeks Lab", zh: "跨式期权损益与 Black–Scholes 希腊字母实验室", de: "Options-Straddle-Payoff & Griechen-Labor" },
  desc: {
    hu: "Állítsd a kötési árat (K), az implikált volatilitást (IV) és a lejáratig hátralévő napokat — nézd meg élőben a V-kifizetést, a T>0 görbét és a Görögöket!",
    en: "Adjust strike K, implied volatility σ, and days to expiry to inspect Long/Short Straddle expiration payoff, live T>0 curve, breakevens, and Greeks.",
    zh: "调节执行价 K、隐含波动率 σ 与到期天数，实时观察买入/卖出跨式期权损益、盈亏平衡点以及 Δ、Γ、ν、Θ。",
    de: "Verändere Strike K, implizite Volatilität σ und Restlaufzeit für Payoff, Break-evens und Griechen."
  },
  mount(el, lang) {
    const U = window.QT._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>${L({ hu: "Irány", en: "Position", zh: "方向", de: "Richtung" })}</label>
          <select id="os_dir"><option value="1">Long Straddle (+Vol)</option><option value="-1">Short Straddle (-Vol)</option></select>
        </div>
        <div class="ctrl"><label>IV σ: <span id="os_ivv">30%</span></label><input id="os_iv" type="range" min="10" max="80" step="2" value="30"></div>
        <div class="ctrl"><label>DTE (Days): <span id="os_dv">30</span></label><input id="os_d" type="range" min="2" max="90" step="2" value="30"></div>
        <div class="ctrl"><label>Spot S: <span id="os_sv">100</span></label><input id="os_s" type="range" min="75" max="125" step="1" value="100"></div>
      </div>
      <canvas class="sim-canvas" id="os_cv" height="295"></canvas>
      <div class="metric-grid" id="os_m"></div>
    `;
    const cv = el.querySelector("#os_cv"), mEl = el.querySelector("#os_m");
    function normCdf(x) {
      const t = 1 / (1 + 0.2316419 * Math.abs(x));
      const d = 0.39894228 * Math.exp(-0.5 * x * x);
      const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
      return x >= 0 ? 1 - p : p;
    }
    function normPdf(x) { return 0.39894228 * Math.exp(-0.5 * x * x); }
    function bsStraddle(S, K, T, r, sig) {
      const st = Math.sqrt(T), d1 = (Math.log(S / K) + (r + 0.5 * sig * sig) * T) / (sig * st), d2 = d1 - sig * st;
      const call = S * normCdf(d1) - K * Math.exp(-r * T) * normCdf(d2);
      const put = K * Math.exp(-r * T) * normCdf(-d2) - S * normCdf(-d1);
      const delta = 2 * normCdf(d1) - 1;
      const gamma = (2 * normPdf(d1)) / (S * sig * st);
      const vega = (2 * S * normPdf(d1) * st) / 100;
      const theta = (-S * normPdf(d1) * sig / st - r * K * Math.exp(-r * T) * (normCdf(d2) - normCdf(-d2))) / 365;
      return { price: call + put, delta, gamma, vega, theta };
    }
    function draw() {
      const dir = +el.querySelector("#os_dir").value, iv = +el.querySelector("#os_iv").value / 100;
      const dte = +el.querySelector("#os_d").value, spot = +el.querySelector("#os_s").value;
      el.querySelector("#os_ivv").textContent = Math.round(iv * 100) + "%";
      el.querySelector("#os_dv").textContent = dte + " d";
      el.querySelector("#os_sv").textContent = spot;

      const K = 100, r = 0.03, T = dte / 365;
      const cost0 = bsStraddle(100, K, T, r, iv).price;
      const live = bsStraddle(spot, K, T, r, iv);
      const xs = []; for (let s = 70; s <= 130; s += 1) xs.push(s);
      const expP = xs.map((s) => dir * (Math.abs(s - K) - cost0));
      const mtmP = xs.map((s) => dir * (bsStraddle(s, K, T * 0.5, r, iv).price - cost0));

      const W = 680, H = 295, pad = { l: 48, r: 16, t: 18, b: 26 };
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawBgGrid(ctx, W, H, pad, c);
      const minY = Math.min(...expP, -18), maxY = Math.max(...expP, 18);
      const X = (s) => pad.l + ((s - 70) / 60) * (W - pad.l - pad.r);
      const Y = (v) => pad.t + ((maxY - v) / (maxY - minY || 1)) * (H - pad.t - pad.b);

      ctx.strokeStyle = c.axis; ctx.beginPath(); ctx.moveTo(pad.l, Y(0)); ctx.lineTo(W - pad.r, Y(0)); ctx.stroke();
      ctx.strokeStyle = c.gold; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(X(spot), pad.t); ctx.lineTo(X(spot), H - pad.b); ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = c.sky; ctx.lineWidth = 1.9; ctx.setLineDash([5, 3]);
      ctx.beginPath(); xs.forEach((s, i) => (i ? ctx.lineTo(X(s), Y(mtmP[i])) : ctx.moveTo(X(s), Y(mtmP[i])))); ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = dir > 0 ? c.emerald : c.rose; ctx.lineWidth = 2.6;
      ctx.beginPath(); xs.forEach((s, i) => (i ? ctx.lineTo(X(s), Y(expP[i])) : ctx.moveTo(X(s), Y(expP[i])))); ctx.stroke();

      mEl.innerHTML = `
        <div class="metric"><span class="m-lbl">Premium (C₀+P₀)</span><span class="m-val gold">${U.fmt(cost0, 2)}</span></div>
        <div class="metric"><span class="m-lbl">Breakevens</span><span class="m-val sky">${U.fmt(K - cost0, 1)} / ${U.fmt(K + cost0, 1)}</span></div>
        <div class="metric"><span class="m-lbl">Δ / Γ</span><span class="m-val emerald">${U.fmt(dir * live.delta, 2)} / ${U.fmt(dir * live.gamma, 3)}</span></div>
        <div class="metric"><span class="m-lbl">Vega / Theta(day)</span><span class="m-val rose">${U.fmt(dir * live.vega, 2)} / ${U.fmt(dir * live.theta, 2)}</span></div>
      `;
    }
    ["os_dir", "os_iv", "os_d", "os_s"].forEach((id) => el.querySelector("#" + id).addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 11: Model-Free CBOE VIX Calculator (1/K² OTM Strip)
// =========================================================================
window.QT.simulators.vixCalculatorLab = {
  category: "stochastic_options", chapter: "ch11",
  title: { hu: "Modellmentes CBOE VIX Kalkulátor (1/K² Opciós Sáv)", en: "Model-Free CBOE VIX Calculator (1/K² Option Strip)", zh: "无模型 CBOE VIX 计算器（1/K² 虚值期权带）", de: "Modellfreier CBOE-VIX-Rechner (1/K²-Optionsband)" },
  desc: {
    hu: "Állítsd az alapszintű implikált volatilitást, a bal oldali Put-ferdeséget (Skew) és a lejárati szerkezetet — figyeld meg élőben, hogyan ugranak meg a 1/K² súlyozott Put hozzájárulások és a 30 napos VIX!",
    en: "Adjust base ATM volatility, downside Put skew, and term structure to watch the 1/K²-weighted OTM strip contributions and interpolated 30-day VIX respond live.",
    zh: "调节平值波动率、看跌期权左偏（Skew）与期限结构，实时观测各档 1/K² 虚值期权贡献及 30 天插值 VIX。",
    de: "Verändere ATM-Volatilität, Put-Skew und Terminstruktur für Live-1/K²-Beiträge und den 30-Tage-VIX."
  },
  mount(el, lang) {
    const U = window.QT._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>ATM Vol: <span id="vx_vv">20%</span></label><input id="vx_v" type="range" min="10" max="55" step="1" value="20"></div>
        <div class="ctrl"><label>Put Skew: <span id="vx_sv">0.35</span></label><input id="vx_s" type="range" min="0.0" max="0.90" step="0.05" value="0.35"></div>
        <div class="ctrl"><label>Near/Next Days: <span id="vx_tv">22 / 50</span></label><input id="vx_t" type="range" min="12" max="28" step="2" value="22"></div>
      </div>
      <canvas class="sim-canvas" id="vx_cv" height="295"></canvas>
      <div class="metric-grid" id="vx_m"></div>
    `;
    const cv = el.querySelector("#vx_cv"), mEl = el.querySelector("#vx_m");
    function normCdf(x) {
      const t = 1 / (1 + 0.2316419 * Math.abs(x));
      const d = 0.39894228 * Math.exp(-0.5 * x * x);
      const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
      return x >= 0 ? 1 - p : p;
    }
    function bsOpt(F, K, T, r, sig, isCall) {
      const st = Math.sqrt(T), d1 = (Math.log(F / K) + 0.5 * sig * sig * T) / (sig * st), d2 = d1 - sig * st;
      const df = Math.exp(-r * T);
      return isCall ? df * (F * normCdf(d1) - K * normCdf(d2)) : df * (K * normCdf(-d2) - F * normCdf(-d1));
    }
    function calcTerm(F, T, r, baseVol, skew) {
      const ks = []; for (let k = 70; k <= 130; k += 4) ks.push(k);
      const K0 = 100;
      const contribs = [];
      let sum = 0;
      ks.forEach((K, idx) => {
        const dk = idx === 0 ? ks[1] - ks[0] : idx === ks.length - 1 ? ks[idx] - ks[idx - 1] : 0.5 * (ks[idx + 1] - ks[idx - 1]);
        const m = Math.log(K / F);
        const iv = Math.max(0.06, baseVol - skew * m + 0.25 * m * m);
        const q = K < K0 ? bsOpt(F, K, T, r, iv, false) : K > K0 ? bsOpt(F, K, T, r, iv, true) : 0.5 * (bsOpt(F, K, T, r, iv, true) + bsOpt(F, K, T, r, iv, false));
        const ct = (2 / T) * (dk / (K * K)) * Math.exp(r * T) * q;
        sum += ct;
        contribs.push({ K, ct, isPut: K < K0, isAtm: K === K0 });
      });
      const sig2 = Math.max(1e-6, sum - (1 / T) * ((F / K0 - 1) ** 2));
      return { sig2, contribs };
    }
    function draw() {
      const baseVol = +el.querySelector("#vx_v").value / 100, skew = +el.querySelector("#vx_s").value;
      const d1 = +el.querySelector("#vx_t").value, d2 = d1 + 28;
      el.querySelector("#vx_vv").textContent = Math.round(baseVol * 100) + "%";
      el.querySelector("#vx_sv").textContent = skew.toFixed(2);
      el.querySelector("#vx_tv").textContent = `${d1} / ${d2}`;

      const F = 100.4, r = 0.04, T1 = d1 / 365, T2 = d2 / 365;
      const res1 = calcTerm(F, T1, r, baseVol, skew);
      const res2 = calcTerm(F, T2, r, baseVol * 1.04, skew * 0.9);
      const w1 = (d2 - 30) / (d2 - d1), w2 = (30 - d1) / (d2 - d1);
      const var30 = (T1 * res1.sig2 * w1 + T2 * res2.sig2 * w2) * (365 / 30);
      const vix = 100 * Math.sqrt(Math.max(0, var30));

      const W = 680, H = 295, pad = { l: 48, r: 16, t: 22, b: 34 };
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawBgGrid(ctx, W, H, pad, c);
      const maxC = Math.max(1e-5, ...res1.contribs.map((x) => x.ct)) * 1.15;
      const step = (W - pad.l - pad.r) / res1.contribs.length;
      res1.contribs.forEach((x, i) => {
        const bx = pad.l + i * step + 4, bw = Math.max(8, step - 8);
        const bh = (x.ct / maxC) * (H - pad.t - pad.b);
        ctx.fillStyle = x.isAtm ? c.gold : x.isPut ? c.rose : c.emerald;
        ctx.fillRect(bx, H - pad.b - bh, bw, bh);
        if (i % 2 === 0) {
          ctx.fillStyle = c.muted; ctx.font = "10.5px ui-monospace, monospace"; ctx.textAlign = "center";
          ctx.fillText(x.K, bx + bw / 2, H - 12);
        }
      });
      ctx.textAlign = "left";
      ctx.fillStyle = c.rose; ctx.font = "700 11.5px sans-serif"; ctx.fillText("■ OTM Puts (K < K₀)", pad.l + 8, pad.t + 10);
      ctx.fillStyle = c.gold; ctx.fillText("■ K₀", pad.l + 155, pad.t + 10);
      ctx.fillStyle = c.emerald; ctx.fillText("■ OTM Calls (K > K₀)", pad.l + 205, pad.t + 10);

      const putShare = res1.contribs.filter((x) => x.isPut).reduce((s, x) => s + x.ct, 0) / res1.contribs.reduce((s, x) => s + x.ct, 0) * 100;
      mEl.innerHTML = `
        <div class="metric"><span class="m-lbl">30-Day VIX</span><span class="m-val gold">${U.fmt(vix, 2)}</span></div>
        <div class="metric"><span class="m-lbl">σ₁ (Near) / σ₂ (Next)</span><span class="m-val sky">${U.fmt(Math.sqrt(res1.sig2) * 100, 1)}% / ${U.fmt(Math.sqrt(res2.sig2) * 100, 1)}%</span></div>
        <div class="metric"><span class="m-lbl">OTM Put Weight</span><span class="m-val rose">${U.fmt(putShare, 1)}%</span></div>
        <div class="metric"><span class="m-lbl">VIX − ATM Vol</span><span class="m-val emerald">+${U.fmt(vix - baseVol * 100, 2)} pts</span></div>
      `;
    }
    ["vx_v", "vx_s", "vx_t"].forEach((id) => el.querySelector("#" + id).addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};
