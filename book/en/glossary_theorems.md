# Quantitative Trading Glossary (40 Core Terms) & 12 Quantitative Theorems, 6 Debunked Myths & 20 Pioneers

[HU](../hu/glossary_theorems.md) | **EN** | [中文](../zh/glossary_theorems.md) | [DE](../de/glossary_theorems.md) | [TOC](README.md)

## Quantitative Trading Glossary (40 Core Terms)

| Term | Formula | Definition | Common Pitfall | Chapter |
| --- | --- | --- | --- | --- |
| **Sharpe Ratio** | `SR = (R_p − R_f) / σ_p` | Excess return per unit of total return volatility. | Penalizes upside spikes identically to crashes and understates fat-tail skewness. | [CH00](ch00.md) |
| **Sortino Ratio** | `Sortino = (R_p − R_f) / σ_downside` | Excess return divided strictly by downside semi-deviation below a target. | With very few losing periods in a short backtest, downside deviation is noisily underestimated. | [CH00](ch00.md) |
| **Omega Ratio** | `Ω(τ) = ∑ max(r_t − τ, 0) / ∑ max(τ − r_t, 0)` | Probability-weighted ratio of gains above threshold τ to losses below τ, capturing all distribution moments. | Omega values are only comparable across strategies evaluated at the exact same threshold τ. | [CH00](ch00.md) |
| **Maximum Drawdown (MDD)** | `MDD = min_t (V_t − max_{s≤t} V_s) / max_{s≤t} V_s` | Largest peak-to-trough percentage decline in portfolio equity. | Recovering from a −50% drawdown requires +100% gain — compounding losses is painfully asymmetric. | [CH00](ch00.md) |
| **Frictionless Assumption** | `Slippage = 0,  Commission = 0,  Spread = 0` | Idealized backtest assumption ignoring bid-ask spread, brokerage fees, market impact, and slippage. | High-turnover alpha routinely turns deeply negative once realistic 5–15 bps round-trip costs are added. | [CH00](ch00.md) |
| **MACD Oscillator** | `MACD_t = EMA_{12}(C_t) − EMA_{26}(C_t)` | Difference between fast and slow moving averages measuring directional momentum. | In sideways markets, moving-average lag causes chronic whipsaw losses. | [CH01](ch01.md) |
| **Awesome Oscillator (AO)** | `AO_t = SMA_5((H+L)/2) − SMA_{34}((H+L)/2)` | Bill Williams' 5/34 midpoint momentum oscillator supporting Saucer and Twin Peaks signals. | Faster reaction via Saucer signals does not guarantee higher Sharpe than slower MACD. | [CH01](ch01.md) |
| **Saucer Signal** | `AO_t > 0 ∧ AO_{t-2} > AO_{t-1} > 0 ∧ AO_t > AO_{t-1}` | Three-bar momentum re-acceleration pattern on AO above zero (bullish) or below zero (bearish). | Saucers forming barely above zero often break down into zero-line bearish crosses. | [CH01](ch01.md) |
| **Heikin-Ashi Candlestick** | `HA_C = (O+H+L+C)/4,  HA_O_t = (HA_O_{t-1}+HA_C_{t-1})/2` | Recursively averaged Japanese candlestick transformation that filters noise and highlights trend runs. | Never backtest fills on synthetic HA prices; always execute at actual OHLC market prices. | [CH02](ch02.md) |
| **Shooting Star & Hammer Family** | `UpperWick ≥ 2·|O − C|,  LowerWick ≤ 0.2·|O − C|` | Single-bar long-wick, small-body reversal patterns whose meaning depends on prior trend direction. | Strict textbook inequalities fire almost never on live data; controlled threshold relaxation is needed. | [CH02](ch02.md) |
| **London Breakout** | `Upper = max(H_{07:00..07:59}),  Lower = min(L_{07:00..07:59})` | Intraday FX opening range breakout anchored to the pre-London GMT 07:00–07:59 hour. | Daylight Saving Time (BST vs. GMT) shifts London open by 1 hour — timezone bugs ruin FX backtests. | [CH03](ch03.md) |
| **Dual Thrust** | `R = max(HH − LC, HC − LL);  U = O + k₁R,  L = O − k₂R` | Asymmetric N-day range breakout with intraday reversal and end-of-day flat liquidation. | Grid-searching k₁ and k₂ on a single asset quickly overfits historical noise. | [CH03](ch03.md) |
| **End-of-Day Liquidation (EOD Flat)** | `Position(T_close) = 0` | Flattening all intraday positions before market close to eliminate overnight gap risk. | Avoids overnight shocks but increases turnover and transaction costs during multi-day trends. | [CH03](ch03.md) |
| **Parabolic SAR** | `SAR_{t+1} = SAR_t + AF_t · (EP_t − SAR_t)` | Welles Wilder's recursive, parabolically accelerating trailing stop-and-reverse indicator. | Omitting prior two-bar clamping triggers premature reversals on normal pullbacks. | [CH04](ch04.md) |
| **Acceleration Factor (AF) & Extreme Point (EP)** | `AF ∈ [0.02, 0.20],  ΔAF = +0.02 per new EP` | EP tracks the running trend extreme; each new extreme increments AF to tighten the trailing stop. | Excessive AF_max tightens stops too aggressively, ejecting trades mid-trend. | [CH04](ch04.md) |
| **Bollinger Bands** | `Upper/Lower = SMA_{20} ± 2·σ_{20}` | Adaptive volatility envelope around a moving average tracking contractions (squeezes) and expansions. | Tagging the upper band is NOT an automatic sell signal — strong trends 'walk the band'. | [CH05](ch05.md) |
| **Bollinger Squeeze & W-Bottom** | `BandWidth_t = (Upper_t − Lower_t) / Mid_t` | Band contraction foreshadows volatility expansion; W-bottom confirms reversal when the second trough holds inside the lower band. | A squeeze forecasts volatility expansion, NOT its direction. | [CH05](ch05.md) |
| **Relative Strength Index (RSI)** | `RSI = 100 − 100 / (1 + AvgGain_{14} / AvgLoss_{14})` | Bounded [0, 100] momentum oscillator comparing smoothed upward gains to downward losses. | In powerful bull runs RSI stays above 70 for weeks; mechanical overbought shorting bleeds capital. | [CH05](ch05.md) |
| **RSI Head & Shoulders Pattern** | `Peak(L) < Peak(Head) > Peak(R),  Neckline break` | Structural extrema pattern detection applied directly to the bounded RSI oscillator series. | Defining local peaks using future bars introduces look-ahead bias unless confirmation lag is enforced. | [CH05](ch05.md) |
| **Look-Ahead Bias** | `Signal_t uses info from s > t (INVALID)` | Accidentally using future data (full-sample mean/std, centered extrema, or future closes) in historical signals. | Standardizing spreads with full-sample μ and σ leaks future prices; always use expanding/rolling windows. | [CH05](ch05.md) |
| **Cointegration** | `Y_t, X_t ~ I(1)  ∧  ε_t = Y_t − α − βX_t ~ I(0)` | Long-run equilibrium binding two non-stationary I(1) series so their spread is stationary I(0). | High return correlation does NOT imply cointegration; correlated prices can drift arbitrarily far apart. | [CH06](ch06.md) |
| **Engle–Granger Two-Step Test** | `1) OLS: Y = α + βX + ε    2) ADF test on ε̂_t` | Two-step test estimating hedge ratio β by OLS and checking residual stationarity via ADF. | OLS is asymmetric (Y on X ≠ X on Y); for >2 assets use the Johansen trace/eigenvalue test. | [CH06](ch06.md) |
| **Augmented Dickey–Fuller (ADF) Test** | `Δε_t = γ ε_{t-1} + ∑ δ_j Δε_{t-j} + u_t   (H₀: γ = 0)` | Unit-root hypothesis test; rejecting H₀ (γ < 0, p < 0.05) provides statistical evidence of stationarity. | Residuals from estimated OLS require stricter Engle–Granger critical values than standard ADF tables. | [CH06](ch06.md) |
| **Z-Score (Standardized Spread)** | `z_t = (ε_t − μ_ε) / σ_ε` | Measures how many standard deviations the spread deviates from its equilibrium mean. | Extreme z-scores (|z| > 4) often signal a structural regime break rather than an easy arbitrage! | [CH06](ch06.md) |
| **Petrocurrency** | `FX_t = α + β · Crude_t + ε_t   (R² > 0.70)` | Currency of a major oil exporter (NOK, CAD, RUB, COP) sensitive to regional crude benchmarks. | Sanctions, central bank rate hikes, or pipeline bottlenecks can abruptly sever the oil–FX link. | [CH07](ch07.md) |
| **K-Means Regime Clustering** | `min ∑_{k=1}^K ∑_{x ∈ C_k} ‖x − μ_k‖₂²` | Unsupervised clustering (selected via Elbow & Silhouette scores) separating distinct macro regimes. | K-Means assumes isotropic clusters and ignores time ordering unless explicitly structured. | [CH07](ch07.md) |
| **Commodity Cost Curve** | `Price_floor ≈ Marginal Producer Cost (90th pct)` | Global producers ranked by marginal extraction cost vs. cumulative output, anchoring fundamental price floors. | Spot prices can trade below marginal cost for months due to shut-in hysteresis and hedging. | [CH07](ch07.md) |
| **Convex Quadratic Programming (QP)** | `min ½ xᵀPx + qᵀx   s.t.  Gx ≤ h, Ax = b  (P ≽ 0)` | Optimizing a convex quadratic objective under linear constraints — powering Smart Farmers and Markowitz MPT. | If P is not positive semidefinite (e.g., positive demand slope), global optimality is lost. | [CH08](ch08.md) |
| **Correlation Graph & MST Portfolio** | `d_{ij} = √(2(1 − ρ_{ij})) ∈ [0, 2]` | Mapping asset correlations into an ultrametric distance graph and Minimum Spanning Tree to locate peripheral diversifiers. | During systemic liquidity crashes, correlations spike toward 1, shrinking graph distances simultaneously. | [CH08](ch08.md) |
| **Dawid–Skene & Platt–Burges Ensemble** | `P(y_i | {r_{ij}}) ∝ π_k ∏_j θ_{j, k, r_{ij}}` | Probabilistic crowd-aggregation models estimating each analyst's latent reliability to debias consensus forecasts. | Ensemble weighting removes idiosyncratic noise, NOT correlated analyst herding. | [CH08](ch08.md) |
| **Geometric Brownian Motion (GBM)** | `dS_t = μ S_t dt + σ S_t dW_t` | Continuous-time stochastic process with log-normal returns guaranteeing strictly positive prices. | GBM ignores overnight gaps, stochastic volatility clustering, and fat-tailed crashes. | [CH09](ch09.md) |
| **Itô Convexity Drag (−½σ²)** | `d(ln S_t) = (μ − ½σ²)dt + σ dW_t` | Volatility drag separating arithmetic expected return μ from median geometric growth μ − ½σ². | Omitting −½σ² systematically inflates simulated Monte Carlo price medians. | [CH09](ch09.md) |
| **Monte Carlo Best-Fit Overfitting** | `argmin_k ‖S_train − S^(k)_train‖₂  ⇒  P(Dir_test) ≈ 50%` | Fallacy of picking whichever random GBM path best matched past prices and using its tail to forecast future direction. | Adding more paths tightens training fit while leaving out-of-sample directional accuracy stuck at 50%. | [CH09](ch09.md) |
| **Long / Short Straddle** | `Payoff_Long = |S_T − K| − (C₀ + P₀)` | Simultaneous Call + Put at identical strike K and expiry T to go pure long or short volatility. | Pre-event implied volatility is rich; even a sizeable move can lose money if IV crushes harder than realized move. | [CH10](ch10.md) |
| **Option Greeks (Δ, Γ, ν, Θ)** | `Δ=∂V/∂S,  Γ=∂²V/∂S²,  ν=∂V/∂σ,  Θ=∂V/∂t` | Partial derivatives measuring option sensitivity to spot (Δ), convexity (Γ), implied vol (ν), and time decay (Θ). | Greeks are local approximations; large gaps shatter Delta neutrality instantly via Gamma. | [CH10](ch10.md) |
| **Implied Volatility Crush (IV Crush)** | `ΔV_vega ≈ ν · (σ_post − σ_pre) < 0` | Sharp collapse in implied volatility immediately after an uncertainty event (earnings/vote) resolves. | You can guess the direction right and still lose money on a long option if IV crush overwhelms Delta. | [CH10](ch10.md) |
| **Model-Free VIX Index** | `σ² = (2/T)∑(ΔK_i/K_i²)e^{rT}Q(K_i) − (1/T)(F/K₀−1)²` | CBOE's 30-day model-free expected volatility synthesized from a 1/K²-weighted OTM option strip. | Spot VIX is an index calculation, not a directly tradable asset; VIX futures carry steep contango roll drag. | [CH11](ch11.md) |
| **Put–Call Parity & Forward Price (F)** | `F = K* + e^{rT} · (C(K*) − P(K*))` | No-arbitrage identity for European options used by the VIX engine to infer forward level F without dividends. | Early-exercise premium breaks exact Put–Call parity on American options; VIX requires European-style strips. | [CH11](ch11.md) |
| **Variance Swap & Log Contract** | `E[σ²] = (2/T) · E[ (S_T − F)/F − ln(S_T / F) ]` | Derivative paying realized variance, statically replicated by a 1/K²-weighted continuum of OTM options. | Under large price jumps, static log-contract replication incurs O((ΔS/S)³) cubic skewness error. | [CH11](ch11.md) |
| **Two-Consecutive-Zero Cutoff Rule** | `Stop OTM scan when Q(K_j) = 0 ∧ Q(K_{j+1}) = 0` | Official CBOE rule halting OTM strike inclusion once two consecutive strikes show zero bid/settle price. | On illiquid commodity chains, skipping this cutoff lets stale far-OTM quotes corrupt the 1/K² integral. | [CH11](ch11.md) |

## 12 Core Theorems & Formulas — Pillars of Quantitative Trading

### QT-01 (Backtest • CH00)
**Fundamental Law of Active Management: IR ≈ IC · √N — a tiny consistent edge (50.75%) scales with the square root of independent bets.**

> Explains Mercer & Berlekamp's core insight: broad independent diversification turns a 1% edge into institutional Sharpe ratios.

### QT-02 (Metrics • CH00)
**Drawdown Asymmetry: recovering from fractional loss d requires a gain of d / (1 − d) (e.g., −50% requires +100%).**

> Capital preservation compounds nonlinearly — avoiding deep drawdowns beats chasing marginal upside.

### QT-03 (Momentum • CH01)
**Smoothing–Lag Trade-Off: an N-bar simple moving average introduces a phase lag of ≈ (N − 1)/2 bars.**

> Awesome Oscillator Saucer cuts lag relative to MACD but admits more noise — hence control-group benchmarking is essential.

### QT-04 (Candles • CH02)
**Heikin-Ashi IIR Equivalence: the HA_Open recursion acts as an α = 0.5 exponential moving average of prior OHLC midpoints.**

> Explains both why HA eliminates choppy color flips and why explicit stop-losses are mandatory for flash crashes.

### QT-05 (Breakout • CH03)
**Opening Range Volatility Scaling: pre-open ranges (London 07–08 GMT; Dual Thrust Range) normalize intraday breakout thresholds to current market volatility.**

> Fixed dollar thresholds break across volatility regimes; range-scaled triggers adapt automatically.

### QT-06 (Trailing • CH04)
**Parabolic SAR Convergence: once a trend stalls (fixed EP), the gap decays geometrically as (1 − AF)^t (EP − SAR_0), guaranteeing eventual exit.**

> SAR acts as a time-stop as well as a price-stop — forcing exits when momentum stalls.

### QT-07 (StatArb • CH06)
**Engle–Granger Representation Theorem (1987): two I(1) series are cointegrated if and only if they admit an Error Correction Model (ECM) pulling deviations back to equilibrium.**

> Gives pair trading its mathematical backbone: cointegrated spreads experience a restoring spring force.

### QT-08 (Macro • CH07)
**Granger–Newbold Spurious Regression (1974): regressing two completely independent random walks yields bogus high R² and significant t-stats.**

> Explains why Oil Money rejects naive oil–FX correlation headlines and enforces regime separation plus residual diagnostics.

### QT-09 (Optimization • CH08)
**Convex Global Optimality: over a convex feasible set (∑ a_i ≤ A), every local optimum of a convex QP is guaranteed to be globally optimal.**

> Makes both Smart Farmers land allocation and Markowitz portfolio optimization fast, unique, and reproducible.

### QT-10 (Stochastics • CH09)
**Independent Increments of Brownian Motion: for any s > t, W_s − W_t is strictly independent of all past history F_t.**

> Mathematically proves why selecting the best-fitting historical Monte Carlo path yields ~50% coin-flip accuracy out of sample.

### QT-11 (Options • CH10)
**Gamma–Theta Trade-Off (Black–Scholes PDE): for a Delta-neutral straddle, Θ + ½σ²S²Γ ≈ rV — convexity (Gamma) is rented by paying Theta.**

> A Long Straddle profits precisely when realized price variance beats the implied variance paid via Theta.

### QT-12 (Volatility • CH11)
**Carr–Madan / Demeterfi Static Replication Theorem (1999): any smooth payoff f(S_T), notably ln(S_T/F), is replicated by OTM options weighted by f''(K) — yielding the exact 1/K² weight in CBOE VIX!**

> The second derivative of −ln(K) is literally +1/K² — giving VIX its exact model-free formula without assuming constant volatility.

## 6 Common Quant Myths & Backtesting Traps

### MYTH #1 • CH09: 'Monte Carlo simulation can forecast future stock direction if you run enough paths (e.g., 10,000 simulations).'
**DEBUNKED:** `Monte Carlo backtest.py` proves that picking the historically best-fitting random path is pure overfitting (~50% directional accuracy) due to independent Brownian increments. Monte Carlo belongs to option pricing and risk distribution (VaR/CVaR), not directional prediction.

### MYTH #2 • CH06 & CH07: 'If two assets (e.g., crude oil and NOK, or two stocks) have >0.90 correlation, pair trading is guaranteed to work.'
**DEBUNKED:** Correlation ≠ cointegration ≠ causality! Two 0.95-correlated series with different drifts can diverge forever. Pair trading requires a stationary residual (Engle–Granger + ADF) and periodic regime re-testing.

### MYTH #3 • CH00: 'If a Python backtest reports a 3.5 Sharpe ratio and +80% annual return, it is ready for live capital.'
**DEBUNKED:** Too-good-to-be-true backtests usually hide one of four bugs: zero transaction costs/slippage, look-ahead bias, filling orders at synthetic indicator prices (like HA_Close), or in-sample parameter overfitting.

### MYTH #4 • CH05: 'RSI > 70 or touching the upper Bollinger Band is always an immediate sell signal.'
**DEBUNKED:** Strong momentum regimes 'walk the upper band' while RSI stays pinned above 70 for weeks. That is why structural patterns (W-Bottom, RSI Head & Shoulders) beat blind threshold fading.

### MYTH #5 • CH10: 'The biggest risk of a Long Straddle is a market crash.'
**DEBUNKED:** Exactly the opposite! A sharp crash generates huge profit on the Put leg. The real enemy of a Long Straddle is price stagnation (Theta bleed) and post-event IV crush.

### MYTH #6 • CH07: 'Standard i.i.d. random bootstrapping is valid for estimating p-values on financial time series.'
**DEBUNKED:** As the Oil Money study stresses, shuffling dates destroys autocorrelation and volatility clustering! Time series require Block Bootstrapping or HAC (Newey–West) / unit-root econometrics.

## Pioneers of Quantitative Trading & Finance

| Pioneer | Area | Milestone | Impact on Quant Trading |
| --- | --- | --- | --- |
| **Jim Simons & Robert Mercer** | Quant Hedge Funds | *Renaissance Technologies / Medallion Fund (1988–)* | Proved that a 50.75% statistical edge scaled across breadth compounds into historic alpha. |
| **Elwyn Berlekamp** | Information & Game Theory | *Combinatorial Game Theory & Axcom Trading (1989)* | Formalized how higher trade frequency reduces the required edge per trade. |
| **William F. Sharpe** | Portfolio Metrics | *Sharpe Ratio & CAPM (1966, Nobel 1990)* | Standardized risk-adjusted performance evaluation across finance. |
| **Frank Sortino & Con Keating** | Downside Risk | *Sortino Ratio & Omega Ratio (1994 / 2002)* | Replaced symmetric variance with downside risk and full-distribution gain/loss ratios. |
| **Gerald Appel** | Technical Momentum | *MACD Oscillator (1979)* | Created the Moving Average Convergence/Divergence indicator. |
| **Bill Williams** | Technical Momentum | *Awesome Oscillator & Chaos Trading (1995)* | Introduced midpoint-based 5/34 momentum and Saucer acceleration signals. |
| **Munehisa Homma** | Candlesticks | *Japanese Candlestick Charting (1755, Dojima Rice)* | Pioneered candlestick price-action psychology (Shooting Star, Hammer) in Osaka rice futures. |
| **Michael Chalek** | Breakout Systems | *Dual Thrust Trading Algorithm (1980s)* | Designed the classic asymmetric N-day range breakout system. |
| **J. Welles Wilder Jr.** | Technical Systems | *New Concepts in Technical Trading Systems (1978)* | Invented Parabolic SAR, RSI, ATR, and ADX in a single landmark 1978 book. |
| **John Bollinger** | Volatility Bands | *Bollinger on Bollinger Bands (1983 / 2001)* | Created adaptive standard-deviation envelopes and band-anchored W-bottom rules. |
| **Robert F. Engle** | Econometrics | *ARCH & Cointegration (1987, Nobel 2003)* | Co-developed cointegration and ARCH volatility modeling, powering StatArb. |
| **Clive W. J. Granger** | Econometrics | *Cointegration & Spurious Regression (Nobel 2003)* | Exposed spurious regressions and co-authored the Engle–Granger Representation Theorem. |
| **David Dickey & Wayne Fuller** | Time Series | *Dickey–Fuller Unit Root Test (1979)* | Built the unit-root test that validates spread stationarity in pair trading. |
| **Harry Markowitz** | Portfolio Theory | *Portfolio Selection (1952, Nobel 1990)* | Founded Modern Portfolio Theory via mean-variance quadratic optimization. |
| **Rosario N. Mantegna** | Econophysics | *Hierarchical Structure in Financial Markets (1999)* | Introduced metric correlation distance √(2(1−ρ)) and Minimum Spanning Tree finance graphs. |
| **A. P. Dawid & A. M. Skene** | Ensemble Learning | *Maximum Likelihood Observer Error Rates (1979)* | Created the EM confusion-matrix model used to debias sell-side analyst forecasts. |
| **David Ricardo** | Economics | *Comparative Advantage (1817)* | Explained global agricultural specialization and export price formation in Smart Farmers. |
| **Kiyosi Itô** | Stochastic Calculus | *Itô's Lemma (1944)* | Built stochastic calculus powering GBM simulation and option pricing PDEs. |
| **Fischer Black, Myron Scholes & Robert Merton** | Options Pricing | *Black–Scholes–Merton Model (1973, Nobel 1997)* | Derived closed-form option valuation, dynamic Delta hedging, and the Greeks. |
| **Kresimir Demeterfi, Emanuel Derman & Peter Carr** | Volatility Derivatives | *Variance Swaps & Static Replication (1999)* | Proved 1/K² static replication of variance swaps — the exact mathematical core of modern CBOE VIX. |
