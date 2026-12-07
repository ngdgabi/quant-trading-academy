# Quant-Trading-Glossar (40 Kernbegriffe) & 12 Kerntheoreme, 6 Entlarvte Mythen & 20 Pioniere

[HU](../hu/glossary_theorems.md) | [EN](../en/glossary_theorems.md) | [中文](../zh/glossary_theorems.md) | **DE** | [TOC](README.md)

## Quant-Trading-Glossar (40 Kernbegriffe)

| Term | Formula | Definition | Typische Falle | Chapter |
| --- | --- | --- | --- | --- |
| **Sharpe Ratio** | `SR = (R_p − R_f) / σ_p` | Überrendite pro Einheit Gesamtvolatilität. | Bestraft Aufwärtssprünge genauso wie Crashs und unterschätzt Fat-Tail-Risiken. | [CH00](ch00.md) |
| **Sortino Ratio** | `Sortino = (R_p − R_f) / σ_downside` | Überrendite bezogen ausschließlich auf die Abwärts-Semivolatilität. | Bei wenigen Verlusttagen in kurzen Backtests wird die Abwärtsstreuung stark unterschätzt. | [CH00](ch00.md) |
| **Omega Ratio** | `Ω(τ) = ∑ max(r_t − τ, 0) / ∑ max(τ − r_t, 0)` | Verhältnis der Gewinne oberhalb von τ zu Verlusten unterhalb von τ inkl. höherer Momente. | Omega-Werte sind nur bei identischer Schwelle τ vergleichbar. | [CH00](ch00.md) |
| **Maximum Drawdown (MDD)** | `MDD = min_t (V_t − max_{s≤t} V_s) / max_{s≤t} V_s` | Größter prozentualer Rückgang vom Höchststand bis zum Tiefpunkt. | Nach −50 % Drawdown sind +100 % Gewinn nötig, um wieder den Ausgangswert zu erreichen. | [CH00](ch00.md) |
| **Reibungsfreie Annahme** | `Slippage = 0,  Commission = 0,  Spread = 0` | Idealisierte Backtest-Annahme ohne Spread, Gebühren, Slippage und Markt-Impact. | Bei hohem Umschlag vernichten reale Transaktionskosten scheinbares Alpha rasch. | [CH00](ch00.md) |
| **MACD-Oszillator** | `MACD_t = EMA_{12}(C_t) − EMA_{26}(C_t)` | Differenz zwischen schnellem und langsamem Durchschnitt als Momentum-Maß. | In Seitwärtsmärkten führt die Verzögerung zu häufigen Fehlsignalen (Whipsaws). | [CH01](ch01.md) |
| **Awesome Oscillator (AO)** | `AO_t = SMA_5((H+L)/2) − SMA_{34}((H+L)/2)` | Bill Williams' 5/34-Mittelpreis-Oszillator für Saucer- und Twin-Peaks-Signale. | Schnellere Saucer-Signale garantieren kein besseres Sharpe Ratio als langsamer MACD. | [CH01](ch01.md) |
| **Saucer-Signal** | `AO_t > 0 ∧ AO_{t-2} > AO_{t-1} > 0 ∧ AO_t > AO_{t-1}` | Drei-Kerzen-Momentum-Wiederbeschleunigung im AO ober- oder unterhalb der Nulllinie. | Nahe der Nulllinie gebildete Saucer kippen oft schnell in ein Gegensignal. | [CH01](ch01.md) |
| **Heikin-Ashi-Kerze** | `HA_C = (O+H+L+C)/4,  HA_O_t = (HA_O_{t-1}+HA_C_{t-1})/2` | Rekursiv geglättete Kerzendarstellung zur Rauschunterdrückung in Trends. | Niemals zu synthetischen HA-Kursen abrechnen — Trades erfolgen immer zum echten Marktpreis! | [CH02](ch02.md) |
| **Shooting Star & Hammer-Familie** | `UpperWick ≥ 2·|O − C|,  LowerWick ≤ 0.2·|O − C|` | Einzelkerzen-Umkehrmuster mit langem Docht und kleinem Körper, abhängig vom Vortrend. | Strenge Lehrbuchbedingungen treten selten auf; maßvolle Lockerung ist nötig. | [CH02](ch02.md) |
| **London Breakout** | `Upper = max(H_{07:00..07:59}),  Lower = min(L_{07:00..07:59})` | Intraday-FX-Ausbruch auf Basis der Vorbörsen-Stunde GMT 07:00–07:59 vor London-Start. | Sommerzeit (BST vs. GMT) verschiebt den London-Start um 1 Stunde. | [CH03](ch03.md) |
| **Dual Thrust** | `R = max(HH − LC, HC − LL);  U = O + k₁R,  L = O − k₂R` | Asymmetrischer N-Tage-Ausbruch mit Intraday-Umkehr und EOD-Glattstellung. | Grid-Search über k₁ und k₂ auf nur einem Asset führt schnell zu Overfitting. | [CH03](ch03.md) |
| **EOD-Glattstellung** | `Position(T_close) = 0` | Schließen aller Positionen vor Handelsschluss zur Vermeidung von Overnight-Gap-Risiko. | Vermeidet Overnight-Gaps, erhöht jedoch Handelskosten in mehrtägigen Trends. | [CH03](ch03.md) |
| **Parabolic SAR** | `SAR_{t+1} = SAR_t + AF_t · (EP_t − SAR_t)` | Welles Wilders rekursiver, parabolisch beschleunigender Trailing-Stop-Indikator. | Ohne Zwei-Kerzen-Clamping entstehen bei normalen Rücksetzern vorzeitige Fehlsignale. | [CH04](ch04.md) |
| **Beschleunigungsfaktor (AF) & Extrempunkt (EP)** | `AF ∈ [0.02, 0.20],  ΔAF = +0.02 per new EP` | EP speichert das aktuelle Trendextrem; jedes neue EP erhöht AF und zieht den Stop enger. | Zu hohes AF_max zieht den Stop zu eng und wirft Trader vorzeitig aus dem Trend. | [CH04](ch04.md) |
| **Bollinger-Bänder** | `Upper/Lower = SMA_{20} ± 2·σ_{20}` | Adaptiver Volatilitätskanal um einen Durchschnitt für Squeezes und Ausbrüche. | Das Berühren des oberen Bandes ist kein automatisches Verkaufssignal ('Walking the Band'). | [CH05](ch05.md) |
| **Bollinger Squeeze & W-Boden** | `BandWidth_t = (Upper_t − Lower_t) / Mid_t` | Bandverengung kündigt Volatilität an; beim W-Boden bleibt das zweite Tief über dem unteren Band. | Ein Squeeze prognostiziert steigende Volatilität, nicht die Richtung. | [CH05](ch05.md) |
| **Relative Strength Index (RSI)** | `RSI = 100 − 100 / (1 + AvgGain_{14} / AvgLoss_{14})` | Auf [0, 100] normierter Momentum-Oszillator aus geglätteten Gewinnen und Verlusten. | In starken Bullenmärkten bleibt der RSI lange über 70 — blindes Shorten ist gefährlich. | [CH05](ch05.md) |
| **RSI Schulter-Kopf-Schulter** | `Peak(L) < Peak(Head) > Peak(R),  Neckline break` | Strukturelle Extremwert-Mustererkennung direkt auf der normierten RSI-Zeitreihe. | Die Erkennung lokaler Gipfel mit zukünftigen Kerzen erzeugt Look-Ahead-Bias! | [CH05](ch05.md) |
| **Look-Ahead-Bias** | `Signal_t uses info from s > t (INVALID)` | Versehentliche Nutzung zukünftiger Daten (z. B. Gesamtstichproben-Std) bei historischen Signalen. | Standardisierung mit Gesamt-μ und -σ leakt Zukunftswissen — stets rollierende Fenster nutzen! | [CH05](ch05.md) |
| **Kointegration** | `Y_t, X_t ~ I(1)  ∧  ε_t = Y_t − α − βX_t ~ I(0)` | Langfristiges Gleichgewicht zweier I(1)-Reihen mit stationärem Spread I(0). | Hohe Korrelation bedeutet keine Kointegration — korrelierte Kurse können dauerhaft auseinanderdriften. | [CH06](ch06.md) |
| **Engle-Granger-Zweistufentest** | `1) OLS: Y = α + βX + ε    2) ADF test on ε̂_t` | Zweistufenverfahren aus OLS-Schätzung des Hedge-Ratios und ADF-Test der Residuen. | OLS ist asymmetrisch (Y auf X ≠ X auf Y); für mehr als 2 Assets dient der Johansen-Test. | [CH06](ch06.md) |
| **Augmented-Dickey-Fuller-Test (ADF)** | `Δε_t = γ ε_{t-1} + ∑ δ_j Δε_{t-j} + u_t   (H₀: γ = 0)` | Einheitswurzeltest; Ablehnung von H₀ (p < 0,05) spricht für Stationarität. | Für geschätzte OLS-Residuen gelten strengere kritische Werte als in der Standard-ADF-Tabelle. | [CH06](ch06.md) |
| **Z-Score (Standardisierter Spread)** | `z_t = (ε_t − μ_ε) / σ_ε` | Misst die Abweichung des Spreads vom Mittelwert in Standardabweichungen. | Extreme Z-Scores (|z| > 4) deuten oft auf einen Strukturbruch statt auf ein Schnäppchen hin! | [CH06](ch06.md) |
| **Petrowährung** | `FX_t = α + β · Crude_t + ε_t   (R² > 0.70)` | Währung großer Ölexporteure (NOK, CAD, RUB, COP), beeinflusst von regionalen Ölpreisen. | Sanktionen, Zinswenden oder Pipeline-Engpässe können die Öl-FX-Kopplung abrupt brechen. | [CH07](ch07.md) |
| **K-Means-Regime-Clustering** | `min ∑_{k=1}^K ∑_{x ∈ C_k} ‖x − μ_k‖₂²` | Unüberwachtes Clustering (Elbow/Silhouette) zur Trennung makroökonomischer Regime. | K-Means setzt kugelförmige Cluster voraus und ignoriert die Zeitreihenfolge. | [CH07](ch07.md) |
| **Rohstoff-Kostenkurve** | `Price_floor ≈ Marginal Producer Cost (90th pct)` | Globale Förderer sortiert nach Grenzkosten vs. kumulierte Menge als fundamentaler Preisboden. | Kurzfristig können Kurse wegen Stilllegungskosten unter die Grenzkosten fallen. | [CH07](ch07.md) |
| **Konvexe Quadratische Programmierung (QP)** | `min ½ xᵀPx + qᵀx   s.t.  Gx ≤ h, Ax = b  (P ≽ 0)` | Optimierung einer konvexen quadratischen Zielfunktion unter linearen Nebenbedingungen. | Ist P nicht positiv semidefinit, geht die globale Optimalität verloren. | [CH08](ch08.md) |
| **Korrelationsgraph & MST-Portfolio** | `d_{ij} = √(2(1 − ρ_{ij})) ∈ [0, 2]` | Abbildung von Korrelationen in einen Distanzgraphen und MST zur Wahl peripherer Diversifizierer. | In systemischen Krisen streben Korrelationen gegen 1 und verkürzen alle Graph-Distanzen. | [CH08](ch08.md) |
| **Dawid-Skene & Platt-Burges Ensemble** | `P(y_i | {r_{ij}}) ∝ π_k ∏_j θ_{j, k, r_{ij}}` | Probabilistische Konsensmodelle, die individuelle Analystenfehler per EM herausrechnen. | Ensemble-Verfahren entfernen individuelles Rauschen, aber kein korreliertes Herdenverhalten. | [CH08](ch08.md) |
| **Geometrische Brownsche Bewegung (GBM)** | `dS_t = μ S_t dt + σ S_t dW_t` | Zeitstetiger stochastischer Prozess mit log-normalen Renditen und strikt positiven Kursen. | GBM ignoriert Overnight-Gaps, Volatilitätscluster und Fat-Tail-Crashs. | [CH09](ch09.md) |
| **Itô-Driftkorrektur (−½σ²)** | `d(ln S_t) = (μ − ½σ²)dt + σ dW_t` | Volatilitäts-Drag zwischen arithmetischer Rendite μ und geometrischem Wachstum μ − ½σ². | Fehlt −½σ², überschätzen Monte-Carlo-Simulationen den Mediankurs systematisch. | [CH09](ch09.md) |
| **Monte-Carlo-Pfad-Overfitting** | `argmin_k ‖S_train − S^(k)_train‖₂  ⇒  P(Dir_test) ≈ 50%` | Trugschluss, den historisch bestpassenden Zufallspfad zur Zukunftsprognose zu nutzen. | Mehr Pfade verbessern nur den Trainings-Fit — out-of-sample bleibt es bei 50 %. | [CH09](ch09.md) |
| **Long / Short Straddle** | `Payoff_Long = |S_T − K| − (C₀ + P₀)` | Gleichzeitiger Kauf (Long Vol) oder Verkauf (Short Vol) von Call und Put mit gleichem K und T. | Vor Events ist IV teuer: Bei zu kleinem Kursprung vernichtet IV-Crush den Gewinn. | [CH10](ch10.md) |
| **Options-Griechen (Δ, Γ, ν, Θ)** | `Δ=∂V/∂S,  Γ=∂²V/∂S²,  ν=∂V/∂σ,  Θ=∂V/∂t` | Sensitivitäten bezüglich Kurs (Δ), Konvexität (Γ), Volatilität (ν) und Zeitwertverlust (Θ). | Griechen gelten nur lokal — große Sprünge sprengen Delta-Neutralität über Gamma sofort. | [CH10](ch10.md) |
| **Impliziter Volatilitäts-Crush** | `ΔV_vega ≈ ν · (σ_post − σ_pre) < 0` | Abrupter Einbruch der impliziten Volatilität unmittelbar nach Auflösung eines Events. | Selbst bei richtiger Richtung kann IV-Crush den Delta-Gewinn eines gekauften Optionsscheins übersteigen. | [CH10](ch10.md) |
| **Modellfreier VIX-Index** | `σ² = (2/T)∑(ΔK_i/K_i²)e^{rT}Q(K_i) − (1/T)(F/K₀−1)²` | CBOEs 30-Tage-Volatilitätsindex aus einer 1/K²-gewichteten OTM-Optionsreihe. | Spot-VIX ist nicht direkt handelbar; VIX-Futures leiden oft unter starkem Contango-Rollverlust. | [CH11](ch11.md) |
| **Put-Call-Parität & Forward-Preis (F)** | `F = K* + e^{rT} · (C(K*) − P(K*))` | Arbitragefreie Identität für europäische Optionen zur Herleitung des Forward-Kurses F. | Bei amerikanischen Optionen bricht vorzeitige Ausübung die exakte Parität. | [CH11](ch11.md) |
| **Varianz-Swap & Log-Kontrakt** | `E[σ²] = (2/T) · E[ (S_T − F)/F − ln(S_T / F) ]` | Derivat auf realisierte Varianz, statisch repliziert durch ein 1/K²-gewichtetes OTM-Optionsintegral. | Bei Preissprüngen entsteht ein kubischer Schiefe-Fehler in der statischen Replikation. | [CH11](ch11.md) |
| **Doppel-Null-Abbruchregel** | `Stop OTM scan when Q(K_j) = 0 ∧ Q(K_{j+1}) = 0` | Offizielle CBOE-Regel: Nach zwei aufeinanderfolgenden Null-Quotes werden fernere Strikes ignoriert. | Ohne diese Regel verzerren illiquide tiefe OTM-Quotes das 1/K²-Integral. | [CH11](ch11.md) |

## 12 Kerntheoreme & Formeln — Säulen des Quant-Tradings

### QT-01 (Backtest • CH00)
**Grundgesetz des aktiven Managements: IR ≈ IC · √N — ein kleiner konsistenter Vorteil skaliert mit √N.**

> Erklärt Mercer & Berlekamps Prinzip: Breite unabhängige Diversifikation macht aus 51 % Trefferquote Top-Sharpe.

### QT-02 (Metrics • CH00)
**Drawdown-Asymmetrie: Um einen Verlust d aufzuholen, ist ein Gewinn von d / (1 − d) erforderlich.**

> Kapitalerhalt wirkt nichtlinear — tiefe Drawdowns zu vermeiden schlägt kurzfristige Renditejagd.

### QT-03 (Momentum • CH01)
**Glättungs-Lag-Trade-off: Ein N-Perioden-SMA besitzt eine Phasenverzögerung von ca. (N − 1)/2 Kerzen.**

> Awesome-Saucer verkürzt den Lag gegenüber MACD, erhöht aber das Rauschen — nur Benchmarks entscheiden.

### QT-04 (Candles • CH02)
**Heikin-Ashi-Filteräquivalenz: Die HA_Open-Rekursion entspricht einem EMA (α = 0,5) der OHLC-Mittel.**

> Erklärt sowohl die sauberen Trendserien als auch die Notwendigkeit harter Stop-Losses.

### QT-05 (Breakout • CH03)
**Opening-Range-Skalierung: Vorbörsen-Spannen passen Ausbruchsschwellen dynamisch an die aktuelle Volatilität an.**

> Fixe Punktschwellen versagen bei Regimewechseln; Range-skalierte Trigger passen sich automatisch an.

### QT-06 (Trailing • CH04)
**Parabolic-SAR-Konvergenz: Stagniert der Trend, schrumpft der Abstand geometrisch mit (1 − AF)^t.**

> SAR kombiniert Preis- und Zeitstopp und beendet stagnierende Trades automatisch.

### QT-07 (StatArb • CH06)
**Engle-Granger-Repräsentationstheorem (1987): Zwei I(1)-Reihen sind genau dann kointegriert, wenn ein Fehlerkorrekturmodell (ECM) existiert.**

> Liefert die mathematische Basis für Pair Trading: eine rückstellende Federkraft im Spread.

### QT-08 (Macro • CH07)
**Granger-Newbold-Scheinregression (1974): OLS zwischen zwei unabhängigen Random Walks liefert oft scheinbar hohes R²!**

> Deshalb verwirft das Oil-Money-Projekt naive Korrelations-Schlagzeilen und prüft Regime & Residuen.

### QT-09 (Optimization • CH08)
**Globale Optimalität konvexer Probleme: Auf konvexem zulässigem Bereich ist jedes lokale Optimum eines konvexen QP global optimal.**

> Macht Smart-Farmers-QP und Markowitz-Optimierung schnell, eindeutig und reproduzierbar.

### QT-10 (Stochastics • CH09)
**Unabhängige Zuwächse der Brownschen Bewegung: W_s − W_t ist strikt unabhängig von der gesamten Historie F_t.**

> Beweist mathematisch, warum Best-Fit-Monte-Carlo-Pfade out-of-sample nur Münzwurf-Qualität haben.

### QT-11 (Options • CH10)
**Gamma-Theta-Trade-off (Black-Scholes-PDE): Bei Delta-Neutralität gilt Θ + ½σ²S²Γ ≈ rV — Konvexität kostet Zeitwert.**

> Ein Long Straddle gewinnt genau dann, wenn die realisierte Volatilität die bezahlte implizite Volatilität schlägt.

### QT-12 (Volatility • CH11)
**Carr-Madan-Replikationstheorem (1999): Jedes glatte Payoff f(S_T) lässt sich mit Gewichten f''(K) über OTM-Optionen replizieren — für −ln(K) ergibt sich exakt 1/K² im VIX!**

> Die zweite Ableitung von −ln(K) ist exakt +1/K² — deshalb funktioniert der VIX völlig modellfrei.

## 6 Häufige Quant-Mythen & Backtest-Fallen

### MYTH #1 • CH09: „Monte-Carlo-Simulationen prognostizieren die Kursrichtung, wenn man nur genügend Pfade (z. B. 10.000) simuliert.“
**WIDERLEGT:** `Monte Carlo backtest.py` zeigt ~50 % Out-of-Sample-Trefferquote wegen unabhängiger Zuwächse. Monte Carlo gehört in Optionsbewertung und Risikoanalyse (VaR), nicht in Richtungsprognosen.

### MYTH #2 • CH06 & CH07: „Bei über 0,90 Korrelation zwischen zwei Assets funktioniert Pair Trading garantiert.“
**WIDERLEGT:** Korrelation ≠ Kointegration ≠ Kausalität! Erst ein stationärer Spread (Engle-Granger + ADF) ermöglicht Mean-Reversion-Trading.

### MYTH #3 • CH00: „Wenn ein Python-Backtest Sharpe 3,5 und +80 % p.a. zeigt, ist die Strategie reif für Echtgeld.“
**WIDERLEGT:** Zu gute Backtests verbergen fast immer vier Fehler: fehlende Kosten/Slippage, Look-Ahead-Bias, synthetische Ausführungskurse oder Overfitting.

### MYTH #4 • CH05: „RSI > 70 oder das Berühren des oberen Bollinger-Bandes ist immer ein sofortiges Verkaufssignal.“
**WIDERLEGT:** Starke Trends laufen wochenlang am oberen Band entlang ('Walking the Band'). Strukturelle Muster schlagen naive Schwellenwerte.

### MYTH #5 • CH10: „Das größte Risiko eines Long Straddle ist ein Börsencrash.“
**WIDERLEGT:** Genau umgekehrt! Ein Crash bringt hohen Put-Gewinn. Die wahren Feinde sind Stagnation (Theta) und IV-Crush.

### MYTH #6 • CH07: „Einfaches i.i.d.-Bootstrapping liefert valide p-Werte für finanzielle Zeitreihen.“
**WIDERLEGT:** Wie Oil Money betont, zerstört zufälliges Mischen die Autokorrelation! Zeitreihen erfordern Block-Bootstrapping oder Newey-West-HAC-Tests.

## Pioniere des Quantitativen Handels

| Pionier | Gebiet | Meilenstein | Bedeutung im Quant-Trading |
| --- | --- | --- | --- |
| **Jim Simons & Robert Mercer** | Quant Hedge Funds | *Renaissance Technologies / Medallion Fund (1988–)* | Bewiesen die Macht eines 50,75-%-Vorteils bei hoher Handelsbreite. |
| **Elwyn Berlekamp** | Information & Game Theory | *Combinatorial Game Theory & Axcom Trading (1989)* | Formulierte das Verhältnis von Handelsfrequenz und benötigtem Edge. |
| **William F. Sharpe** | Portfolio Metrics | *Sharpe Ratio & CAPM (1966, Nobel 1990)* | Standardisierte die risikoadjustierte Performance-Messung. |
| **Frank Sortino & Con Keating** | Downside Risk | *Sortino Ratio & Omega Ratio (1994 / 2002)* | Ersetzten symmetrische Varianz durch Abwärtsrisiko und Omega. |
| **Gerald Appel** | Technical Momentum | *MACD Oscillator (1979)* | Erfinder des MACD-Oszillators. |
| **Bill Williams** | Technical Momentum | *Awesome Oscillator & Chaos Trading (1995)* | Entwickelte den Awesome Oscillator und Saucer-Signale. |
| **Munehisa Homma** | Candlesticks | *Japanese Candlestick Charting (1755, Dojima Rice)* | Pionier der japanischen Kerzenanalyse im Reishandel von Osaka. |
| **Michael Chalek** | Breakout Systems | *Dual Thrust Trading Algorithm (1980s)* | Entwickler des klassischen Dual-Thrust-Ausbruchssystems. |
| **J. Welles Wilder Jr.** | Technical Systems | *New Concepts in Technical Trading Systems (1978)* | Erfand Parabolic SAR, RSI, ATR und ADX in einem einzigen Werk. |
| **John Bollinger** | Volatility Bands | *Bollinger on Bollinger Bands (1983 / 2001)* | Schuf adaptive Standardabweichungs-Bänder und W-Boden-Regeln. |
| **Robert F. Engle** | Econometrics | *ARCH & Cointegration (1987, Nobel 2003)* | Mitbegründer von Kointegration und ARCH-Modellen (Nobelpreis 2003). |
| **Clive W. J. Granger** | Econometrics | *Cointegration & Spurious Regression (Nobel 2003)* | Entlarvte Scheinregressionen und begründete Kointegration. |
| **David Dickey & Wayne Fuller** | Time Series | *Dickey–Fuller Unit Root Test (1979)* | Entwickelten den Standard-Einheitswurzeltest (ADF) für Spreads. |
| **Harry Markowitz** | Portfolio Theory | *Portfolio Selection (1952, Nobel 1990)* | Begründer der Modernen Portfoliotheorie (MPT). |
| **Rosario N. Mantegna** | Econophysics | *Hierarchical Structure in Financial Markets (1999)* | Führte Korrelationsdistanz √(2(1−ρ)) und Finanz-MSTs ein. |
| **A. P. Dawid & A. M. Skene** | Ensemble Learning | *Maximum Likelihood Observer Error Rates (1979)* | Entwickelten das EM-Modell zur Bereinigung von Analysten-Schätzungen. |
| **David Ricardo** | Economics | *Comparative Advantage (1817)* | Komparativer Vorteil erklärt globale Agrarpreisbildung in Smart Farmers. |
| **Kiyosi Itô** | Stochastic Calculus | *Itô's Lemma (1944)* | Begründer der stochastischen Analysis hinter GBM und Options-PDEs. |
| **Fischer Black, Myron Scholes & Robert Merton** | Options Pricing | *Black–Scholes–Merton Model (1973, Nobel 1997)* | Leiteten Optionsbewertung, Delta-Hedging und die Griechen her. |
| **Kresimir Demeterfi, Emanuel Derman & Peter Carr** | Volatility Derivatives | *Variance Swaps & Static Replication (1999)* | Bewiesen die 1/K²-Replikation von Varianz-Swaps — Grundlage des modernen VIX. |
