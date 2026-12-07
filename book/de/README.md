# Quant Trading Academy — Deutsch (DE)

> Ein vollständiges viersprachiges (HU / EN / 中文 / DE) interaktives Lehrbuch und Markdown-Buch zu allen 17 Strategien und Quantamental-Projekten aus ngdgabi/quant-trading. Mit 12 Kapiteln, 12 eigenen SVG-Diagrammen, 12 Live-Canvas-Simulatoren, Python-Code, 40 Glossarbegriffen, 12 Kerntheoremen und 24 Quizfragen.

[HU](../hu/README.md) | [EN](../en/README.md) | [中文](../zh/README.md) | **DE** | [Interactive Web App](../../index.html) | [Book Hub](../README.md)

## Lehrplan — 4 Teile, 12 Kapitel (17 Strategien & Projekte)

### Teil I — Backtest-Architektur, Momentum-Oszillatoren & Kerzenfilterung (CH00–CH02)

- **[00. Grundlagen des Quantitativen Tradings, Backtesting-Architektur & Risikokennzahlen](ch00.md)** — Wie wird aus 50,75 % Trefferquote langfristiges Alpha? Reibungsfreie Backtest-Architektur, Datenquellen sowie die Mathematik von Sharpe, Sortino, Omega und Maximum Drawdown.
- **[01. Gleitende-Durchschnitt-Oszillatoren: MACD & Awesome Oscillator (Saucer)](ch01.md)** — Momentum-Trading 101: Konvergenz/Divergenz von schnellem und langsamem Durchschnitt, selbstverstärkende Marktdynamik und der direkte Sharpe/MDD-Vergleich von Awesome-Saucer vs. EW-MACD.
- **[02. Kerzen-Rauschfilterung & Umkehrpunkte: Heikin-Ashi & Shooting Star](ch02.md)** — Wie Japans 'Durchschnittskerze' (Heikin-Ashi) Marktrauschen rekursiv glättet — plus die exakten Ungleichungen für Shooting Star, Hammer, Inverted Hammer und Hanging Man.

### Teil II — Opening-Range-Ausbrüche, Parabolic SAR & Algorithmische Mustererkennung (CH03–CH05)

- **[03. Opening-Range-Breakout-Strategien: London Breakout & Dual Thrust](ch03.md)** — Zeitzonen-Informationsarbitrage im dezentralen 24h-FX-Markt (Tokio → London GMT 08:00) sowie Michael Chaleks klassisches asymmetrisches Dual-Thrust-Ausbruchssystem.
- **[04. Rekursive Trendfolge & Zustandsautomat: Parabolic SAR](ch04.md)** — J. Welles Wilders zeit- und preisbasierter Trailing-Stop: Extrempunkt (EP), Beschleunigungsfaktor (AF), Zwei-Kerzen-Clamping und exakte rekursive Trendwechsel-Logik.
- **[05. Algorithmische Mustererkennung: Bollinger-Bänder (W-Boden) & RSI (Schulter-Kopf-Schulter)](ch05.md)** — Das menschliche Auge erkennt W-Böden und Schulter-Kopf-Schulter sofort — wie erkennt der Algorithmus sie? Band-verankerte Strukturregeln, Volatilitäts-Squeezes und Mustererkennung direkt auf dem RSI.

### Teil III — Statistische Arbitrage, Petrowährungen & Konvexe Quantamental-Modelle (CH06–CH08)

- **[06. Statistische Arbitrage & Kointegration: Pair Trading (Engle–Granger)](ch06.md)** — Warum Korrelation täuscht und erst Kointegration trägt: Engle-Granger-Zweistufenverfahren (OLS-Hedge-Ratio + ADF-Test), Z-Score-Mean-Reversion und Risiko von Strukturbrüchen.
- **[07. Rohstoffwährungen, Kausalität & Regimewechsel: Oil Money & Ore Money](ch07.md)** — Bewegt Öl wirklich NOK, RUB, CAD und COP? Kritik an Scheinkorrelation & naivem Bootstrapping, K-Means-Regime-Clustering, R²-gefiltertes rollierendes OLS-Trading und Rohstoff-Kostenkurven.
- **[08. Agrar-Konvexoptimierung, Portfolio-Graphen & Weisheit der Vielen](ch08.md)** — Drei fortgeschrittene Quantamental-Projekte: Quadratische Programmierung für Agrarflächen (Smart Farmers), Markowitz vs. Korrelationsgraphen (Portfolio-Optimierung) sowie Dawid-Skene / Platt-Burges Analysten-Ensembles.

### Teil IV — Monte-Carlo-Kritik, Options-Straddle & Modellfreier VIX (CH09–CH11)

- **[09. Stochastische Kursmodellierung & Kartenhaus-Kritik: Monte-Carlo-Projekt](ch09.md)** — Geometrische Brownsche Bewegung (GBM) & Itô-Lemma — plus die empirische Widerlegung ('Kartenhaus'), warum Best-Fit-Pfadselektion out-of-sample versagt und wofür Monte Carlo wirklich dient.
- **[10. Event-getriebenes Volatilitäts-Trading: Options-Straddle & Griechen](ch10.md)** — Von starken Kurssprüngen profitieren ohne Richtungswette: Long- vs. Short-Straddle-Auszahlung, Break-even-Punkte, Delta/Gamma/Vega/Theta und quantamentale Strike-Wahl.
- **[11. Modellfreie implizite Volatilität: Der CBOE-VIX-Rechner](ch11.md)** — Vom stetigen Varianz-Swap per Taylor-Entwicklung und Riemann-Summe zur diskreten OTM-Optionsreihe: Put-Call-Paritäts-Forward F, 1/K²-Gewichtung, Doppel-Null-Abbruch und Rohstoff-VIX (Henry Hub).

## Anhänge (Glossar, Theoreme, Quiz)

- [Quant-Trading-Glossar (40 Kernbegriffe) & 12 Kerntheoreme, 6 Entlarvte Mythen & 20 Pioniere](glossary_theorems.md)
- [Meister-Quiz — 24 Diagnosefragen](mastery_quiz.md)
