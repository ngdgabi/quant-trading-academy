# Meister-Quiz — 24 Diagnosefragen

[HU](../hu/mastery_quiz.md) | [EN](../en/mastery_quiz.md) | [中文](../zh/mastery_quiz.md) | **DE** | [TOC](README.md)

> Zwei konzeptionelle & quantitative Fragen pro Kapitel mit sofortigem Feedback und ausführlichen Erklärungen.

### Q1 (CH0) — Welcher prozentuale Gewinn ist nötig, um einen −50-%-Drawdown vollständig aufzuholen?

- A. +50 %
- B. +75 %
- C. +100 %
- D. +150 %

<details><summary>Solution</summary>

**C. +100 %** — Von 100 auf 50 gefallen, muss sich das Kapital verdoppeln: d/(1−d) = +100 %.

</details>

### Q2 (CH0) — Wie unterscheidet sich das Sortino Ratio vom Sharpe Ratio?

- A. Misst nur Aufwärtsvolatilität
- B. Bestraft nur Abwärtsabweichungen unter einer Zielschwelle
- C. Ignoriert den risikofreien Zins
- D. Gilt nur für Optionen

<details><summary>Solution</summary>

**B. Bestraft nur Abwärtsabweichungen unter einer Zielschwelle** — Sortino verwendet nur die Abwärts-Semivolatilität und bestraft positive Ausreißer nicht.

</details>

### Q3 (CH1) — Auf welcher Preisreihe berechnet der Awesome Oscillator seine 5- und 34-Perioden-SMAs?

- A. Schlusskurs (Close)
- B. Eröffnungskurs (Open)
- C. Mittelpreis: (High + Low) / 2
- D. VWAP

<details><summary>Solution</summary>

**C. Mittelpreis: (High + Low) / 2** — AO nutzt SMA_5((H+L)/2) − SMA_34((H+L)/2) statt Schlusskursen.

</details>

### Q4 (CH1) — Was kennzeichnet ein Bullish-Saucer-Signal im Awesome Oscillator?

- A. AO < 0 weiter fallend
- B. Oberhalb von 0 ein Rücksetzer (AO[t-2] > AO[t-1]) gefolgt von einem Anstieg (AO[t] > AO[t-1])
- C. AO steigt über 70
- D. Schneller MA kreuzt unter Close

<details><summary>Solution</summary>

**B. Oberhalb von 0 ein Rücksetzer (AO[t-2] > AO[t-1]) gefolgt von einem Anstieg (AO[t] > AO[t-1])** — Der Bullish Saucer erkennt neue Aufwärtsdynamik oberhalb der Nulllinie.

</details>

### Q5 (CH2) — Was ist der gefährlichste Backtesting-Fehler bei Heikin-Ashi-Strategien?

- A. Zu lange Historie
- B. Abrechnung und PnL zu synthetischen HA_Close-Kursen statt echten Marktpreisen
- C. Fehlendes Volumen
- D. Logarithmische Skala

<details><summary>Solution</summary>

**B. Abrechnung und PnL zu synthetischen HA_Close-Kursen statt echten Marktpreisen** — HA_Close ist ein geglätteter Durchschnitt; Ausführungen müssen immer zu realen Kursen erfolgen.

</details>

### Q6 (CH2) — Welche Kerze zeigt langen oberen Docht und kleinen Körper am Ende eines ABWÄRTSTRENDS?

- A. Shooting Star
- B. Hanging Man
- C. Inverted Hammer
- D. Doji

<details><summary>Solution</summary>

**C. Inverted Hammer** — Der Inverted Hammer hat die Form eines Shooting Star, tritt aber am Ende eines Abwärtstrends auf.

</details>

### Q7 (CH3) — Welches kritische 1-Stunden-Fenster definiert die Spanne beim London Breakout (GMT)?

- A. GMT 00:00–00:59
- B. GMT 07:00–07:59
- C. GMT 12:00–12:59
- D. GMT 21:00–21:59

<details><summary>Solution</summary>

**B. GMT 07:00–07:59** — GMT 07:00–07:59 liegt unmittelbar vor dem London-Start um 08:00 GMT.

</details>

### Q8 (CH3) — Welche Ausrichtung entsteht bei Dual Thrust mit k₁ < k₂ (z. B. 0,3 vs. 0,7)?

- A. Bärische Präferenz
- B. Bullische Präferenz — engerer oberer Kaufschwelle
- C. Keine Trades
- D. Engerer fixer Stop-Loss

<details><summary>Solution</summary>

**B. Bullische Präferenz — engerer oberer Kaufschwelle** — Kleineres k₁ rückt Open + k₁·Range näher an den Eröffnungskurs.

</details>

### Q9 (CH4) — Was geschieht beim Parabolic SAR, wenn der Kurs im Aufwärtstrend unter den SAR fällt?

- A. AF verdoppelt sich
- B. Trend kippt auf Abwärts, neuer SAR springt auf das vorherige EP und AF startet wieder bei 0,02
- C. SAR wird 0
- D. SAR bleibt unverändert

<details><summary>Solution</summary>

**B. Trend kippt auf Abwärts, neuer SAR springt auf das vorherige EP und AF startet wieder bei 0,02** — Beim Wechsel wird SAR auf das alte EP gesetzt und AF auf 0,02 zurückgesetzt.

</details>

### Q10 (CH4) — Wozu dient das Zwei-Kerzen-Clamping beim steigenden Parabolic SAR?

- A. Verhindern, dass der SAR über min(Low_{t-1}, Low_{t-2}) steigt und sich selbst auslöst
- B. SAR über Close halten
- C. EP eliminieren
- D. AF auf 1,0 erhöhen

<details><summary>Solution</summary>

**A. Verhindern, dass der SAR über min(Low_{t-1}, Low_{t-2}) steigt und sich selbst auslöst** — Clamping hält den beschleunigenden Stop strikt unter den jüngsten Tiefs.

</details>

### Q11 (CH5) — Was bestätigt beim Bollinger-W-Boden am zweiten Tief nachlassenden Verkaufsdruck?

- A. Zweites Tief fällt weit unter das untere Band
- B. Zweites Tief bleibt OBERHALB des unteren Bollinger-Bandes
- C. Oberes Band verschwindet
- D. Standardabweichung wird negativ

<details><summary>Solution</summary>

**B. Zweites Tief bleibt OBERHALB des unteren Bollinger-Bandes** — Tief 1 liegt außerhalb, Tief 2 innerhalb des unteren Bandes — ein klares Zeichen für nachlassenden Druck.

</details>

### Q12 (CH5) — Wie unterscheidet sich Strategie #10 (RSI-Muster) von #9 (Bollinger-Muster)?

- A. RSI erkennt Schulter-Kopf-Schulter direkt auf der RSI-Kurve statt auf dem Kursverlauf
- B. RSI braucht keine Historie
- C. Bollinger nutzt keine Varianz
- D. Kein Unterschied

<details><summary>Solution</summary>

**A. RSI erkennt Schulter-Kopf-Schulter direkt auf der RSI-Kurve statt auf dem Kursverlauf** — Mustererkennung direkt im normierten RSI-Raum macht Momentum-Erschöpfung sichtbar.

</details>

### Q13 (CH6) — Was ist Schritt 2 des Engle-Granger-Kointegrationstests?

- A. K-Means-Clustering
- B. Augmented-Dickey-Fuller-Einheitswurzeltest (ADF) auf den OLS-Residuen ε_t
- C. Black-Scholes-Bewertung
- D. Heikin-Ashi-Glättung

<details><summary>Solution</summary>

**B. Augmented-Dickey-Fuller-Einheitswurzeltest (ADF) auf den OLS-Residuen ε_t** — Kointegration besteht nur, wenn der ADF-Test für die OLS-Residuen Stationarität bestätigt.

</details>

### Q14 (CH6) — Welche Position eröffnet Pair Trading, wenn z_t über +2σ steigt?

- A. Long Y und Long X
- B. Short Y (teuer) und Long β·X (günstig)
- C. Long Y und Short β·X
- D. Auf +10σ warten

<details><summary>Solution</summary>

**B. Short Y (teuer) und Long β·X (günstig)** — Bei z_t > +2σ ist Y relativ zu teuer: Short Y und Long β·X.

</details>

### Q15 (CH7) — Welches statistische Gate verhindert im Oil-Money-Backtest Trades bei zerbrochener Öl-FX-Kopplung?

- A. Rollierendes OLS-Bestimmtheitsmaß: R² > 0,70
- B. RSI > 80
- C. VIX < 10
- D. Nur Freitags-Filter

<details><summary>Solution</summary>

**A. Rollierendes OLS-Bestimmtheitsmaß: R² > 0,70** — Signale werden nur bei R² > 0,70 aktiviert, ergänzt durch 10-Tage-Zeitstopp und Kursstopp.

</details>

### Q16 (CH7) — Warum nutzt das Oil-Money-Projekt K-Means-Clustering (Elbow & Silhouette)?

- A. Deep-Learning-Prognose
- B. Trennung struktureller Makro-Regime (z. B. vor 2016 vs. nach 2017)
- C. Optionsbewertung
- D. Gebührenschätzung

<details><summary>Solution</summary>

**B. Trennung struktureller Makro-Regime (z. B. vor 2016 vs. nach 2017)** — Eine einzelne Regression vermischt inkompatible Regime; K-Means trennt Strukturbrüche sauber.

</details>

### Q17 (CH8) — Welche Optimierungsklasse löst das Smart-Farmers-Projekt für die Anbauplanung?

- A. Konvexe Quadratische Programmierung (QP) unter Flächenrestriktionen
- B. Handlungsreisendenproblem
- C. Genetischer Algorithmus
- D. Fourier-Transformation

<details><summary>Solution</summary>

**A. Konvexe Quadratische Programmierung (QP) unter Flächenrestriktionen** — Lineare Nachfrage ergibt quadratischen Erlös — ein global lösbares konvexes QP.

</details>

### Q18 (CH8) — Wie wandelt das Portfolio-Graph-Projekt die Korrelation ρ_{ij} in eine metrische Distanz um?

- A. d = 1 / ρ_{ij}
- B. d = √(2(1 − ρ_{ij}))
- C. d = ρ_{ij}²
- D. d = ln(ρ_{ij})

<details><summary>Solution</summary>

**B. d = √(2(1 − ρ_{ij}))** — Mantegnas d = √(2(1 − ρ)) erfüllt alle Metrik-Axiome für Minimum Spanning Trees.

</details>

### Q19 (CH9) — Warum enthält der exakte diskrete GBM-Schritt den Term −½σ² im Drift?

- A. Itô-Lemma-Konvexitätskorrektur zweiter Ordnung wegen (dW)² = dt
- B. Gebührenabzug
- C. Schaltjahrkorrektur
- D. Druckfehler

<details><summary>Solution</summary>

**A. Itô-Lemma-Konvexitätskorrektur zweiter Ordnung wegen (dW)² = dt** — Die zweite Ableitung von ln(S) liefert über das Itô-Lemma exakt −½σ²dt.

</details>

### Q20 (CH9) — Was war das zentrale empirische Ergebnis des Monte-Carlo-Projekts zur Kursrichtungsprognose?

- A. Über 90 % Trefferquote ab 1.000 Pfaden
- B. Best-Fit-Pfadselektion liefert out-of-sample nur ~50 % (Münzwurf) — ein 'Kartenhaus'
- C. Funktioniert nur bei Tech-Aktien
- D. Höheres σ verbessert die Prognose

<details><summary>Solution</summary>

**B. Best-Fit-Pfadselektion liefert out-of-sample nur ~50 % (Münzwurf) — ein 'Kartenhaus'** — Unabhängige Brownsche Schocks verhindern prädiktive Kraft historischer Pfad-Matches.

</details>

### Q21 (CH10) — Ein Long Straddle bei K = 100 kostet Call = 6 und Put = 5. Wann entsteht bei Verfall Gewinn?

- A. Zwischen 94 und 105
- B. Unter 89 oder über 111
- C. Nur bei 100
- D. Unter 95 oder über 106

<details><summary>Solution</summary>

**B. Unter 89 oder über 111** — Gesamtprämie = 11 ⇒ Break-even-Punkte bei 89 und 111.

</details>

### Q22 (CH10) — Welche Vorzeichen haben Gamma (Γ), Vega (ν) und Theta (Θ) eines ATM Long Straddle?

- A. Γ < 0, ν < 0, Θ > 0
- B. Γ > 0, ν > 0, Θ < 0
- C. Γ > 0, ν < 0, Θ > 0
- D. Alle null

<details><summary>Solution</summary>

**B. Γ > 0, ν > 0, Θ < 0** — Long-Optionen besitzen +Γ und +ν und bezahlen dafür mit −Θ (Zeitwertverlust).

</details>

### Q23 (CH11) — Warum gewichtet die CBOE-VIX-Formel OTM-Optionen mit ΔK_i / K_i²?

- A. Weil die zweite Ableitung des Log-Kontrakts (−ln K) exakt 1/K² beträgt
- B. Wegen der 500 Aktien im S&P 500
- C. Um hohe Calls zu bevorzugen
- D. Willkürliche Konstante

<details><summary>Solution</summary>

**A. Weil die zweite Ableitung des Log-Kontrakts (−ln K) exakt 1/K² beträgt** — Statische Replikation gewichtet mit f''(K) = (−ln K)'' = 1/K².

</details>

### Q24 (CH11) — Wie bestimmt der VIX-Rechner den Forward-Kurs F aus der Optionskette?

- A. Aus dem meistgehandelten Put
- B. Per Put-Call-Parität beim Strike K* mit minimalem |C − P|: F = K* + e^{rT}(C − P)
- C. Aus dem 20-Tage-SMA
- D. Aus dem Vormonatsschluss

<details><summary>Solution</summary>

**B. Per Put-Call-Parität beim Strike K* mit minimalem |C − P|: F = K* + e^{rT}(C − P)** — Beim Strike mit minimalem |C − P| liefert die Put-Call-Parität direkt F ohne Dividendenannahmen.

</details>
