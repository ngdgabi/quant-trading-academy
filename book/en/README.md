# Quant Trading Academy — English (EN)

> A complete 4-language (HU / EN / 中文 / DE) interactive textbook and Markdown book covering all 17 strategies and quantamental projects from ngdgabi/quant-trading. Includes 12 structured chapters, 12 original SVG diagrams, 12 live HTML5 Canvas simulators, annotated Python code, 40 glossary terms, 12 core theorems, and 24 mastery quizzes.

[HU](../hu/README.md) | **EN** | [中文](../zh/README.md) | [DE](../de/README.md) | [Interactive Web App](../../index.html) | [Book Hub](../README.md)

## Curriculum Map — 4 Parts, 12 Chapters (17 Strategies & Projects)

### Part I — Backtesting Architecture, Momentum Oscillators & Candlestick Filtering (CH00–CH02)

- **[00. Foundations of Quantitative Trading, Backtesting Architecture & Risk Metrics](ch00.md)** — How does a 50.75% win rate compound into institutional alpha? Frictionless backtest architecture, market data pipelines, and the mathematics of Sharpe, Sortino, Omega, and Maximum Drawdown.
- **[01. Moving Average Oscillators: MACD & Awesome Oscillator (Saucer)](ch01.md)** — Momentum trading 101: short vs. long moving average convergence/divergence, behavioral self-fulfilling dynamics, midpoint Awesome Oscillator, and head-to-head Sharpe/MDD benchmarking of the Saucer signal against EW-MACD.
- **[02. Candlestick Noise Filtering & Reversals: Heikin-Ashi & Shooting Star](ch02.md)** — How Japan's 'Average Bar' (Heikin-Ashi) recursively filters market noise for momentum continuity, plus the exact mathematical inequalities defining Shooting Star, Hammer, Inverted Hammer, and Hanging Man.

### Part II — Opening Range Breakouts, Parabolic SAR & Algorithmic Pattern Recognition (CH03–CH05)

- **[03. Opening Range Breakout Strategies: London Breakout & Dual Thrust](ch03.md)** — Cross-timezone information arbitrage in 24-hour decentralized FX markets (Tokyo → London GMT 08:00 open) paired with Michael Chalek's classic asymmetric Dual Thrust intraday breakout system.
- **[04. Recursive Trend Following & State Machine: Parabolic SAR](ch04.md)** — J. Welles Wilder's classic time-and-price trailing stop: Extreme Point (EP), Acceleration Factor (AF), prior two-bar clamping rules, and exact recursive reversal state transitions.
- **[05. Algorithmic Pattern Recognition: Bollinger Bands (W-Bottom) & RSI (Head & Shoulders)](ch05.md)** — Human traders eyeball W-bottoms and head-and-shoulders effortlessly — how do machines detect them systematically? Band-anchored structural rules, volatility squeezes, and oscillator-domain pattern recognition on RSI.

### Part III — Statistical Arbitrage, Petrocurrencies & Convex Quantamental Models (CH06–CH08)

- **[06. Statistical Arbitrage & Cointegration: Pair Trading (Engle–Granger)](ch06.md)** — Why high correlation fails while cointegration works: the Engle–Granger two-step procedure (OLS hedge ratio + ADF unit-root test), z-score spread trading, market neutrality, and cointegration breakdown risk.
- **[07. Petrocurrencies, Causality & Regime Shifts: Oil Money & Ore Money](ch07.md)** — Does crude oil truly drive NOK, RUB, CAD, and COP exchange rates? Critiquing spurious correlation and naive bootstrapping, K-Means regime clustering, R²-gated rolling OLS ±2σ trading, and commodity cost curves.
- **[08. Agricultural Convex Optimization, Portfolio Graphs & Wisdom of Crowds](ch08.md)** — Three advanced quantamental studies: quadratic programming of Malaysian crop allocation (Smart Farmers), Markowitz mean-variance vs. correlation graphs (Portfolio Optimization), and Dawid–Skene / Platt–Burges analyst consensus debiasing (Wisdom of Crowds).

### Part IV — Monte Carlo Critique, Options Straddle & Model-Free VIX (CH09–CH11)

- **[09. Stochastic Price Modeling & The House-of-Cards Critique: Monte Carlo Project](ch09.md)** — Geometric Brownian Motion (GBM) and Itô's Lemma — alongside the repository's celebrated empirical refutation ('house of cards') exposing why best-fit simulated path selection fails out-of-sample, and where Monte Carlo truly shines.
- **[10. Event-Driven Volatility Trading: Options Straddle & The Greeks](ch10.md)** — Profiting from explosive volatility without guessing direction: Long vs. Short Straddle V-shaped payoffs, breakeven bandwidth, Delta/Gamma/Vega/Theta dynamics, and quantamental strike selection.
- **[11. Model-Free Implied Volatility: The CBOE VIX Calculator](ch11.md)** — Converting a continuous variance-swap log contract into a discrete OTM option strip via Taylor expansion and Riemann sums: Put–Call parity forward F, 1/K² weighting, two-consecutive-zero cutoff, and generalizing VIX to commodity options (Henry Hub).

## Appendices (Glossary, Theorems, Quiz)

- [Quantitative Trading Glossary (40 Core Terms) & 12 Quantitative Theorems, 6 Debunked Myths & 20 Pioneers](glossary_theorems.md)
- [Mastery Quiz — 24 Diagnostic Questions](mastery_quiz.md)
