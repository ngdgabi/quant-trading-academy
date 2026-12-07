# Quant Trading Academy — Magyar (HU)

> A ngdgabi/quant-trading repó teljes, 17 stratégiáját és projektjét feldolgozó, 4 nyelvű (HU / EN / 中文 / DE) tankönyv és interaktív webes laborplatform. 12 fejezet, 12 saját SVG ábra, 12 élő HTML5 Canvas szimulátor, Python implementációk, 40 fogalom, 12 kvantitatív alaptétel, 24 kvíz és teljes GitHub-kompatibilis Markdown könyvkiadás.

**HU** | [EN](../en/README.md) | [中文](../zh/README.md) | [DE](../de/README.md) | [Interactive Web App](../../index.html) | [Book Hub](../README.md)

## Tantervi térkép — 4 rész, 12 fejezet (17 stratégia & projekt)

### I. Rész — Backtest Architektúra, Momentum Oszcillátorok & Gyertyaszűrés (CH00–CH02)

- **[00. A kvantitatív kereskedés alapjai, backtest architektúra és kockázati mutatók](ch00.md)** — Hogyan válik 50,75%-os találati arányból több milliárdos él? A frictionless backtest architektúra, az adatforrások és a Sharpe-, Sortino-, Omega- és MDD-mutatók matematikája.
- **[01. Mozgóátlag-oszcillátorok: MACD és Awesome Oscillator (Saucer)](ch01.md)** — A kvantitatív kereskedés 101-es alapstratégiája: rövid és hosszú mozgóátlagok konvergenciája/divergenciája, önmegvalósító viselkedési hatás, és a gyorsabb Saucer-jelzés összevetése a klasszikus MACD-vel.
- **[02. Gyertyaszűrés és fordulópontok: Heikin-Ashi és Shooting Star](ch02.md)** — Hogyan simítja ki a japán „átlagos sáv” (Heikin-Ashi) az oldalazó zajt rekurzív OHLC-transzformációval, és hogyan formalizálható matematikailag a Shooting Star és 3 testvéralakzata?

### II. Rész — Nyitósáv-kitörések, Parabolic SAR & Algoritmikus Mintázatfelismerés (CH03–CH05)

- **[03. Nyitósáv-kitörési stratégiák: London Breakout és Dual Thrust](ch03.md)** — Időzónák közötti információs arbitrázs a 24 órás FX-piacon (Tokió → London nyitás GMT 08:00), valamint Michael Chalek klasszikus, aszimmetrikus Dual Thrust napon belüli kitörési rendszere.
- **[04. Rekurzív trendkövetés és állapotgép: Parabolic SAR](ch04.md)** — J. Welles Wilder legendás idő- és áralapú követő stopja: extrém pont (EP), gyorsulási tényező (AF), kétgyertyás korlátozás (clamping) és a rekurzív trendforduló pontos implementációja.
- **[05. Algoritmikus mintázatfelismerés: Bollinger-szalagok (W-alj) és RSI (Fej-váll)](ch05.md)** — Az emberi szemnek triviális a W-alj és a fej-váll alakzat — de hogyan kódoljuk le gépileg? Bollinger-intervallumok, volatilitás-szűkülés (Squeeze) és mintázatfelismerés közvetlenül az RSI oszcillátoron.

### III. Rész — Statisztikai Arbitrázs, Olajdevizák & Konvex Quantamental Modellek (CH06–CH08)

- **[06. Statisztikai arbitrázs és kointegráció: Pair Trading (Engle–Granger)](ch06.md)** — Miért nem elég a korreláció? A kointegráció mint „összeragadt párkapcsolat”, az Engle–Granger kétlépcsős teszt (OLS + ADF), z-score visszatérés az átlaghoz és a strukturális törés veszélye.
- **[07. Nyersanyag-devizák, kauzalitás és rezsimváltások: Oil Money & Ore Money](ch07.md)** — Valóban az olajár mozgatja a NOK, RUB, CAD és COP árfolyamát? A látszólagos korreláció kritikája, K-Means rezsim-szegmentáció, R²-szűrt gördülő OLS és a nyersanyag-költséggörbe.
- **[08. Konvex agrár-optimalizálás, gráfelméleti portfóliók és a tömeg bölcsessége](ch08.md)** — Három haladó quantamental kutatási projekt: malajziai növénytermesztés kvadratikus programozással (Smart Farmers), Markowitz vs. korrelációs gráf (Portfolio Optimization) és Dawid–Skene / Platt–Burges elemzői konszenzus (Wisdom of Crowds).

### IV. Rész — Monte Carlo Kritika, Opciós Straddle & Modellmentes VIX (CH09–CH11)

- **[09. Sztochasztikus árfolyam-modellezés és kártyavár-kritika: Monte Carlo Project](ch09.md)** — Geometriai Brown-mozgás (GBM) és Itô-lemma — és a repó híres empirikus cáfolata arról, miért „kártyavár” a Monte Carlo irány-előrejelzés (best-fit path túlillesztés), illetve mire való a Monte Carlo a valódi kvant pénzügyben.
- **[10. Eseményvezérelt volatilitás-kereskedés: Options Straddle és a Görögök](ch10.md)** — Hogyan profitáljunk a nagy kilengésből iránytipp nélkül? Long vs. Short Straddle V-alakú kifizetési görbe, fedezeti pontok, Delta/Gamma/Vega/Theta dinamika és quantamental kötési ár választás.
- **[11. Modellmentes implikált volatilitás: a CBOE VIX kalkulátor matematikája](ch11.md)** — Hogyan alakítunk folytonos log-kontraktus variancia-swapot diszkrét opciós sorozattá Taylor-sorral és Riemann-összeggel? Put–Call paritásos forward ár, 1/K² súlyozás, kétszeres zéró-kizárás és nyersanyag-VIX (Henry Hub földgáz).

## Függelékek (Fogalomtár, Alaptételek, Kvíz)

- [Kvantitatív Kereskedési Fogalomtár (40 alapfogalom) & 12 Kvantitatív Alaptétel, 6 Gyakori Tévhit & 20 Úttörő](glossary_theorems.md)
- [Mester Kvíz — 24 Ellenőrző Kérdés](mastery_quiz.md)
