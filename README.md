# Quant Trading Academy

An interactive, zero-dependency, offline-ready **4-language (`HU / EN / 中文 / DE`)** quantitative trading textbook, interactive Canvas simulator suite, and GitHub-ready Markdown book — adapted and expanded from [ngdgabi/quant-trading](https://github.com/ngdgabi/quant-trading).

**Live Interactive Textbook (GitHub Pages):** https://ngdgabi.github.io/quant-trading-academy/

## 4-Language Markdown Textbook Edition (`book/`)

Read every chapter natively on GitHub with **12 standalone SVG diagrams** (`book/diagrams/ch00.svg` – `ch11.svg`):

| Language | Table of Contents | Glossary, Theorems & Pioneers | Mastery Quiz (24) |
| --- | --- | --- | --- |
| **Magyar (HU)** | [book/hu/README.md](book/hu/README.md) | [glossary_theorems.md](book/hu/glossary_theorems.md) | [mastery_quiz.md](book/hu/mastery_quiz.md) |
| **English (EN)** | [book/en/README.md](book/en/README.md) | [glossary_theorems.md](book/en/glossary_theorems.md) | [mastery_quiz.md](book/en/mastery_quiz.md) |
| **中文 (ZH)** | [book/zh/README.md](book/zh/README.md) | [glossary_theorems.md](book/zh/glossary_theorems.md) | [mastery_quiz.md](book/zh/mastery_quiz.md) |
| **Deutsch (DE)** | [book/de/README.md](book/de/README.md) | [glossary_theorems.md](book/de/glossary_theorems.md) | [mastery_quiz.md](book/de/mastery_quiz.md) |

## Highlights & Complete Coverage of All 17 Strategies + Projects

- **12 Structured Chapters across 4 Parts:**
  1. **Part I — Backtesting Foundations & Momentum (`00–02`):**
     - `CH00`: Quant Foundations, Frictionless Backtesting Architecture, Sharpe, Sortino, Omega & MDD
     - `CH01`: **#1 MACD Oscillator** & **#5 Awesome Oscillator** (Midpoint 5/34 & Bullish/Bearish Saucer Control-Group Benchmark)
     - `CH02`: **#3 Heikin-Ashi Candlestick** Noise Filtering & **#17 Shooting Star** (plus Hammer, Inverted Hammer, Hanging Man)
  2. **Part II — Opening Range Breakouts, Trend Trailing & Patterns (`03–05`):**
     - `CH03`: **#4 London Breakout** (Tokyo/London GMT 07:00–07:59 FX Microstructure) & **#7 Dual Thrust** (`k₁/k₂` Asymmetric Range)
     - `CH04`: **#8 Parabolic SAR** (Welles Wilder Recursive State Machine, EP, AF & Two-Bar Clamping)
     - `CH05`: **#9 Bollinger Bands Pattern Recognition** (Squeeze & W-Bottom) & **#10 RSI Pattern Recognition** (Oscillator-Domain Head & Shoulders)
  3. **Part III — Statistical Arbitrage & Quantamental Macro (`06–08`):**
     - `CH06`: **#2 Pair Trading** (Cointegration, Engle–Granger 2-Step OLS + ADF, Z-Score Mean Reversion)
     - `CH07`: **#6 Oil Money Project** (NOK/Brent, RUB/Urals, CAD/WCS, COP/Vasconia, K-Means Regimes, `R² > 0.70` Rolling OLS) & **Ore Money Project**
     - `CH08`: **#14 Smart Farmers** (Malaysian Crop Convex QP & Constrained OLS), **#13 Portfolio Optimization** (Markowitz vs. Correlation MST Graph) & **#16 Wisdom of Crowds** (Dawid–Skene & Platt–Burges Analyst Debiasing)
  4. **Part IV — Stochastics, Options & Volatility Derivatives (`09–11`):**
     - `CH09`: **#11 Monte Carlo Project** (Geometric Brownian Motion, Itô `-½σ²`, Empirical Refutation of Best-Fit Path Overfitting)
     - `CH10`: **#12 Options Straddle** (Long/Short V-Payoff, Breakevens, Black–Scholes Greeks `Δ, Γ, ν, Θ`, IV Crush & Strike Selection)
     - `CH11`: **#15 VIX Calculator** (Variance-Swap Static Replication, Put–Call Parity Forward `F`, `1/K²` OTM Option Strip, Two-Zero Cutoff & Commodity VIX)
- **12 Original Inline & Standalone SVG Diagrams** (one per chapter)
- **12 Live HTML5 Canvas Interactive Simulators** (HiDPI crisp, Dark/Light theme reactive)
- **40 Quadrilingual Glossary Terms** with exact formulas & real-world pitfalls
- **12 Quantitative Core Theorems**, **6 Debunked Quant Myths**, and **20 Pioneers**
- **24 Mastery Quiz Questions** (2 per chapter) with instant feedback & saved progress (`localStorage`)
- **Zero external dependencies** — pure vanilla HTML, CSS, and JavaScript.

## Run Locally

Double-click `Start_Quant_Trading_Academy.command` (macOS, port `4226`), or run:
```bash
python3 -m http.server 4226
```
Then open http://localhost:4226/

## Regenerate Markdown Book & Standalone SVGs
```bash
python3 scripts/export_markdown_book.py
```

## Attribution & License
Curriculum and backtesting foundations adapted and expanded into a 4-language interactive textbook & Markdown book from [ngdgabi/quant-trading](https://github.com/ngdgabi/quant-trading) (forked from `je-suis-tm/quant-trading`). Released under the **Apache License 2.0**.
