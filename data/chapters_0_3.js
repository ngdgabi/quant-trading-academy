window.QT = window.QT || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

window.QT.chapters.push(
  // =========================================================================
  // CH 00: Quantitative Trading Foundations & Backtesting Architecture
  // =========================================================================
  {
    id: "ch0", num: "00", part: "p1", tagColor: "emerald",
    sourceBadge: { hu: "I. Rész • Alapok & Backtest", en: "Part I • Foundations & Backtest", zh: "第一部分 • 基础与回测架构", de: "Teil I • Grundlagen & Backtest" },
    shortTitle: { hu: "Kvant Alapok & Backtest Metrikák", en: "Quant Foundations & Metrics", zh: "量化基础与回测绩效", de: "Quant-Grundlagen & Metriken" },
    title: {
      hu: "00. A kvantitatív kereskedés alapjai, backtest architektúra és kockázati mutatók",
      en: "00. Foundations of Quantitative Trading, Backtesting Architecture & Risk Metrics",
      zh: "00. 量化交易基础、回测架构与风险调整绩效指标",
      de: "00. Grundlagen des Quantitativen Tradings, Backtesting-Architektur & Risikokennzahlen"
    },
    lead: {
      hu: "Hogyan válik 50,75%-os találati arányból több milliárdos él? A frictionless backtest architektúra, az adatforrások és a Sharpe-, Sortino-, Omega- és MDD-mutatók matematikája.",
      en: "How does a 50.75% win rate compound into institutional alpha? Frictionless backtest architecture, market data pipelines, and the mathematics of Sharpe, Sortino, Omega, and Maximum Drawdown.",
      zh: "50.75% 的胜率如何通过大数定律转化为稳定超额收益？详解无摩擦回测流水线、行情数据源以及夏普、索提诺、欧米茄比率与最大回撤的数学原理。",
      de: "Wie wird aus 50,75 % Trefferquote langfristiges Alpha? Reibungsfreie Backtest-Architektur, Datenquellen sowie die Mathematik von Sharpe, Sortino, Omega und Maximum Drawdown."
    },
    sections: [
      {
        id: "ch0-s1", num: "0.1",
        title: {
          hu: "A kis statisztikai él törvénye és a kvantitatív spektrum",
          en: "The Law of Small Statistical Edges & The Quant Spectrum",
          zh: "微小统计优势定律与量化策略谱系",
          de: "Das Gesetz kleiner statistischer Vorteile & das Quant-Spektrum"
        },
        blocks: [
          {
            type: "quote",
            text: {
              hu: "Az esetek 50,75%-ában van igazunk… de 100%-ig biztosan 50,75%-ban van igazunk. Így lehet milliárdokat keresni.",
              en: "We're right 50.75 percent of the time… but we're 100 percent right 50.75 percent of the time, you can make billions that way.",
              zh: "我们只有 50.75% 的时间是对的……但我们在 50.75% 的时间里 100% 确定自己是对的，这样就能赚到数十亿美元。",
              de: "Wir liegen zu 50,75 % richtig … aber wir liegen zu 100 % sicher in 50,75 % der Fälle richtig — so verdient man Milliarden."
            },
            author: {
              hu: "Robert Mercer (Renaissance Technologies) — Gregory Zuckerman: The Man Who Solved the Market",
              en: "Robert Mercer (Renaissance Technologies) — Gregory Zuckerman, The Man Who Solved the Market",
              zh: "Robert Mercer（文艺复兴科技）— Gregory Zuckerman《征服市场的人》",
              de: "Robert Mercer (Renaissance Technologies) — Gregory Zuckerman, The Man Who Solved the Market"
            }
          },
          {
            type: "html",
            content: {
              hu: "<p>A kvantitatív kereskedés jóval túlmutat a klasszikus technikai indikátorokon. A <code>ngdgabi/quant-trading</code> repó 17 stratégiája három nagy pillért ölel fel: (1) <strong>Technikai indikátor-alapú automatizált stratégiák</strong> (momentum, nyitósáv-kitörés, gyertyaszűrés, mintázatfelismerés), (2) <strong>Quantamental elemzés</strong> (statisztikai arbitrázs, ökonometria, makrogazdasági kauzalitás, konvex optimalizálás, gráfelmélet, kollektív intelligencia), valamint (3) <strong>Derivatív és volatilitás-modellezés</strong> (opciós straddle, modellmentes VIX).</p><p>Elwyn Berlekamp megfigyelése kulcsfontosságú: minél több független kereskedést (<code>N</code>) hajtunk végre pozitív várható értékkel, annál kisebb egyedi élre (<code>p > 0.5</code>) van szükség a magas információs arányhoz, mert a jel-zaj arány <code>√N</code> ütemben skálázódik.</p>",
              en: "<p>Quantitative trading extends far beyond chart indicators. The 17 strategies in <code>ngdgabi/quant-trading</code> span three pillars: (1) <strong>Technical Indicator Automation</strong> (momentum, opening range breakouts, candlestick noise filtering, algorithmic pattern recognition), (2) <strong>Quantamental Analysis</strong> (statistical arbitrage, econometrics, macro causality, convex optimization, graph theory, analyst ensembles), and (3) <strong>Derivatives & Volatility</strong> (options straddles and model-free VIX).</p><p>Elwyn Berlekamp's insight is central: as independent trade count <code>N</code> increases, a tiny edge (<code>p = 50.75%</code>) compounds into a high Information Ratio because signal-to-noise scales as <code>√N</code>.</p>",
              zh: "<p>量化交易远不止技术指标。<code>ngdgabi/quant-trading</code> 仓库的 17 个策略横跨三大支柱：(1) <strong>技术指标自动化策略</strong>（动量、开盘突破、K 线降噪与形态识别）；(2) <strong>量化基本面分析（Quantamental）</strong>（统计套利、计量经济学、宏观因果检验、凸优化、图论组合与群体智慧）；(3) <strong>衍生品与波动率建模</strong>（跨式期权与无模型 VIX 计算）。</p><p>正如组合博弈论先驱 Elwyn Berlekamp 指出：随着独立交易次数 <code>N</code> 增长，哪怕每笔交易仅具备微弱优势（<code>p = 50.75%</code>），信噪比按 <code>√N</code> 放大也能构建极高夏普比率的策略。</p>",
              de: "<p>Quantitatives Trading reicht weit über Chartindikatoren hinaus. Die 17 Strategien aus <code>ngdgabi/quant-trading</code> decken drei Säulen ab: (1) <strong>Technische Indikator-Automation</strong> (Momentum, Opening-Range-Breakouts, Kerzenfilter, Mustererkennung), (2) <strong>Quantamental-Analyse</strong> (Statistische Arbitrage, Ökonometrie, Makro-Kausalität, konvexe Optimierung, Graphentheorie, Analysten-Ensembles) und (3) <strong>Derivate & Volatilität</strong> (Options-Straddle, modellfreier VIX).</p><p>Elwyn Berlekamps Grundsatz gilt universell: Mit steigender Anzahl unabhängiger Trades <code>N</code> wächst das Signal-Rausch-Verhältnis mit <code>√N</code> — schon ein winziger Vorteil (<code>p = 50,75 %</code>) genügt.</p>"
            }
          },
          {
            type: "formula",
            formula: "SR_annual ≈ Edge_per_trade · √N   |   E[R] = p·W − (1 − p)·L   |   IR = IC · √BR",
            caption: {
              hu: "A Grinold–Kahn-féle aktív portfóliókezelés alaptörvénye: a magasabb kereskedési szélesség (BR / N) √N-szeresére emeli a kis előrejelzési képesség (IC) hatását.",
              en: "Grinold–Kahn Fundamental Law of Active Management: breadth (N independent bets) amplifies a modest information coefficient (IC) by √N.",
              zh: "格林诺德-卡恩主动管理基本定律：独立下注广度（BR / N）将微弱的预测能力（IC）按 √N 倍放大。",
              de: "Grinold-Kahn-Grundgesetz des aktiven Managements: Breite (N unabhängige Wetten) verstärkt einen kleinen Informationskoeffizienten (IC) um √N."
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 230" width="100%" style="max-width:760px;" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="qarr0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#2dd4bf"/></marker>
              </defs>
              <rect x="14" y="24" width="136" height="86" rx="12" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.8"/>
              <text x="82" y="50" text-anchor="middle" fill="#38bdf8" font-size="12.5" font-weight="700">1. Market Data</text>
              <text x="82" y="70" text-anchor="middle" fill="currentColor" opacity="0.82" font-size="10.8">OHLCV • FX • Options</text>
              <text x="82" y="88" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">Yahoo / Stooq / CME</text>

              <line x1="150" y1="67" x2="180" y2="67" stroke="#2dd4bf" stroke-width="2" marker-end="url(#qarr0)"/>

              <rect x="184" y="24" width="144" height="86" rx="12" fill="rgba(45,212,191,0.12)" stroke="#2dd4bf" stroke-width="1.8"/>
              <text x="256" y="50" text-anchor="middle" fill="#2dd4bf" font-size="12.5" font-weight="700">2. signal_generation()</text>
              <text x="256" y="70" text-anchor="middle" fill="currentColor" opacity="0.82" font-size="10.8">Indicators / StatArb</text>
              <text x="256" y="88" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">signals ∈ {+1, 0, -1}</text>

              <line x1="328" y1="67" x2="358" y2="67" stroke="#2dd4bf" stroke-width="2" marker-end="url(#qarr0)"/>

              <rect x="362" y="24" width="144" height="86" rx="12" fill="rgba(251,191,36,0.12)" stroke="#fbbf24" stroke-width="1.8"/>
              <text x="434" y="50" text-anchor="middle" fill="#fbbf24" font-size="12.5" font-weight="700">3. portfolio()</text>
              <text x="434" y="70" text-anchor="middle" fill="currentColor" opacity="0.82" font-size="10.8">Positions &amp; Cash</text>
              <text x="434" y="88" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">Vₜ = Cashₜ + Posₜ·Pₜ</text>

              <line x1="506" y1="67" x2="536" y2="67" stroke="#2dd4bf" stroke-width="2" marker-end="url(#qarr0)"/>

              <rect x="540" y="24" width="206" height="86" rx="12" fill="rgba(167,139,250,0.12)" stroke="#a78bfa" stroke-width="1.8"/>
              <text x="643" y="50" text-anchor="middle" fill="#a78bfa" font-size="12.5" font-weight="700">4. stats() &amp; Audit</text>
              <text x="643" y="70" text-anchor="middle" fill="currentColor" opacity="0.82" font-size="10.8">Sharpe • Sortino • Omega</text>
              <text x="643" y="88" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">MDD • CAGR • Friction Test</text>

              <rect x="14" y="132" width="732" height="78" rx="12" fill="rgba(251,113,133,0.09)" stroke="#fb7185" stroke-width="1.5" stroke-dasharray="5,4"/>
              <text x="380" y="156" text-anchor="middle" fill="#fb7185" font-size="12.5" font-weight="700">Real-World Friction &amp; Bias Layer (Omitted in Idealized Backtests)</text>
              <text x="130" y="182" text-anchor="middle" fill="currentColor" opacity="0.8" font-size="11">Slippage &amp; Bid-Ask Spread</text>
              <text x="315" y="182" text-anchor="middle" fill="currentColor" opacity="0.8" font-size="11">Commissions &amp; Borrow Fee</text>
              <text x="505" y="182" text-anchor="middle" fill="currentColor" opacity="0.8" font-size="11">Look-Ahead / Survivorship Bias</text>
              <text x="670" y="182" text-anchor="middle" fill="currentColor" opacity="0.8" font-size="11">Liquidity Impact</text>
            </svg>`,
            caption: {
              hu: "A quant-trading repó egységes 4-lépcsős Python backtest csővezetéke és a valós piaci súrlódási réteg (slippage, spread, jutalék, look-ahead bias).",
              en: "The unified 4-stage Python backtest pipeline across quant-trading alongside the real-world friction & bias layer omitted in frictionless simulations.",
              zh: "quant-trading 仓库统一的四阶段 Python 回测流水线，以及理想无摩擦假设下必须额外审视的现实摩擦与偏差层。",
              de: "Die einheitliche 4-stufige Python-Backtest-Pipeline aus quant-trading sowie die reale Reibungs- und Bias-Schicht."
            }
          }
        ]
      },
      {
        id: "ch0-s2", num: "0.2",
        title: {
          hu: "Kockázattal korrigált hozammutatók: Sharpe, Sortino, Omega & Maximum Drawdown",
          en: "Risk-Adjusted Performance Metrics: Sharpe, Sortino, Omega & Maximum Drawdown",
          zh: "风险调整绩效指标：夏普、索提诺、欧米茄比率与最大回撤",
          de: "Risikoadjustierte Kennzahlen: Sharpe, Sortino, Omega & Maximum Drawdown"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>Egy stratégia puszta kumulatív hozama félrevezető: egy +40%-os hozamú stratégia -65%-os visszaeséssel élő tőkénél pszichológiailag és margin-szinten is csődbe vihet. Ezért a <code>Heikin-Ashi backtest.py</code> és az <code>Awesome Oscillator backtest.py</code> négy klasszikus kockázati mutatót számol ki:</p>",
              en: "<p>Raw cumulative return is dangerously incomplete: a +40% strategy suffering a -65% drawdown can trigger margin liquidation before recovery. Accordingly, <code>Heikin-Ashi backtest.py</code> and <code>Awesome Oscillator backtest.py</code> compute four institutional risk-adjusted metrics:</p>",
              zh: "<p>仅看累计收益率极具误导性：一个总收益 +40% 但中途最大回撤 -65% 的策略在实盘杠杆下早已爆仓。因此 <code>Heikin-Ashi backtest.py</code> 与 <code>Awesome Oscillator backtest.py</code> 实现了四大核心风险指标：</p>",
              de: "<p>Die bloße Gesamtrendite täuscht: Eine Strategie mit +40 % Rendite und -65 % Drawdown führt im Live-Handel leicht zum Margin Call. Deshalb berechnen <code>Heikin-Ashi backtest.py</code> und <code>Awesome Oscillator backtest.py</code> vier zentrale Kennzahlen:</p>"
            }
          },
          {
            type: "formula",
            formula: "Sharpe  = (R_p − R_f) / σ_p\nSortino = (R_p − R_f) / σ_downside,   σ_down = √(mean(min(r_t − τ, 0)²))\nOmega(τ)= ∫_τ^∞ [1 − F(r)] dr  /  ∫_{-∞}^τ F(r) dr  ≈  ∑ max(r_t − τ, 0) / ∑ max(τ − r_t, 0)\nMDD     = min_{t} [ (V_t − max_{s≤t} V_s) / max_{s≤t} V_s ]",
            caption: {
              hu: "A Sharpe minden volatilitást büntet, a Sortino csak a lefelé irányuló szórást, az Omega pedig a teljes hozameloszlás felső és alsó részének arányát méri a τ küszöbhöz képest.",
              en: "Sharpe penalizes all variance equally; Sortino isolates downside deviation; Omega captures all higher moments (skewness, kurtosis) above vs. below threshold τ; MDD tracks worst peak-to-trough collapse.",
              zh: "夏普比率同等惩罚上下波动；索提诺比率仅惩罚下行波动；欧米茄比率基于完整收益分布（含偏度与峰度）衡量阈值 τ 以上收益与以下亏损之比；MDD 度量最大峰值回撤。",
              de: "Sharpe bestraft jede Volatilität symmetrisch; Sortino isoliert Abwärtsvolatilität; Omega erfasst Schiefe und Kurtosis relativ zu τ; MDD misst den tiefsten Peak-to-Trough-Verlust."
            }
          },
          {
            type: "code",
            title: { hu: "Heikin-Ashi backtest.py — Omega, Sortino & MDD", en: "Heikin-Ashi backtest.py — Omega, Sortino & MDD", zh: "Heikin-Ashi backtest.py — 欧米茄、索提诺与最大回撤", de: "Heikin-Ashi backtest.py — Omega, Sortino & MDD" },
            lang: "python",
            code: `import numpy as np

def mdd(equity_curve):
    peak = np.maximum.accumulate(equity_curve)
    drawdowns = (equity_curve - peak) / peak
    return float(np.min(drawdowns))

def sortino_ratio(returns, rf=0.0, target=0.0, periods=252):
    downside = np.minimum(returns - target, 0.0)
    down_std = np.sqrt(np.mean(downside ** 2))
    return ((np.mean(returns) - rf) / down_std) * np.sqrt(periods) if down_std > 0 else np.nan

def omega_ratio(returns, threshold=0.0):
    gains = np.sum(np.maximum(returns - threshold, 0.0))
    losses = np.sum(np.maximum(threshold - returns, 0.0))
    return gains / losses if losses > 0 else np.inf`
          },
          {
            type: "callout", variant: "warning",
            content: {
              hu: "<strong>Súrlódásmentes feltevés (Frictionless Assumption):</strong> A forrásrepó szkriptjei tranzakciós költség, csúszás (slippage) és likviditási korlát nélkül szimulálnak. Egy napi több tucatszor forduló stratégia papíron +30%-ot mutathat, miközben 5 bázispontos spread + jutalék mellett mélyen veszteséges! Mindig futtass érzékenységi tesztet <code>cost ∈ {2, 5, 10, 20 bps}</code> mellett.",
              en: "<strong>Frictionless Assumption Warning:</strong> The source scripts assume zero slippage, zero commissions, and infinite liquidity. High-turnover strategies can show +30% paper returns while bleeding money at just 5 bps round-trip cost. Always stress-test across <code>cost ∈ {2, 5, 10, 20 bps}</code>.",
              zh: "<strong>无摩擦假设警示：</strong> 源仓库脚本均未扣除滑点、手续费和流动性冲击。高换手率策略在纸面回测中可能年化 +30%，但只要叠加每笔 5 个基点的交易成本就会转为亏损！实盘前务必进行 <code>cost ∈ {2, 5, 10, 20 bps}</code> 压力测试。",
              de: "<strong>Warnung vor reibungsfreien Backtests:</strong> Die Quellskripte vernachlässigen Slippage, Gebühren und Illiquidität. Strategien mit hohem Umschlag können auf dem Papier +30 % liefern und bei nur 5 bps Handelskosten tief im Minus landen."
            }
          },
          { type: "simulator", simId: "backtestMetricsLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 01: Moving Average Oscillators — MACD & Awesome Oscillator
  // =========================================================================
  {
    id: "ch1", num: "01", part: "p1", tagColor: "sky",
    sourceBadge: { hu: "I. Rész • #1 MACD & #5 Awesome Oscillator", en: "Part I • #1 MACD & #5 Awesome Oscillator", zh: "第一部分 • #1 MACD 与 #5 动量震荡指标 AO", de: "Teil I • #1 MACD & #5 Awesome Oscillator" },
    shortTitle: { hu: "MACD & Awesome Oszcillátor", en: "MACD & Awesome Oscillator", zh: "MACD 与动量震荡指标 AO", de: "MACD & Awesome Oscillator" },
    title: {
      hu: "01. Mozgóátlag-oszcillátorok: MACD és Awesome Oscillator (Saucer)",
      en: "01. Moving Average Oscillators: MACD & Awesome Oscillator (Saucer)",
      zh: "01. 均线动量振荡器：MACD 与比尔·威廉姆斯 AO（茶托形态）",
      de: "01. Gleitende-Durchschnitt-Oszillatoren: MACD & Awesome Oscillator (Saucer)"
    },
    lead: {
      hu: "A kvantitatív kereskedés 101-es alapstratégiája: rövid és hosszú mozgóátlagok konvergenciája/divergenciája, önmegvalósító viselkedési hatás, és a gyorsabb Saucer-jelzés összevetése a klasszikus MACD-vel.",
      en: "Momentum trading 101: short vs. long moving average convergence/divergence, behavioral self-fulfilling dynamics, midpoint Awesome Oscillator, and head-to-head Sharpe/MDD benchmarking of the Saucer signal against EW-MACD.",
      zh: "动量交易入门第一课：快慢均线的聚散逻辑、行为金融中的自我实现效应，以及基于中位价 (H+L)/2 的 AO 茶托信号与指数 MACD 的实证对决。",
      de: "Momentum-Trading 101: Konvergenz/Divergenz von schnellem und langsamem Durchschnitt, selbstverstärkende Marktdynamik und der direkte Sharpe/MDD-Vergleich von Awesome-Saucer vs. EW-MACD."
    },
    sections: [
      {
        id: "ch1-s1", num: "1.1",
        title: {
          hu: "MACD Oszcillátor — konvergencia, divergencia és viselkedési közgazdaságtan",
          en: "MACD Oscillator — Convergence, Divergence & Behavioral Reflexivity",
          zh: "MACD 振荡器 — 聚散原理与行为金融反身性",
          de: "MACD-Oszillator — Konvergenz, Divergenz & Verhaltensökonomie"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A <strong>MACD (Moving Average Convergence/Divergence)</strong> azon a momentum-feltevésen alapul, hogy egy friss felfelé vagy lefelé irányuló árfolyam-impulzus gyorsabban mozdítja el a rövid távú mozgóátlagot (<code>MA₁</code>, pl. 12 nap), mint a hosszú távú mozgóátlagot (<code>MA₂</code>, pl. 26 nap). Amikor <code>MA₁ &gt; MA₂</code>, az oszcillátor pozitívba fordul és long pozíciót nyitunk; ellenkező esetben zárunk vagy shortolunk.</p><p>Bár a MACD rendkívül egyszerű, a viselkedési közgazdaságtan szerint a lakossági és szisztematikus szereplők széles köre figyeli, ami normál trendpiacokon <em>önmegvalósító likviditási hullámokat</em> generálhat — ugyanakkor 2008-hoz hasonló rendszerváltásokkor vagy oldalazó piacokon sorozatos téves keresztezéseket (<em>whipsaw</em>) okoz.</p>",
              en: "<p><strong>MACD (Moving Average Convergence/Divergence)</strong> rests on a simple momentum hypothesis: fresh directional impulse shifts a fast moving average (<code>MA₁</code>, e.g., 12 periods) more rapidly than a slow moving average (<code>MA₂</code>, e.g., 26 periods). When <code>MA₁ &gt; MA₂</code>, the oscillator turns positive and triggers a long entry; when it crosses below, the position exits or reverses.</p><p>Despite its simplicity, behavioral economics notes that widespread adoption by non-professionals and CTAs can amplify breakouts via self-fulfilling order flow — yet during regime crashes (e.g., 2008) or sideways chops, lag causes repeated <em>whipsaws</em>.</p>",
              zh: "<p><strong>MACD（平滑异同移动平均线）</strong>建立在直观的动量假设上：当价格产生新的趋势动能时，短期均线（<code>MA₁</code>，如 12 日）的响应速度快于长期均线（<code>MA₂</code>，如 26 日）。当 <code>MA₁ &gt; MA₂</code> 时振荡器由负转正，触发做多信号；反之平仓或反手。</p><p>尽管逻辑简洁，行为金融学指出由于大量散户与趋势跟踪基金共同关注均线金叉/死叉，在趋势行情中可能形成自我实现的正反馈；但在震荡市或 2008 年式的结构崩盘中，均线滞后会带来频繁的<em>来回打脸（whipsaw）</em>。</p>",
              de: "<p>Der <strong>MACD (Moving Average Convergence/Divergence)</strong> basiert auf einer klaren Momentum-Hypothese: Neuer Preisimpuls bewegt den schnellen Durchschnitt (<code>MA₁</code>, z. B. 12 Tage) rascher als den langsamen (<code>MA₂</code>, z. B. 26 Tage). Steigt <code>MA₁ &gt; MA₂</code>, entsteht ein Long-Signal; darunter wird geschlossen oder gedreht.</p><p>Durch seine weite Verbreitung kann der MACD verhaltensökonomisch selbstverstärkende Trendbewegungen stützen — in Seitwärtsmärkten oder Crashs (z. B. 2008) erzeugt die Verzögerung jedoch schmerzhafte Fehlsignale (<em>Whipsaws</em>).</p>"
            }
          },
          {
            type: "formula",
            formula: "EMA_t(N) = α·C_t + (1 − α)·EMA_{t−1}(N),   α = 2 / (N + 1)\nMACD_t = MA_short(C_t) − MA_long(C_t)\nAO_t   = SMA_5( (H_t + L_t) / 2 ) − SMA_34( (H_t + L_t) / 2 )",
            caption: {
              hu: "A MACD záróárakon (Close), míg az Awesome Oscillator (AO) a napi középárakon ((High + Low)/2) 5 és 34 periódusú egyszerű mozgóátlagot használ.",
              en: "MACD operates on Close prices (SMA or EMA), whereas Bill Williams' Awesome Oscillator computes 5-bar minus 34-bar SMA of the bar midpoint (High + Low)/2.",
              zh: "MACD 基于收盘价计算（SMA 或 EMA），而比尔·威廉姆斯 AO 指标基于 K 线中位价 (High + Low)/2 计算 5 日与 34 日简单移动平均之差。",
              de: "MACD nutzt Schlusskurse (SMA/EMA), während Bill Williams' Awesome Oscillator die Differenz aus 5- und 34-Perioden-SMA des Mittelpreises (High + Low)/2 bildet."
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 250" width="100%" style="max-width:760px;" xmlns="http://www.w3.org/2000/svg">
              <rect x="14" y="14" width="356" height="222" rx="12" fill="rgba(56,189,248,0.07)" stroke="#38bdf8" stroke-width="1.6"/>
              <text x="192" y="38" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="700">MACD Crossover (Close-Based)</text>
              <line x1="36" y1="168" x2="348" y2="168" stroke="currentColor" opacity="0.25" stroke-dasharray="4,4"/>
              <path d="M36,195 Q100,185 150,140 T260,82 T348,118" fill="none" stroke="#94a3b8" stroke-width="1.7"/>
              <path d="M36,186 Q105,178 162,146 T275,98 T348,112" fill="none" stroke="#2dd4bf" stroke-width="2.4"/>
              <path d="M36,174 Q115,172 182,155 T295,124 T348,124" fill="none" stroke="#fbbf24" stroke-width="2.2"/>
              <circle cx="152" cy="151" r="6" fill="#34d399"/>
              <text x="152" y="136" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">Golden Cross (Long)</text>
              <circle cx="326" cy="122" r="6" fill="#fb7185"/>
              <text x="304" y="106" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="700">Death Cross</text>
              <text x="192" y="218" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">Cyan: Fast MA • Gold: Slow MA • Lagging but smooth</text>

              <rect x="390" y="14" width="356" height="222" rx="12" fill="rgba(45,212,191,0.07)" stroke="#2dd4bf" stroke-width="1.6"/>
              <text x="568" y="38" text-anchor="middle" fill="#2dd4bf" font-size="13" font-weight="700">Awesome Oscillator — Bullish Saucer</text>
              <line x1="414" y1="178" x2="726" y2="178" stroke="currentColor" opacity="0.38" stroke-width="1.4"/>
              <text x="424" y="192" fill="currentColor" opacity="0.6" font-size="10">Zero Line (AO = 0)</text>
              <rect x="444" y="92" width="34" height="86" rx="4" fill="rgba(52,211,153,0.45)" stroke="#34d399"/>
              <rect x="492" y="114" width="34" height="64" rx="4" fill="rgba(251,113,133,0.55)" stroke="#fb7185"/>
              <rect x="540" y="136" width="34" height="42" rx="4" fill="rgba(251,113,133,0.75)" stroke="#fb7185"/>
              <rect x="588" y="106" width="34" height="72" rx="4" fill="rgba(52,211,153,0.88)" stroke="#34d399" stroke-width="2"/>
              <rect x="636" y="76" width="34" height="102" rx="4" fill="rgba(52,211,153,0.55)" stroke="#34d399"/>
              <text x="509" y="106" text-anchor="middle" fill="#fb7185" font-size="10.5" font-weight="700">t-2</text>
              <text x="557" y="128" text-anchor="middle" fill="#fb7185" font-size="10.5" font-weight="700">t-1 (Dip)</text>
              <text x="605" y="96" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">t (BUY!)</text>
              <text x="568" y="218" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">AO &gt; 0, AO[t-2] &gt; AO[t-1] (red dip), AO[t] &gt; AO[t-1] (green rebound)</text>
            </svg>`,
            caption: {
              hu: "Balra: a klasszikus MACD mozgóátlag-keresztezés késleltetése. Jobbra: az Awesome Oscillator bika-csészealj (Bullish Saucer) mintázata, amely már a nullvonal felett elkapja a lendület újjáéledését.",
              en: "Left: classic MACD crossover with inherent lag. Right: Awesome Oscillator Bullish Saucer — catching momentum re-acceleration above zero before a zero-line cross.",
              zh: "左图：经典 MACD 均线交叉及其天然滞后性；右图：AO 指标多头茶托形态（Saucer），在零轴上方两根缩量红柱后绿柱重启即提前触发买点。",
              de: "Links: klassischer MACD-Crossover mit Verzögerung. Rechts: Awesome Oscillator Bullish Saucer — erkennt neue Aufwärtsdynamik oberhalb der Nulllinie."
            }
          }
        ]
      },
      {
        id: "ch1-s2", num: "1.2",
        title: {
          hu: "Awesome Oscillator Saucer szabályai és kontrollcsoportos összevetés",
          en: "Awesome Oscillator Saucer Rules & Control-Group Benchmarking",
          zh: "AO 茶托交易规则与 MACD 对照组实证对比",
          de: "Awesome-Oscillator-Saucer-Regeln & Kontrollgruppen-Benchmark"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>Az <code>Awesome Oscillator backtest.py</code> egyik legnagyobb módszertani értéke, hogy <strong>kontrollcsoportot</strong> használ: nem csupán futtatja az Awesome Oscillator <em>Saucer</em> stratégiáját, hanem pontosan ugyanazon a részvényen és időtávon összeveti az exponenciális MACD (<code>ewmacd</code>) Sharpe-rátájával és maximális visszaesésével (MDD). A gyorsabb jelzés ugyanis nem jelent automatikusan jobb kockázattal korrigált hozamot!</p>",
              en: "<p>A standout methodological strength of <code>Awesome Oscillator backtest.py</code> is its <strong>control-group experiment</strong>: instead of judging the Awesome Oscillator <em>Saucer</em> in isolation, it benchmarks it directly against Exponential MACD (<code>ewmacd</code>) on identical data using Sharpe ratio and Maximum Drawdown. Faster response does not automatically imply higher risk-adjusted return!</p>",
              zh: "<p><code>Awesome Oscillator backtest.py</code> 在方法论上的一大亮点是引入了<strong>对照组实验</strong>：将 AO 茶托策略与指数平滑 MACD（<code>ewmacd</code>）放在同一标的、同一时段下对比夏普比率与最大回撤。更快的信号响应并不必然带来更优的风险收益比！</p>",
              de: "<p>Ein methodisches Highlight in <code>Awesome Oscillator backtest.py</code> ist das <strong>Kontrollgruppen-Design</strong>: Die Saucer-Strategie wird auf denselben Daten direkt gegen einen exponentiellen MACD (<code>ewmacd</code>) anhand von Sharpe Ratio und MDD gemessen — schnellere Signale bedeuten nicht automatisch bessere Performance.</p>"
            }
          },
          {
            type: "code",
            title: { hu: "Awesome Oscillator backtest.py — Saucer jelzésgenerálás", en: "Awesome Oscillator backtest.py — Saucer Signal Logic", zh: "Awesome Oscillator backtest.py — 茶托信号核心代码", de: "Awesome Oscillator backtest.py — Saucer-Signallogik" },
            lang: "python",
            code: `def awesome_saucer_signals(df):
    mid = (df["High"] + df["Low"]) / 2.0
    ao = mid.rolling(5).mean() - mid.rolling(34).mean()
    sig = np.zeros(len(df), dtype=int)
    for i in range(2, len(df)):
        # Bullish Saucer: above zero, dipped (t-2 > t-1), then rebounded (t > t-1)
        if ao.iloc[i] > 0 and ao.iloc[i-2] > ao.iloc[i-1] > 0 and ao.iloc[i] > ao.iloc[i-1]:
            sig[i] = 1
        # Bearish Saucer: below zero, bounced (t-2 < t-1), then rolled over (t < t-1)
        elif ao.iloc[i] < 0 and ao.iloc[i-2] < ao.iloc[i-1] < 0 and ao.iloc[i] < ao.iloc[i-1]:
            sig[i] = -1
    return ao, sig`
          },
          { type: "simulator", simId: "macdAwesomeLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 02: Candlestick Noise Filtering & Reversals — Heikin-Ashi & Shooting Star
  // =========================================================================
  {
    id: "ch2", num: "02", part: "p1", tagColor: "gold",
    sourceBadge: { hu: "I. Rész • #3 Heikin-Ashi & #17 Shooting Star", en: "Part I • #3 Heikin-Ashi & #17 Shooting Star", zh: "第一部分 • #3 平均 K 线与 #17 流星线", de: "Teil I • #3 Heikin-Ashi & #17 Shooting Star" },
    shortTitle: { hu: "Heikin-Ashi & Shooting Star", en: "Heikin-Ashi & Shooting Star", zh: "Heikin-Ashi 与流星线", de: "Heikin-Ashi & Shooting Star" },
    title: {
      hu: "02. Gyertyaszűrés és fordulópontok: Heikin-Ashi és Shooting Star",
      en: "02. Candlestick Noise Filtering & Reversals: Heikin-Ashi & Shooting Star",
      zh: "02. K 线降噪与单根反转形态：Heikin-Ashi 平均 K 线与流星线",
      de: "02. Kerzen-Rauschfilterung & Umkehrpunkte: Heikin-Ashi & Shooting Star"
    },
    lead: {
      hu: "Hogyan simítja ki a japán „átlagos sáv” (Heikin-Ashi) az oldalazó zajt rekurzív OHLC-transzformációval, és hogyan formalizálható matematikailag a Shooting Star és 3 testvéralakzata?",
      en: "How Japan's 'Average Bar' (Heikin-Ashi) recursively filters market noise for momentum continuity, plus the exact mathematical inequalities defining Shooting Star, Hammer, Inverted Hammer, and Hanging Man.",
      zh: "日本“平均 K 线”（Heikin-Ashi）如何通过递归 OHLC 变换过滤震荡噪音，以及流星线与其三大姊妹形态（锤子线、倒锤子线、上吊线）的严格数学判据。",
      de: "Wie Japans 'Durchschnittskerze' (Heikin-Ashi) Marktrauschen rekursiv glättet — plus die exakten Ungleichungen für Shooting Star, Hammer, Inverted Hammer und Hanging Man."
    },
    sections: [
      {
        id: "ch2-s1", num: "2.1",
        title: {
          hu: "Heikin-Ashi rekurzív transzformáció és stop-loss védelem",
          en: "Heikin-Ashi Recursive Transformation & Flash-Crash Stop Loss",
          zh: "Heikin-Ashi 递归变换与闪崩止损约束",
          de: "Rekursive Heikin-Ashi-Transformation & Flash-Crash-Stop-Loss"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A <strong>Heikin-Ashi</strong> (japánul „átlagos sáv”) nem a nyers árfolyamot rajzolja ki, hanem az <code>Open, High, Low, Close</code> négyesre rekurzív aluláteresztő szűrőt alkalmaz. Ennek köszönhetően az emelkedő trendekben hosszú sorozatban jelennek meg alsó kanóc nélküli zöld gyertyák (<code>HA_Open = HA_Low</code>), míg csökkenő trendekben felső kanóc nélküli piros gyertyák (<code>HA_Open = HA_High</code>).</p><p>A <code>Heikin-Ashi backtest.py</code> pontosan ezekre a „tiszta” gyertyákra épít: csökkenő gyertya felső kanóc nélkül + növekvő gyertyatest az előzőhöz képest ⇒ trend-megerősítés; a lassú reakció miatti <em>flash crash</em> kockázatot pedig maximális pozíció-halmozási / <code>stls</code> stop-loss korlát védi.</p>",
              en: "<p><strong>Heikin-Ashi</strong> (Japanese for 'Average Bar') applies a recursive low-pass filter to raw <code>Open, High, Low, Close</code> bars. In persistent uptrends, consecutive bullish bars appear with no lower wick (<code>HA_Open = HA_Low</code>); in downtrends, bearish bars appear with no upper wick (<code>HA_Open = HA_High</code>).</p><p>In <code>Heikin-Ashi backtest.py</code>, signal rules check for two consecutive directional HA bars with expanding body size and zero counter-wick — paired with an explicit stop-loss threshold (<code>stls</code>) to prevent slow-response momentum drawdowns during flash crashes.</p>",
              zh: "<p><strong>Heikin-Ashi</strong>（日语意为“平均柱”）对原始 <code>Open/High/Low/Close</code> 施加递归低通滤波。在持续上涨趋势中，连续阳线往往没有下影线（<code>HA_Open = HA_Low</code>）；下跌趋势中，连续阴线没有上影线（<code>HA_Open = HA_High</code>）。</p><p><code>Heikin-Ashi backtest.py</code> 利用无反向影线且实体扩大的连续平均 K 线生成信号，同时必须配备止损阈值（<code>stls</code>），以防动量指标反应偏慢在闪崩中承受巨额亏损。</p>",
              de: "<p><strong>Heikin-Ashi</strong> (japanisch „Durchschnittskerze“) wendet einen rekursiven Tiefpassfilter auf <code>Open, High, Low, Close</code> an. Starke Aufwärtstrends zeigen grüne Kerzen ohne unteren Docht (<code>HA_Open = HA_Low</code>), Abwärtstrends rote Kerzen ohne oberen Docht (<code>HA_Open = HA_High</code>).</p><p>Da diese Glättung verzögert reagiert, ergänzt <code>Heikin-Ashi backtest.py</code> die Einstiegsregeln zwingend um ein Stop-Loss-Limit (<code>stls</code>) gegen Flash-Crashs.</p>"
            }
          },
          {
            type: "formula",
            formula: "HA_Close_t = (O_t + H_t + L_t + C_t) / 4\nHA_Open_t  = (HA_Open_{t−1} + HA_Close_{t−1}) / 2      (HA_Open_0 = O_0)\nHA_High_t  = max(H_t, HA_Open_t, HA_Close_t)\nHA_Low_t   = min(L_t, HA_Open_t, HA_Close_t)",
            caption: {
              hu: "A Heikin-Ashi 4 alapegyenlete: a HA_Open az előző HA-test felezőpontja, ami kisimítja az éjszakai réseket (gap), de megváltoztatja a valódi végrehajtási árat!",
              en: "The four Heikin-Ashi equations: HA_Open bisects the prior HA body, smoothing overnight gaps — but note that actual trades STILL execute at real Close/Open prices!",
              zh: "Heikin-Ashi 四大方程：HA_Open 取前一根平均 K 线实体的中点以平滑跳空，但实盘成交价格永远是真实市场价格而非 HA 价格！",
              de: "Die vier Heikin-Ashi-Gleichungen: HA_Open halbiert den vorigen HA-Körper und glättet Gaps — reale Orders werden jedoch stets zum echten Marktpreis ausgeführt!"
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 240" width="100%" style="max-width:760px;" xmlns="http://www.w3.org/2000/svg">
              <rect x="14" y="14" width="332" height="212" rx="12" fill="rgba(45,212,191,0.07)" stroke="#2dd4bf" stroke-width="1.5"/>
              <text x="180" y="38" text-anchor="middle" fill="#2dd4bf" font-size="12.8" font-weight="700">Heikin-Ashi Trend Smoothing</text>
              <g transform="translate(44,64)">
                <line x1="20" y1="115" x2="20" y2="62" stroke="#34d399" stroke-width="2"/><rect x="10" y="78" width="20" height="32" rx="3" fill="#34d399"/>
                <line x1="62" y1="95" x2="62" y2="44" stroke="#34d399" stroke-width="2"/><rect x="52" y="58" width="20" height="37" rx="3" fill="#34d399"/>
                <line x1="104" y1="76" x2="104" y2="24" stroke="#34d399" stroke-width="2"/><rect x="94" y="36" width="20" height="40" rx="3" fill="#34d399"/>
                <line x1="146" y1="54" x2="146" y2="18" stroke="#fbbf24" stroke-width="2"/><rect x="136" y="34" width="20" height="10" rx="2" fill="#fbbf24"/>
                <line x1="188" y1="38" x2="188" y2="96" stroke="#fb7185" stroke-width="2"/><rect x="178" y="38" width="20" height="38" rx="3" fill="#fb7185"/>
                <line x1="230" y1="58" x2="230" y2="122" stroke="#fb7185" stroke-width="2"/><rect x="220" y="58" width="20" height="46" rx="3" fill="#fb7185"/>
                <text x="62" y="136" text-anchor="middle" fill="#34d399" font-size="10.5">No lower wick (Up)</text>
                <text x="146" y="12" text-anchor="middle" fill="#fbbf24" font-size="10">Doji</text>
                <text x="209" y="136" text-anchor="middle" fill="#fb7185" font-size="10.5">No upper wick (Down)</text>
              </g>

              <rect x="364" y="14" width="382" height="212" rx="12" fill="rgba(251,191,36,0.07)" stroke="#fbbf24" stroke-width="1.5"/>
              <text x="555" y="38" text-anchor="middle" fill="#fbbf24" font-size="12.8" font-weight="700">The 4 Single-Candle Reversal Archetypes</text>
              <g transform="translate(392,62)">
                <line x1="32" y1="10" x2="32" y2="108" stroke="#fb7185" stroke-width="2.4"/><rect x="18" y="80" width="28" height="22" rx="3" fill="#fb7185"/>
                <text x="32" y="128" text-anchor="middle" fill="#fb7185" font-size="10.5" font-weight="700">Shooting Star</text>
                <text x="32" y="143" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="9.5">Top • Bearish</text>

                <line x1="122" y1="10" x2="122" y2="108" stroke="#34d399" stroke-width="2.4"/><rect x="108" y="80" width="28" height="22" rx="3" fill="#34d399"/>
                <text x="122" y="128" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">Inv. Hammer</text>
                <text x="122" y="143" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="9.5">Bottom • Bullish</text>

                <line x1="212" y1="12" x2="212" y2="110" stroke="#34d399" stroke-width="2.4"/><rect x="198" y="16" width="28" height="22" rx="3" fill="#34d399"/>
                <text x="212" y="128" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">Hammer</text>
                <text x="212" y="143" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="9.5">Bottom • Bullish</text>

                <line x1="302" y1="12" x2="302" y2="110" stroke="#fb7185" stroke-width="2.4"/><rect x="288" y="16" width="28" height="22" rx="3" fill="#fb7185"/>
                <text x="302" y="128" text-anchor="middle" fill="#fb7185" font-size="10.5" font-weight="700">Hanging Man</text>
                <text x="302" y="143" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="9.5">Top • Bearish</text>
              </g>
            </svg>`,
            caption: {
              hu: "Balra: Heikin-Ashi kanócmentes trendszakaszok és Doji-fordulópont. Jobbra: a Shooting Star és 3 testvéralakzata (Inverted Hammer, Hammer, Hanging Man) a test és kanóc arányai alapján.",
              en: "Left: Heikin-Ashi wickless trend runs and Doji pause. Right: Shooting Star and its three structural siblings classified by wick geometry and prior trend context.",
              zh: "左图：Heikin-Ashi 无反向影线趋势段与十字星转折；右图：流星线及其三种同源单根形态（倒锤子线、锤子线、上吊线）。",
              de: "Links: Dochtfreie Heikin-Ashi-Trendphasen und Doji. Rechts: Shooting Star und seine drei Geschwister-Formationen nach Docht-Geometrie und Trendkontext."
            }
          }
        ]
      },
      {
        id: "ch2-s2", num: "2.2",
        title: {
          hu: "Shooting Star: szigorú matematikai feltételek vs. gyakorlati lazítás",
          en: "Shooting Star: Strict Mathematical Criteria vs. Practical Relaxation",
          zh: "流星线：严格数学判据与实战条件放宽",
          de: "Shooting Star: Strenge mathematische Kriterien vs. Praxisanpassung"
        },
        blocks: [
          {
            type: "table",
            headers: {
              hu: ["Alakzat", "Előző trend", "Záró vs. Nyitó", "Hosszú kanóc", "Jelzés"],
              en: ["Pattern", "Prior Trend", "Close vs. Open", "Long Wick", "Bias"],
              zh: ["K 线形态", "前置趋势", "收盘 vs 开盘", "长影线方向", "信号方向"],
              de: ["Muster", "Vortrend", "Close vs. Open", "Langer Docht", "Richtung"]
            },
            rows: {
              hu: [
                ["<strong>Shooting Star</strong>", "Emelkedő (Uptrend)", "C &lt; O (piros)", "Felső kanóc ≥ 2 × test", "Medve fordulat (Short)"],
                ["<strong>Inverted Hammer</strong>", "Csökkenő (Downtrend)", "C &gt; O (zöld)", "Felső kanóc ≥ 2 × test", "Bika fordulat (Long)"],
                ["<strong>Hammer</strong>", "Csökkenő (Downtrend)", "C &gt; O (zöld)", "Alsó kanóc ≥ 2 × test", "Bika fordulat (Long)"],
                ["<strong>Hanging Man</strong>", "Emelkedő (Uptrend)", "C &lt; O (piros)", "Alsó kanóc ≥ 2 × test", "Medve fordulat (Short)"]
              ],
              en: [
                ["<strong>Shooting Star</strong>", "Uptrend", "C &lt; O (bearish)", "Upper wick ≥ 2 × body", "Bearish reversal (Short)"],
                ["<strong>Inverted Hammer</strong>", "Downtrend", "C &gt; O (bullish)", "Upper wick ≥ 2 × body", "Bullish reversal (Long)"],
                ["<strong>Hammer</strong>", "Downtrend", "C &gt; O (bullish)", "Lower wick ≥ 2 × body", "Bullish reversal (Long)"],
                ["<strong>Hanging Man</strong>", "Uptrend", "C &lt; O (bearish)", "Lower wick ≥ 2 × body", "Bearish reversal (Short)"]
              ],
              zh: [
                ["<strong>流星线 (Shooting Star)</strong>", "上升趋势顶部", "C &lt; O（阴线）", "上影线 ≥ 2 × 实体", "看跌反转（做空）"],
                ["<strong>倒锤子线 (Inverted Hammer)</strong>", "下跌趋势底部", "C &gt; O（阳线）", "上影线 ≥ 2 × 实体", "看涨反转（做多）"],
                ["<strong>锤子线 (Hammer)</strong>", "下跌趋势底部", "C &gt; O（阳线）", "下影线 ≥ 2 × 实体", "看涨反转（做多）"],
                ["<strong>上吊线 (Hanging Man)</strong>", "上升趋势顶部", "C &lt; O（阴线）", "下影线 ≥ 2 × 实体", "看跌反转（做空）"]
              ],
              de: [
                ["<strong>Shooting Star</strong>", "Aufwärtstrend", "C &lt; O (bärisch)", "Oberer Docht ≥ 2 × Körper", "Bärische Umkehr (Short)"],
                ["<strong>Inverted Hammer</strong>", "Abwärtstrend", "C &gt; O (bullisch)", "Oberer Docht ≥ 2 × Körper", "Bullische Umkehr (Long)"],
                ["<strong>Hammer</strong>", "Abwärtstrend", "C &gt; O (bullisch)", "Unterer Docht ≥ 2 × Körper", "Bullische Umkehr (Long)"],
                ["<strong>Hanging Man</strong>", "Aufwärtstrend", "C &lt; O (bärisch)", "Unterer Docht ≥ 2 × Körper", "Bärische Umkehr (Short)"]
              ]
            }
          },
          {
            type: "callout", variant: "warning",
            content: {
              hu: "<strong>Gyakori backtest hiba Heikin-Ashinál:</strong> Soha ne számold a portfólió PnL-jét a <code>HA_Close</code> árakból! A <code>HA_Close</code> szintetikus átlagár, amelyet a tőzsdén nem lehet megvenni. A jelet a Heikin-Ashi sorozaton generáljuk, de a végrehajtásnak mindig a valódi <code>Open</code>/<code>Close</code> áron kell történnie!",
              en: "<strong>Critical Heikin-Ashi Backtest Bug:</strong> Never compute PnL using <code>HA_Close</code>! Heikin-Ashi bars are synthetic averages that do not exist in the order book. Generate signals from HA bars, but execute fills strictly on real market <code>Close</code>/<code>Open</code> prices.",
              zh: "<strong>Heikin-Ashi 常见致命回测错误：</strong> 绝对不能用 <code>HA_Close</code> 计算盈亏！HA 价格是平滑后的合成均价，交易所订单簿中并不存在。正确做法是：用 HA 生成信号，用真实市场 <code>Open/Close</code> 撮合成交。",
              de: "<strong>Kritischer Heikin-Ashi-Backtest-Fehler:</strong> Berechne PnL niemals auf Basis von <code>HA_Close</code>! HA-Kurse sind synthetische Mittelwerte. Signale stammen aus HA, Ausführungen immer zu realen <code>Open/Close</code>-Kursen."
            }
          },
          { type: "simulator", simId: "heikinAshiCandleLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 03: Opening Range Breakouts — London Breakout & Dual Thrust
  // =========================================================================
  {
    id: "ch3", num: "03", part: "p2", tagColor: "violet",
    sourceBadge: { hu: "II. Rész • #4 London Breakout & #7 Dual Thrust", en: "Part II • #4 London Breakout & #7 Dual Thrust", zh: "第二部分 • #4 伦敦突破与 #7 Dual Thrust", de: "Teil II • #4 London Breakout & #7 Dual Thrust" },
    shortTitle: { hu: "London Breakout & Dual Thrust", en: "London Breakout & Dual Thrust", zh: "伦敦突破与 Dual Thrust", de: "London Breakout & Dual Thrust" },
    title: {
      hu: "03. Nyitósáv-kitörési stratégiák: London Breakout és Dual Thrust",
      en: "03. Opening Range Breakout Strategies: London Breakout & Dual Thrust",
      zh: "03. 开盘区间突破策略：伦敦外汇突破与 Dual Thrust",
      de: "03. Opening-Range-Breakout-Strategien: London Breakout & Dual Thrust"
    },
    lead: {
      hu: "Időzónák közötti információs arbitrázs a 24 órás FX-piacon (Tokió → London nyitás GMT 08:00), valamint Michael Chalek klasszikus, aszimmetrikus Dual Thrust napon belüli kitörési rendszere.",
      en: "Cross-timezone information arbitrage in 24-hour decentralized FX markets (Tokyo → London GMT 08:00 open) paired with Michael Chalek's classic asymmetric Dual Thrust intraday breakout system.",
      zh: "利用 24 小时去中心化外汇市场的跨时区信息套利（东京收盘至伦敦 GMT 08:00 开盘），以及 Michael Chalek 经典的非对称日内区间突破模型 Dual Thrust。",
      de: "Zeitzonen-Informationsarbitrage im dezentralen 24h-FX-Markt (Tokio → London GMT 08:00) sowie Michael Chaleks klassisches asymmetrisches Dual-Thrust-Ausbruchssystem."
    },
    sections: [
      {
        id: "ch3-s1", num: "3.1",
        title: {
          hu: "London Breakout — időzóna-átfedés és nyitás előtti ársáv",
          en: "London Breakout — Timezone Overlap & Pre-Open Range",
          zh: "伦敦突破策略 — 跨时区重叠与开盘前关键区间",
          de: "London Breakout — Zeitzonen-Überlappung & Vorbörsen-Spanne"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A részvénypiacokkal ellentétben a devizapiac (FX) decentralizált és hétköznap 24 órában fut. Tokió kereskedési ideje <code>GMT 00:00–08:59</code>, Londoné <code>GMT 08:00</code>-kor indul (téli időszámítás szerint). A <strong>kritikus megfigyelési ablak</strong> a londoni nyitást közvetlenül megelőző óra: <code>GMT 07:00–07:59</code>. Ez az egy óra sűríti magába az ázsiai szesszió teljes éjszakai információhalmazát.</p><p>A <code>London Breakout backtest.py</code> meghatározza ezen óra csúcsát (<code>Upper</code>) és mélypontját (<code>Lower</code>). A londoni nyitás első perceiben, ha az árfolyam áttöri a felső küszöböt (de nem lépi túl az extrém volatilitási plafont), long pozíciót nyitunk; alsó áttörésnél shortolunk. Minden pozíciót stop-loss / take-profit vagy a nap végi zárás (EOD flat) zár le.</p>",
              en: "<p>Unlike exchange-listed equities, FX is decentralized and trades 24 hours on weekdays. Tokyo runs <code>GMT 00:00–08:59</code> while London opens at <code>GMT 08:00</code> (non-DST). The <strong>crucial observation window</strong> is the final pre-London hour, <code>GMT 07:00–07:59</code>, which compresses overnight Asian order flow and macro news.</p><p><code>London Breakout backtest.py</code> records that hour's High (<code>Upper</code>) and Low (<code>Lower</code>). After London opens, an upside breach triggers a long entry (subject to an abnormal-volatility cap), while a downside breach triggers a short. All positions exit at stop-loss, profit target, or end-of-session flat.</p>",
              zh: "<p>与股票交易所不同，外汇市场是去中心化、工作日 24 小时连续交易的。东京时段为 <code>GMT 00:00–08:59</code>，伦敦市场在 <code>GMT 08:00</code> 开盘。伦敦开盘前最后一小时 <code>GMT 07:00–07:59</code> 被称为<strong>关键观察窗口</strong>，浓缩了隔夜亚太时段的全部市场信息。</p><p><code>London Breakout backtest.py</code> 记录该小时的最高价与最低价作为上下轨；伦敦开盘后若价格有效突破上轨（且未触发异常波动上限）则做多，跌破下轨则做空，并依靠止盈止损或收盘强平离场。</p>",
              de: "<p>Im Gegensatz zu Aktienmärkten läuft der dezentrale Devisenmarkt werktags rund um die Uhr. Tokio handelt <code>GMT 00:00–08:59</code>, London eröffnet um <code>GMT 08:00</code>. Das <strong>entscheidende Zeitfenster</strong> ist die Stunde <code>GMT 07:00–07:59</code>, die sämtliche Übernacht-Informationen bündelt.</p><p><code>London Breakout backtest.py</code> nutzt Hoch und Tief dieser Stunde als obere/untere Schwelle. Ein Ausbruch nach London-Start (unterhalb eines Volatilitäts-Deckels) eröffnet Long/Short; Stop-Loss, Take-Profit oder EOD-Glattstellung schließen den Trade.</p>"
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 235" width="100%" style="max-width:760px;" xmlns="http://www.w3.org/2000/svg">
              <rect x="14" y="14" width="356" height="207" rx="12" fill="rgba(167,139,250,0.08)" stroke="#a78bfa" stroke-width="1.5"/>
              <text x="192" y="37" text-anchor="middle" fill="#a78bfa" font-size="12.8" font-weight="700">London Breakout Session Window (GMT)</text>
              <rect x="30" y="54" width="142" height="28" rx="6" fill="rgba(56,189,248,0.2)" stroke="#38bdf8"/>
              <text x="101" y="72" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Tokyo 00:00–08:59</text>
              <rect x="140" y="90" width="38" height="28" rx="5" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="1.8"/>
              <text x="159" y="108" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">07–08</text>
              <rect x="178" y="90" width="174" height="28" rx="6" fill="rgba(52,211,153,0.2)" stroke="#34d399"/>
              <text x="265" y="108" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">London 08:00–16:59</text>
              <line x1="36" y1="146" x2="348" y2="146" stroke="#34d399" stroke-dasharray="4,3"/>
              <line x1="36" y1="184" x2="348" y2="184" stroke="#fb7185" stroke-dasharray="4,3"/>
              <path d="M138,166 L152,152 L166,178 L178,160 L198,136 L240,128 L310,132" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
              <circle cx="192" cy="146" r="5.5" fill="#34d399"/>
              <text x="260" y="142" fill="#34d399" font-size="10.5" font-weight="700">Breakout Long + TP/SL</text>
              <text x="192" y="206" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10.5">Range set during GMT 07:00–07:59 • EOD Flat</text>

              <rect x="390" y="14" width="356" height="207" rx="12" fill="rgba(45,212,191,0.08)" stroke="#2dd4bf" stroke-width="1.5"/>
              <text x="568" y="37" text-anchor="middle" fill="#2dd4bf" font-size="12.8" font-weight="700">Dual Thrust Asymmetric Channel</text>
              <line x1="414" y1="122" x2="726" y2="122" stroke="#94a3b8" stroke-dasharray="3,3"/>
              <text x="420" y="116" fill="#94a3b8" font-size="10">Today Open</text>
              <line x1="414" y1="78" x2="726" y2="78" stroke="#34d399" stroke-width="2"/>
              <text x="642" y="71" fill="#34d399" font-size="10.5" font-weight="700">Open + k₁·Range</text>
              <line x1="414" y1="176" x2="726" y2="176" stroke="#fb7185" stroke-width="2"/>
              <text x="642" y="191" fill="#fb7185" font-size="10.5" font-weight="700">Open − k₂·Range</text>
              <path d="M420,122 L462,102 L500,72 L548,66 L596,120 L640,182 L716,192" fill="none" stroke="#fbbf24" stroke-width="2.3"/>
              <circle cx="493" cy="78" r="5.5" fill="#34d399"/>
              <circle cx="634" cy="176" r="5.5" fill="#fb7185"/>
              <text x="505" y="64" fill="#34d399" font-size="10" font-weight="700">Buy</text>
              <text x="615" y="166" fill="#fb7185" font-size="10" font-weight="700">Reverse Short</text>
              <text x="568" y="206" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10.5">k₁ &lt; k₂ for Bullish Bias • Reverse on opposite breach</text>
            </svg>`,
            caption: {
              hu: "Balra: a London Breakout kritikus GMT 07:00–07:59 sávja. Jobbra: a Dual Thrust aszimmetrikus k₁/k₂ csatornája, ahol az ellentétes sáv áttörése pozíciófordítást vált ki.",
              en: "Left: London Breakout pre-open GMT 07:00–07:59 range. Right: Dual Thrust asymmetric k₁/k₂ breakout bands with intraday stop-and-reverse.",
              zh: "左图：伦敦突破策略 GMT 07:00–07:59 关键参考区间；右图：Dual Thrust 非对称 k₁/k₂ 上下轨与日内反手机制。",
              de: "Links: Vorbörsen-Spanne (GMT 07:00–07:59) beim London Breakout. Rechts: Asymmetrischer Dual-Thrust-Kanal mit Intraday-Umkehr."
            }
          }
        ]
      },
      {
        id: "ch3-s2", num: "3.2",
        title: {
          hu: "Dual Thrust képlet és aszimmetrikus k₁/k₂ paraméterezés",
          en: "Dual Thrust Formula & Asymmetric k₁/k₂ Parameterization",
          zh: "Dual Thrust 区间公式与非对称 k₁/k₂ 参数设计",
          de: "Dual-Thrust-Formel & asymmetrische k₁/k₂-Parametrisierung"
        },
        blocks: [
          {
            type: "formula",
            formula: "HH = max(High_{t−N..t−1}),   LC = min(Close_{t−N..t−1})\nHC = max(Close_{t−N..t−1}),  LL = min(Low_{t−N..t−1})\nRange = max(HH − LC,  HC − LL)\nBuy_Trigger  = Open_t + k₁ · Range   |   Sell_Trigger = Open_t − k₂ · Range",
            caption: {
              hu: "Ha k₁ < k₂, könnyebb a long belépés (bika-preferencia); ha k₁ > k₂, könnyebb a short belépés (medve-preferencia). Nap végén minden pozíció záródik.",
              en: "Setting k₁ < k₂ creates a bullish bias (easier long trigger); k₁ > k₂ creates a bearish bias. No fixed stop-loss: opposite threshold reverses the position, and all positions close at EOD.",
              zh: "若 k₁ < k₂ 则更容易触发做多（偏多设置）；若 k₁ > k₂ 则偏空设置。策略无固定止损，反向触及对侧阈值即反手，收盘前全部平仓。",
              de: "Mit k₁ < k₂ entsteht eine bullische Präferenz, mit k₁ > k₂ eine bärische. Kein fixer Stop-Loss: Die Gegenschwelle dreht die Position, zum Handelsschluss wird glattgestellt."
            }
          },
          {
            type: "code",
            title: { hu: "Dual Thrust backtest.py — Sávszámítás", en: "Dual Thrust backtest.py — Range & Trigger Calculation", zh: "Dual Thrust backtest.py — 区间与触发价计算", de: "Dual Thrust backtest.py — Range- & Trigger-Berechnung" },
            lang: "python",
            code: `def dual_thrust_thresholds(daily_df, n=4, k1=0.5, k2=0.5):
    hh = daily_df["High"].rolling(n).max().shift(1)
    lc = daily_df["Close"].rolling(n).min().shift(1)
    hc = daily_df["Close"].rolling(n).max().shift(1)
    ll = daily_df["Low"].rolling(n).min().shift(1)
    rng = np.maximum(hh - lc, hc - ll)
    upper = daily_df["Open"] + k1 * rng
    lower = daily_df["Open"] - k2 * rng
    return upper, lower`
          },
          { type: "simulator", simId: "breakoutDualThrustLab" }
        ]
      }
    ]
  }
);
