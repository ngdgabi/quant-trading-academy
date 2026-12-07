# Mastery Quiz — 24 Diagnostic Questions

[HU](../hu/mastery_quiz.md) | **EN** | [中文](../zh/mastery_quiz.md) | [DE](../de/mastery_quiz.md) | [TOC](README.md)

> Two conceptual & quantitative questions per chapter with instant feedback and detailed explanations.

### Q1 (CH0) — What percentage gain is required to fully recover from a −50% Maximum Drawdown?

- A. +50%
- B. +75%
- C. +100%
- D. +150%

<details><summary>Solution</summary>

**C. +100%** — Dropping from 100 to 50 requires doubling back to 100: d/(1−d) = 0.5/0.5 = +100%.

</details>

### Q2 (CH0) — How does the Sortino Ratio differ from the Sharpe Ratio?

- A. Only measures upside volatility
- B. Penalizes only downside deviation below a target threshold
- C. Ignores the risk-free rate
- D. Applies only to options

<details><summary>Solution</summary>

**B. Penalizes only downside deviation below a target threshold** — Sortino isolates downside semi-deviation so positive upside bursts are never penalized as risk.

</details>

### Q3 (CH1) — Which price series does Bill Williams' Awesome Oscillator average over 5 and 34 bars?

- A. Close price
- B. Open price
- C. Bar midpoint: (High + Low) / 2
- D. VWAP

<details><summary>Solution</summary>

**C. Bar midpoint: (High + Low) / 2** — Awesome Oscillator uses SMA_5((H+L)/2) − SMA_34((H+L)/2), whereas MACD uses Close prices.

</details>

### Q4 (CH1) — What defines a Bullish Saucer signal on the Awesome Oscillator?

- A. AO < 0 falling further
- B. Above zero (AO > 0), a dip (AO[t-2] > AO[t-1]) followed by a rebound (AO[t] > AO[t-1])
- C. AO crosses above 70
- D. Fast MA crosses below Close

<details><summary>Solution</summary>

**B. Above zero (AO > 0), a dip (AO[t-2] > AO[t-1]) followed by a rebound (AO[t] > AO[t-1])** — A Bullish Saucer detects momentum re-acceleration above zero without waiting for a zero-line cross.

</details>

### Q5 (CH2) — What is the most dangerous backtesting bug when testing Heikin-Ashi strategies?

- A. Using too long a history
- B. Executing fills and computing PnL at synthetic HA_Close instead of real market prices
- C. Omitting volume
- D. Using log charts

<details><summary>Solution</summary>

**B. Executing fills and computing PnL at synthetic HA_Close instead of real market prices** — HA_Close is a smoothed synthetic average you cannot buy on an exchange — fills must use real OHLC prices.

</details>

### Q6 (CH2) — Which candlestick has a long upper wick and small body at the bottom of a DOWNTREND (bullish reversal)?

- A. Shooting Star
- B. Hanging Man
- C. Inverted Hammer
- D. Doji

<details><summary>Solution</summary>

**C. Inverted Hammer** — Inverted Hammer shares Shooting Star's silhouette but occurs after a downtrend with C > O as a bullish omen.

</details>

### Q7 (CH3) — Which crucial 1-hour pre-open window defines the London Breakout range (standard GMT)?

- A. GMT 00:00–00:59
- B. GMT 07:00–07:59
- C. GMT 12:00–12:59
- D. GMT 21:00–21:59

<details><summary>Solution</summary>

**B. GMT 07:00–07:59** — GMT 07:00–07:59 immediately precedes London's GMT 08:00 open and summarizes overnight Asian order flow.

</details>

### Q8 (CH3) — In Dual Thrust, what bias is introduced by setting k₁ < k₂ (e.g., k₁ = 0.3, k₂ = 0.7)?

- A. Bearish bias
- B. Bullish bias — tighter upper buy trigger relative to lower sell trigger
- C. No trades allowed
- D. Tighter fixed stop-loss

<details><summary>Solution</summary>

**B. Bullish bias — tighter upper buy trigger relative to lower sell trigger** — Smaller k₁ places Open + k₁·Range closer to Open, triggering longs more easily than shorts.

</details>

### Q9 (CH4) — What happens to Parabolic SAR the moment price falls below SAR during an uptrend?

- A. AF doubles
- B. Trend flips to down, new SAR jumps to prior uptrend's Extreme Point (EP), and AF resets to 0.02
- C. SAR resets to zero
- D. SAR stays frozen

<details><summary>Solution</summary>

**B. Trend flips to down, new SAR jumps to prior uptrend's Extreme Point (EP), and AF resets to 0.02** — Reversal sets SAR = prior EP (highest high of the ended uptrend) and resets AF back to its initial 0.02.

</details>

### Q10 (CH4) — What is the purpose of prior two-bar clamping in an uptrending Parabolic SAR?

- A. Ensure tomorrow's SAR never exceeds min(Low_{t-1}, Low_{t-2}), preventing premature self-flipping
- B. Keep SAR above Close
- C. Eliminate EP tracking
- D. Push AF to 1.0

<details><summary>Solution</summary>

**A. Ensure tomorrow's SAR never exceeds min(Low_{t-1}, Low_{t-2}), preventing premature self-flipping** — Clamping keeps the accelerating stop strictly below recent price floors.

</details>

### Q11 (CH5) — In a Bollinger Band W-Bottom, what confirms weakening selling pressure at the second trough?

- A. Second trough crashes far below the lower band
- B. Second trough holds ABOVE the lower Bollinger band (stronger relative band position)
- C. Upper band vanishes
- D. Standard deviation turns negative

<details><summary>Solution</summary>

**B. Second trough holds ABOVE the lower Bollinger band (stronger relative band position)** — Trough 1 pierces outside the lower band while Trough 2 stays inside — proving lower relative downward momentum.

</details>

### Q12 (CH5) — How does Strategy #10 (RSI Pattern Recognition) differ from Strategy #9 (Bollinger Pattern Recognition)?

- A. RSI Pattern Recognition detects Head & Shoulders directly on the RSI oscillator series rather than raw price
- B. RSI uses no historical data
- C. Bollinger ignores volatility
- D. They are identical

<details><summary>Solution</summary>

**A. RSI Pattern Recognition detects Head & Shoulders directly on the RSI oscillator series rather than raw price** — Applying pattern recognition in the bounded RSI domain normalizes scale across regimes and highlights momentum exhaustion.

</details>

### Q13 (CH6) — What is Step 2 of the Engle–Granger two-step cointegration test?

- A. K-Means clustering
- B. Augmented Dickey–Fuller (ADF) unit-root test on the OLS regression residuals (ε_t)
- C. Black–Scholes pricing
- D. Heikin-Ashi smoothing

<details><summary>Solution</summary>

**B. Augmented Dickey–Fuller (ADF) unit-root test on the OLS regression residuals (ε_t)** — Cointegration holds only when the OLS residual spread rejects the unit-root null under the ADF test.

</details>

### Q14 (CH6) — In Pair Trading, when z_t = (Y_t − α − βX_t − μ)/σ rises above +2σ, what position do we open?

- A. Long Y and Long X
- B. Short Y (overvalued) and Long β·X (undervalued)
- C. Long Y and Short β·X
- D. Wait for +10σ

<details><summary>Solution</summary>

**B. Short Y (overvalued) and Long β·X (undervalued)** — Positive z_t means Y is rich relative to β·X; we short the expensive leg (Y) and buy the cheap leg (β·X).

</details>

### Q15 (CH7) — Which statistical gate in Oil Money Trading backtest prevents trading when the oil–FX relationship breaks down?

- A. Rolling OLS coefficient of determination: R² > 0.70
- B. RSI > 80
- C. VIX < 10
- D. Friday-only filter

<details><summary>Solution</summary>

**A. Rolling OLS coefficient of determination: R² > 0.70** — Signals activate only when rolling OLS R² exceeds 0.70, reinforced by a 10-day holding limit and price stop.

</details>

### Q16 (CH7) — Why did the Oil Money project apply K-Means clustering (with Elbow & Silhouette) to petrocurrency datasets?

- A. Deep learning price prediction
- B. Separating distinct macroeconomic structural regimes (e.g., pre-2016 vs. post-2017 shifts)
- C. Option pricing
- D. Commission estimation

<details><summary>Solution</summary>

**B. Separating distinct macroeconomic structural regimes (e.g., pre-2016 vs. post-2017 shifts)** — A single global regression mixes incompatible regimes; K-Means cleanly partitioned pre/post structural breaks.

</details>

### Q17 (CH8) — What optimization class does the Smart Farmers project solve to model farmer crop allocation?

- A. Convex Quadratic Programming (QP) under arable land constraints
- B. Traveling Salesman Problem
- C. Genetic algorithm on options
- D. Fast Fourier Transform

<details><summary>Solution</summary>

**A. Convex Quadratic Programming (QP) under arable land constraints** — Linear inverse demand makes revenue P(Q)·Q quadratic, yielding a globally solvable Convex QP over the land simplex.

</details>

### Q18 (CH8) — In the Portfolio Optimization project, how is correlation ρ_{ij} converted into a metric graph distance?

- A. d = 1 / ρ_{ij}
- B. d = √(2(1 − ρ_{ij}))
- C. d = ρ_{ij}²
- D. d = ln(ρ_{ij})

<details><summary>Solution</summary>

**B. d = √(2(1 − ρ_{ij}))** — Mantegna's d = √(2(1 − ρ)) satisfies all metric axioms (ρ=1 ⇒ 0, ρ=−1 ⇒ 2) so MST diversification is well-defined.

</details>

### Q19 (CH9) — Why does the exact discrete Geometric Brownian Motion step contain −½σ² in its drift?

- A. Itô's Lemma second-order convexity correction (since (dW)² = dt)
- B. Brokerage commission adjustment
- C. Leap-year calendar correction
- D. A typographical error

<details><summary>Solution</summary>

**A. Itô's Lemma second-order convexity correction (since (dW)² = dt)** — Applying Itô's Lemma to ln(S) produces −½σ²dt from the second derivative −1/S².

</details>

### Q20 (CH9) — What was the main empirical finding of the Monte Carlo project regarding stock direction forecasting?

- A. Over 90% accuracy above 1,000 paths
- B. Selecting the best-fit historical path yields coin-flip (~50%) out-of-sample accuracy — a 'house of cards'
- C. Works only on tech stocks
- D. Higher σ increases directional accuracy

<details><summary>Solution</summary>

**B. Selecting the best-fit historical path yields coin-flip (~50%) out-of-sample accuracy — a 'house of cards'** — Independent Brownian shocks make historical path-matching non-predictive out-of-sample.

</details>

### Q21 (CH10) — For a Long Straddle at strike K = 100 with Call = 6 and Put = 5, at which expiration prices is the trade profitable?

- A. Between 94 and 105
- B. Below 89 or above 111
- C. Only at 100
- D. Below 95 or above 106

<details><summary>Solution</summary>

**B. Below 89 or above 111** — Total premium paid is 6 + 5 = 11, setting breakevens at 100 − 11 = 89 and 100 + 11 = 111.

</details>

### Q22 (CH10) — What are the signs of Gamma (Γ), Vega (ν), and Theta (Θ) for an ATM Long Straddle?

- A. Γ < 0, ν < 0, Θ > 0
- B. Γ > 0, ν > 0, Θ < 0
- C. Γ > 0, ν < 0, Θ > 0
- D. All zero

<details><summary>Solution</summary>

**B. Γ > 0, ν > 0, Θ < 0** — Long options own convexity (+Γ) and volatility (+ν) while paying daily time decay (−Θ).

</details>

### Q23 (CH11) — Why does the CBOE VIX formula weight OTM options by ΔK_i / K_i²?

- A. Because the second derivative of the variance-swap log contract (−ln K) is exactly 1/K²
- B. Because S&P 500 has 500 stocks
- C. To overweight high-strike calls
- D. An arbitrary empirical constant

<details><summary>Solution</summary>

**A. Because the second derivative of the variance-swap log contract (−ln K) is exactly 1/K²** — Static replication weights each strike by f''(K); for f(K) = −ln(K), f''(K) = 1/K².

</details>

### Q24 (CH11) — How does the VIX Calculator infer the forward price F from the option chain?

- A. From the highest-volume Put
- B. Via Put–Call parity at the strike K* minimizing |C(K*) − P(K*)|: F = K* + e^{rT}(C − P)
- C. From a 20-day SMA
- D. From last month's close

<details><summary>Solution</summary>

**B. Via Put–Call parity at the strike K* minimizing |C(K*) − P(K*)|: F = K* + e^{rT}(C − P)** — At the strike minimizing |C − P|, Put–Call parity directly recovers F = K* + e^{rT}(C − P) without needing dividend forecasts.

</details>
