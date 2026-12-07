# Mester Kvíz — 24 Ellenőrző Kérdés

**HU** | [EN](../en/mastery_quiz.md) | [中文](../zh/mastery_quiz.md) | [DE](../de/mastery_quiz.md) | [TOC](README.md)

> Minden fejezethez 2 elméleti és gyakorlati kvant feladat tartozik azonnali visszajelzéssel és részletes magyarázattal.

### Q1 (CH0) — Mekkora nyereség szükséges egy −50%-os maximális visszaesés (MDD) teljes ledolgozásához?

- A. +50%
- B. +75%
- C. +100%
- D. +150%

<details><summary>Solution</summary>

**C. +100%** — Ha 100-ról 50-re esik a tőke (−50%), akkor 50-ről 100-ra való visszatéréshez meg kell duplázni: d/(1−d) = 0.5/0.5 = +100%.

</details>

### Q2 (CH0) — Miben különbözik a Sortino-ráta a Sharpe-rátától?

- A. Csak a pozitív hozamokat szórja
- B. Csak a célküszöb alatti lefelé irányuló szórást bünteti
- C. Figyelmen kívül hagyja a kockázatmentes kamatot
- D. Csak opciókra használható

<details><summary>Solution</summary>

**B. Csak a célküszöb alatti lefelé irányuló szórást bünteti** — A Sortino-ráta nevezője kizárólag a lefelé irányuló szórást (downside deviation) tartalmazza, így nem bünteti a nagy nyereséges kiugrásokat.

</details>

### Q3 (CH1) — Melyik ársoron számolja Bill Williams az Awesome Oscillator 5 és 34 periódusú mozgóátlagait?

- A. Záróár (Close)
- B. Nyitóár (Open)
- C. Napi középár: (High + Low) / 2
- D. Volume-súlyozott átlagár (VWAP)

<details><summary>Solution</summary>

**C. Napi középár: (High + Low) / 2** — Az AO a gyertya középárát ((High + Low)/2) használja, ellentétben a záróár-alapú MACD-vel.

</details>

### Q4 (CH1) — Mi jellemzi a Bullish Saucer jelzést az Awesome Oscillatoron?

- A. AO < 0 és tovább esik
- B. AO > 0 felett két csökkenő oszlop után egy emelkedő zöld oszlop
- C. AO átlépi a 70-es szintet
- D. A rövid MA alulról keresztezi az árat

<details><summary>Solution</summary>

**B. AO > 0 felett két csökkenő oszlop után egy emelkedő zöld oszlop** — A Bullish Saucer a nullvonal felett elkapja a rövid megtorpanás utáni újbóli lendületgyorsulást.

</details>

### Q5 (CH2) — Mi a legveszélyesebb backtest hiba Heikin-Ashi stratégiák tesztelésekor?

- A. Túl hosszú idősor használata
- B. A megbízások és a PnL kiszámítása a szintetikus HA_Close áron a valódi piaci ár helyett
- C. A napi Open elhagyása
- D. A logaritmikus skála használata

<details><summary>Solution</summary>

**B. A megbízások és a PnL kiszámítása a szintetikus HA_Close áron a valódi piaci ár helyett** — A HA_Close = (O+H+L+C)/4 nem létező tőzsdei ár; jelet szabad belőle generálni, de a végrehajtás mindig a valós áron történik!

</details>

### Q6 (CH2) — Melyik gyertyaalakzat rendelkezik hosszú felső kanóccal és kis testtel egy CSÖKKENŐ trend alján (bika fordulat)?

- A. Shooting Star
- B. Hanging Man
- C. Inverted Hammer
- D. Doji

<details><summary>Solution</summary>

**C. Inverted Hammer** — Az Inverted Hammer geometriailag hasonlít a Shooting Starra, de csökkenő trend alján (C > O) bika fordulatot jelez.

</details>

### Q7 (CH3) — A London Breakout stratégia melyik kritikus 1 órás ablakból veszi a kitörési sávot (téli időszámítás szerint)?

- A. GMT 00:00–00:59
- B. GMT 07:00–07:59
- C. GMT 12:00–12:59
- D. GMT 21:00–21:59

<details><summary>Solution</summary>

**B. GMT 07:00–07:59** — GMT 07:00–07:59 az utolsó óra a londoni GMT 08:00 nyitás előtt, amely sűríti a tokiói szesszió éjszakai információit.

</details>

### Q8 (CH3) — A Dual Thrust stratégiában mit eredményez, ha k₁ < k₂ (pl. k₁ = 0.3, k₂ = 0.7)?

- A. Medve (short) preferencia
- B. Bika (long) preferencia — közelebbi felső vételi küszöb
- C. Nulla pozíció egész nap
- D. Azonnali stop-loss minden gyertyán

<details><summary>Solution</summary>

**B. Bika (long) preferencia — közelebbi felső vételi küszöb** — Mivel Buy_Trigger = Open + k₁·Range, a kisebb k₁ közelebb hozza a vételi kitörési szintet, megkönnyítve a long belépést.

</details>

### Q9 (CH4) — Mi történik a Parabolic SAR-ral abban a pillanatban, amikor emelkedő trendben az árfolyam az aktuális SAR alá esik?

- A. Az AF megduplázódik
- B. A trend megfordul, az új SAR az előző trend extrém csúcsára (EP) ugrik, és az AF visszaáll 0.02-re
- C. A SAR 0 lesz
- D. A SAR változatlan marad

<details><summary>Solution</summary>

**B. A trend megfordul, az új SAR az előző trend extrém csúcsára (EP) ugrik, és az AF visszaáll 0.02-re** — Trendforduláskor a SAR mindig az előző trend legtávolabbi EP pontjára áll át, és a gyorsulás elölről (0.02) indul.

</details>

### Q10 (CH4) — Mi a célja a Parabolic SAR kétgyertyás korlátozásának (clamping) emelkedő trendben?

- A. Hogy a SAR soha ne lépje túl az előző két gyertya minimumát (Low), megelőzve az azonnali önkiütést
- B. Hogy a SAR mindig az átlagár felett legyen
- C. Hogy ne kelljen EP-t számolni
- D. Hogy az AF elérje az 1.0-t

<details><summary>Solution</summary>

**A. Hogy a SAR soha ne lépje túl az előző két gyertya minimumát (Low), megelőzve az azonnali önkiütést** — A clamping megakadályozza, hogy a gyorsuló SAR beleugorjon a közvetlen múlt gyertyáiba és téves fordulót okozzon.

</details>

### Q11 (CH5) — A Bollinger-szalagos W-alj (Double Bottom) mintázatban miből látszik a második mélypontnál, hogy az eladói nyomás gyengül?

- A. A 2. mélypont messze az alsó szalag alá szakad
- B. A 2. mélypont az alsó szalag FELETT fordul (még akkor is, ha abszolút árban közel van az 1.-höz)
- C. A felső szalag eltűnik
- D. A szórás negatív lesz

<details><summary>Solution</summary>

**B. A 2. mélypont az alsó szalag FELETT fordul (még akkor is, ha abszolút árban közel van az 1.-höz)** — John Bollinger kulcsfeltétele: az 1. mélypont az alsó szalagon kívül, a 2. mélypont pedig már a szalagon BELÜL alakul ki.

</details>

### Q12 (CH5) — Mi a különbség a repó 9. (Bollinger) és 10. (RSI) mintázatfelismerő stratégiája között?

- A. Az RSI stratégia közvetlenül az RSI oszcillátor görbéjén keres Fej-Váll alakzatot az árgörbe helyett
- B. Az RSI nem használ múltbeli adatot
- C. A Bollinger nem használ szórást
- D. Nincs köztük különbség

<details><summary>Solution</summary>

**A. Az RSI stratégia közvetlenül az RSI oszcillátor görbéjén keres Fej-Váll alakzatot az árgörbe helyett** — A 10. stratégia a 0–100 közé normalizált RSI sorozaton futtatja a csúcs-mélypont Fej-Váll felismerőt.

</details>

### Q13 (CH6) — Mi az Engle–Granger kétlépcsős kointegrációs vizsgálat második lépése?

- A. K-Means klaszterezés
- B. Augmented Dickey–Fuller (ADF) egységgyök-teszt az OLS regresszió maradéktagján (ε_t)
- C. Black–Scholes opcióárazás
- D. Heikin-Ashi simítás

<details><summary>Solution</summary>

**B. Augmented Dickey–Fuller (ADF) egységgyök-teszt az OLS regresszió maradéktagján (ε_t)** — Csak akkor kointegrált a pár, ha az OLS maradéktagja (spread) szignifikánsan stacionárius (ADF p < 0.05).

</details>

### Q14 (CH6) — Pair Tradingnél ha a standardizált spread z_t = (Y_t − α − βX_t − μ)/σ meghaladja a +2σ küszöböt, mit kereskedünk?

- A. Long Y és Long X
- B. Short Y (drága) és Long β·X (olcsó)
- C. Long Y és Short β·X
- D. Semmit, várunk +10σ-ig

<details><summary>Solution</summary>

**B. Short Y (drága) és Long β·X (olcsó)** — Pozitív extrém z-score esetén Y túl drága X-hez képest, így Y short + β·X long piacsemleges pozícióval fogadunk a visszatérésre.

</details>

### Q15 (CH7) — Az Oil Money Trading backtest milyen statisztikai kapuval (gate) védi ki, hogy gyenge olaj–deviza kapcsolat mellett kereskedjen?

- A. Gördülő OLS determinációs együttható: R² > 0.70
- B. RSI > 80
- C. VIX < 10
- D. Csak pénteki kereskedés

<details><summary>Solution</summary>

**A. Gördülő OLS determinációs együttható: R² > 0.70** — Csak akkor állítja fel a ±2σ belépési sávokat, ha a gördülő OLS R² értéke meghaladja a 0,70 küszöböt — plusz 10 napos időstop és árstop védi a pozíciót.

</details>

### Q16 (CH7) — Miért alkalmazott az Oil Money projekt K-Means klaszterezést (Elbow & Silhouette) az olajdeviza adatokon?

- A. Árfolyam-előrejelzésre mélyhálóval
- B. Eltérő makrogazdasági rezsimek (pl. 2016 előtti vs. 2017 utáni strukturális törések) szétválasztására
- C. Opciós prémium számításra
- D. Kereskedési jutalék becslésére

<details><summary>Solution</summary>

**B. Eltérő makrogazdasági rezsimek (pl. 2016 előtti vs. 2017 utáni strukturális törések) szétválasztására** — Az egyetlen globális regresszió elbukik rezsimváltáskor; a K-Means feltárta a különálló korszakokat (pl. RUB 2016 előtt/után, COP 2017 előtt/után).

</details>

### Q17 (CH8) — Milyen optimalizálási feladatot old meg a Smart Farmers projekt a gazdálkodók ültetési döntésének modellezésére?

- A. Konvex kvadratikus programozás (QP) lineáris földterület-korláttal
- B. Egészértékű utazó ügynök feladat
- C. Genetikus algoritmus opciós láncra
- D. Fourier-transzformáció

<details><summary>Solution</summary>

**A. Konvex kvadratikus programozás (QP) lineáris földterület-korláttal** — A lineáris keresleti görbe (P = α − βQ) miatt a bevétel P·Q = αQ − βQ² kvadratikus, így konvex QP-vel oldható meg globálisan.

</details>

### Q18 (CH8) — A Portfolio Optimization projektben hogyan alakítja át a gráfelmélet két eszköz ρ_{ij} korrelációját metrikus távolsággá?

- A. d = 1 / ρ_{ij}
- B. d = √(2(1 − ρ_{ij}))
- C. d = ρ_{ij}²
- D. d = ln(ρ_{ij})

<details><summary>Solution</summary>

**B. d = √(2(1 − ρ_{ij}))** — A Mantegna-féle d = √(2(1 − ρ)) valódi euklideszi metrika (ρ=1 ⇒ d=0; ρ=−1 ⇒ d=2), amelyre Minimum Spanning Tree építhető.

</details>

### Q19 (CH9) — Miért tartalmaz a Geometriai Brown-mozgás diszkrét képlete −½σ² tagot a driftben?

- A. Az Itô-lemma másodrendű volatilitási korrekciója miatt (dW² = dt)
- B. A bróker jutalék levonása miatt
- C. A szökőévek kompenzálására
- D. Hiba a képletben

<details><summary>Solution</summary>

**A. Az Itô-lemma másodrendű volatilitási korrekciója miatt (dW² = dt)** — Az ln(S) második deriváltja −1/S², így Itô-lemmából d(ln S) = (μ − ½σ²)dt + σ dW adódik.

</details>

### Q20 (CH9) — Mi volt a Monte Carlo projekt legfőbb empirikus konklúziója a részvényirány-előrejelzésről?

- A. 1000 szimuláció felett 90% feletti a pontosság
- B. A tanuló adathoz legjobban illeszkedő pálya mintán kívül pénzfeldobás (~50%) szintű — „kártyavár”
- C. Csak technológiai részvényeken működik
- D. Minél nagyobb a σ, annál pontosabb

<details><summary>Solution</summary>

**B. A tanuló adathoz legjobban illeszkedő pálya mintán kívül pénzfeldobás (~50%) szintű — „kártyavár”** — Mivel a Brown-növekmények függetlenek, a múltbeli zajhoz illesztett pálya nem prediktív — a Monte Carlo árazásra és kockázatbecslésre való.

</details>

### Q21 (CH10) — Ha egy Long Straddle kötési ára K = 100, a Call ára 6, a Put ára 5, mely áraknál lesz lejáratkor nyereséges a pozíció?

- A. 94 és 105 között
- B. 89 alatt vagy 111 felett
- C. Csak 100-nál
- D. 95 alatt vagy 106 felett

<details><summary>Solution</summary>

**B. 89 alatt vagy 111 felett** — Az összprémium C₀ + P₀ = 6 + 5 = 11, így a két fedezeti pont K − 11 = 89 és K + 11 = 111.

</details>

### Q22 (CH10) — Milyen előjelű egy ATM Long Straddle Gamma (Γ), Vega (ν) és Theta (Θ) értéke?

- A. Γ < 0, ν < 0, Θ > 0
- B. Γ > 0, ν > 0, Θ < 0
- C. Γ > 0, ν < 0, Θ > 0
- D. Mindhárom nulla

<details><summary>Solution</summary>

**B. Γ > 0, ν > 0, Θ < 0** — Opcióvásárlóként pozitív Gamma (konvexitás) és pozitív Vega (volatilitás-érzékenység) a jutalom, negatív Theta (időkopás) az ára.

</details>

### Q23 (CH11) — Miért súlyozza a CBOE VIX képlet az OTM opciókat ΔK_i / K_i² arányban?

- A. Mert a variancia-swapot replikáló log-kontraktus (−ln K) második deriváltja pontosan 1/K²
- B. Mert az S&P 500 részvények száma 500
- C. Mert a magas kötési árakat akarja előnyben részesíteni
- D. Önkényes empirikus konstans

<details><summary>Solution</summary>

**A. Mert a variancia-swapot replikáló log-kontraktus (−ln K) második deriváltja pontosan 1/K²** — A Carr–Madan / Demeterfi statikus replikációból f''(K) = (−ln K)'' = 1/K² adódik, amit diszkrét Riemann-összeggel közelítünk.

</details>

### Q24 (CH11) — Hogyan határozza meg a VIX Calculator az F forward indexszintet az opciós láncból?

- A. A legnagyobb forgalmú Put árából
- B. Put–Call paritással azon a K* kötési áron, ahol |C(K*) − P(K*)| minimális: F = K* + e^{rT}(C − P)
- C. A 20 napos mozgóátlagból
- D. A múlt havi záróárból

<details><summary>Solution</summary>

**B. Put–Call paritással azon a K* kötési áron, ahol |C(K*) − P(K*)| minimális: F = K* + e^{rT}(C − P)** — Az ATM-hez legközelebbi K* kötési árnál a Put–Call paritás közvetlenül és osztalék-előrejelzés nélkül megadja az implikált forward árat.

</details>
