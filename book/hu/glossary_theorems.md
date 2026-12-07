# Kvantitatív Kereskedési Fogalomtár (40 alapfogalom) & 12 Kvantitatív Alaptétel, 6 Gyakori Tévhit & 20 Úttörő

**HU** | [EN](../en/glossary_theorems.md) | [中文](../zh/glossary_theorems.md) | [DE](../de/glossary_theorems.md) | [TOC](README.md)

## Kvantitatív Kereskedési Fogalomtár (40 alapfogalom)

| Term | Formula | Definition | Tipikus csapda | Chapter |
| --- | --- | --- | --- | --- |
| **Sharpe-ráta** | `SR = (R_p − R_f) / σ_p` | Kockázattal korrigált többlethozam egységnyi teljes volatilitásra vetítve. | A Sharpe egyaránt bünteti a felfelé és lefelé irányuló kiugrásokat, és elrejti a vastag farkú (fat-tail) összeomlásokat. | [CH00](ch00.md) |
| **Sortino-ráta** | `Sortino = (R_p − R_f) / σ_downside` | Csak a célküszöb (pl. 0%) alatti lefelé irányuló szórást bünteti. | Kevés negatív nap esetén a nevező alulbecsült lehet, irreálisan magas Sortino-értéket adva. | [CH00](ch00.md) |
| **Omega-ráta** | `Ω(τ) = ∑ max(r_t − τ, 0) / ∑ max(τ − r_t, 0)` | A τ hozamküszöb feletti nyereségek és alatti veszteségek aránya, amely minden magasabb momentumot figyelembe vesz. | Két stratégia Omega-rátáját csak azonos τ küszöb mellett szabad összehasonlítani. | [CH00](ch00.md) |
| **Maximális visszaesés (MDD)** | `MDD = min_t (V_t − max_{s≤t} V_s) / max_{s≤t} V_s` | A tőkegörbe legnagyobb csúcstól mélypontig tartó százalékos esése. | Egy −50%-os drawdown ledolgozásához +100% hozam szükséges — a veszteség aszimmetrikus! | [CH00](ch00.md) |
| **Súrlódásmentes feltevés** | `Slippage = 0,  Commission = 0,  Spread = 0` | Ideális backtest feltevés, amely elhanyagolja a spreadet, jutalékot, csúszást és likviditási korlátot. | Magas kereskedési gyakoriságnál a valós súrlódás pillanatok alatt lenullázza a látszólagos alfát. | [CH00](ch00.md) |
| **MACD Oszcillátor** | `MACD_t = EMA_{12}(C_t) − EMA_{26}(C_t)` | Rövid és hosszú mozgóátlag különbsége, amely a trend lendületét és irányváltását méri. | Oldalazó (range-bound) piacon a késleltetés miatt sorozatos hamis keresztezéseket (whipsaw) termel. | [CH01](ch01.md) |
| **Awesome Oscillator (AO)** | `AO_t = SMA_5((H+L)/2) − SMA_{34}((H+L)/2)` | Bill Williams középár-alapú 5/34 momentum oszcillátora, amely támogatja a Saucer és Twin Peaks mintákat. | A gyorsabb Saucer-reakció nem garantál magasabb Sharpe-rátát — mindig kontrollcsoporttal teszteld! | [CH01](ch01.md) |
| **Saucer (Csészealj) jelzés** | `AO_t > 0 ∧ AO_{t-2} > AO_{t-1} > 0 ∧ AO_t > AO_{t-1}` | Az Awesome Oscillator 3 gyertyás lendület-újjáéledési mintája a nullvonal felett (bika) vagy alatt (medve). | Ha a jelzés túl közel van a nullvonalhoz, a trendgyengülés már előrehaladott lehet. | [CH01](ch01.md) |
| **Heikin-Ashi gyertya** | `HA_C = (O+H+L+C)/4,  HA_O_t = (HA_O_{t-1}+HA_C_{t-1})/2` | Rekurzív átlagolású japán gyertyaábrázolás a piaci zaj kiszűrésére és trendek kiemelésére. | Soha ne számolj PnL-t HA árakon — a valódi megbízások mindig a nyers piaci áron teljesülnek! | [CH02](ch02.md) |
| **Shooting Star & Hammer család** | `UpperWick ≥ 2·|O − C|,  LowerWick ≤ 0.2·|O − C|` | Hosszú kanócú, kis testű egygyertyás fordulati alakzatok (Shooting Star, Hammer, Inverted Hammer, Hanging Man). | A merev tankönyvi arányok szinte sosem teljesülnek valós adaton; gyakorlatban finom paraméterlazítás kell. | [CH02](ch02.md) |
| **London Breakout** | `Upper = max(H_{07:00..07:59}),  Lower = min(L_{07:00..07:59})` | Napon belüli FX nyitósáv-kitörés a londoni nyitás (GMT 08:00) előtti utolsó ázsiai óra sávjára építve. | A nyári/téli időszámítás (BST vs. GMT) 1 órával eltolja a londoni nyitást — elrontott időzóna = hamis jel! | [CH03](ch03.md) |
| **Dual Thrust** | `R = max(HH − LC, HC − LL);  U = O + k₁R,  L = O − k₂R` | N-napos előzményből számolt aszimmetrikus nyitósáv-kitörési és nap végi zárású stratégia. | A k₁, k₂ paraméterek túloptimalizálása (grid search) egyetlen részvényre könnyen curve-fittinghez vezet. | [CH03](ch03.md) |
| **Nap végi zárás (EOD Flat)** | `Position(T_close) = 0` | Minden napon belüli pozíció lezárása tőzsdezárás előtt az éjszakai réskockázat (overnight gap) kiiktatására. | Kiküszöböli az éjszakai réseket, de megduplázza a tranzakciós költségeket többnapos trendeknél. | [CH03](ch03.md) |
| **Parabolic SAR** | `SAR_{t+1} = SAR_t + AF_t · (EP_t − SAR_t)` | Welles Wilder rekurzív, parabolikusan gyorsuló trendkövető és stop-and-reverse rendszere. | A kétgyertyás clamping kihagyása hibásan korai trendfordulókat generál minden visszatesztnél. | [CH04](ch04.md) |
| **Gyorsulási tényező (AF) & Extrém pont (EP)** | `AF ∈ [0.02, 0.20],  ΔAF = +0.02 per new EP` | Az EP a folyamatban lévő trend csúcsa/mélypontja; minden új EP növeli az AF-et, közelebb húzva a stopot. | Túl nagy AF_max (>0.25) túl szorosra húzza a stopot és idő előtt kiszór az erős trendből. | [CH04](ch04.md) |
| **Bollinger-szalagok** | `Upper/Lower = SMA_{20} ± 2·σ_{20}` | Mozgóátlag köré rajzolt adaptív volatilitási sáv, amely szűküléssel és tágulással jelzi a rezsimváltást. | A felső szalag megérintése NEM automatikus eladási jel — erős trendben az ár „sétál a szalagon” (walking the band). | [CH05](ch05.md) |
| **Bollinger Squeeze & W-Alj** | `BandWidth_t = (Upper_t − Lower_t) / Mid_t` | A szalagszélesség összehúzódása közelgő kitörést jelez; a W-aljban a 2. mélypont már az alsó szalag felett marad. | A Squeeze megmutatja, hogy jön a nagy mozgás, de az irányát önmagában nem árulja el. | [CH05](ch05.md) |
| **Relatív Erősség Index (RSI)** | `RSI = 100 − 100 / (1 + AvgGain_{14} / AvgLoss_{14})` | 0 és 100 közé skálázott momentum-oszcillátor, amely az átlagos nyereségek és veszteségek arányát méri. | Erős bikapiacon az RSI hetekig maradhat 70 felett — a vak 70-es shortolás súlyos veszteséget okoz. | [CH05](ch05.md) |
| **RSI Fej-Váll mintázat** | `Peak(L) < Peak(Head) > Peak(R),  Neckline break` | Strukturális csúcs-mélypont mintázatfelismerés közvetlenül a normalizált RSI sorozaton. | A lokális csúcsok definíciója (ablakméret) look-ahead hibát okozhat, ha jövőbeli gyertyákkal keresünk csúcsot! | [CH05](ch05.md) |
| **Előretekintési torzítás (Look-Ahead Bias)** | `Signal_t uses info from s > t (INVALID)` | Olyan jövőbeli információ véletlen felhasználása a backtestben, amely a döntés pillanatában még nem volt ismert. | A teljes adatsorra számolt z-score vagy skálázás klasszikus rejtett look-ahead hiba — használj gördülő ablakot! | [CH05](ch05.md) |
| **Kointegráció** | `Y_t, X_t ~ I(1)  ∧  ε_t = Y_t − α − βX_t ~ I(0)` | Két nemstacionárius idősor közötti hosszú távú egyensúlyi kapcsolat, amelynek lineáris kombinációja stacionárius. | Magas hozamkorreláció NEM jelent kointegrációt: két 0,95 korrelációjú részvény ára korlátlanul szétnyílhat! | [CH06](ch06.md) |
| **Engle–Granger kétlépcsős teszt** | `1) OLS: Y = α + βX + ε    2) ADF test on ε̂_t` | OLS fedezeti arány becsléséből és a maradéktag egységgyök-tesztjéből álló kointegrációs eljárás. | Az OLS aszimmetrikus: Y~X és X~Y eltérő β-t és ADF p-értéket adhat! Több eszközhöz Johansen-teszt kell. | [CH06](ch06.md) |
| **Augmented Dickey–Fuller (ADF) teszt** | `Δε_t = γ ε_{t-1} + ∑ δ_j Δε_{t-j} + u_t   (H₀: γ = 0)` | Egységgyök-próba a stacionaritás ellenőrzésére; H₀ elutasítása (negatív t-statisztika, p < 0.05) igazolja az átlaghoz való visszatérést. | OLS-maradékokra szigorúbb (MacKinnon / Engle–Granger) kritikus értékek kellenek, mint nyers idősorokra! | [CH06](ch06.md) |
| **Z-Score (Standardizált Spread)** | `z_t = (ε_t − μ_ε) / σ_ε` | Megmutatja, hány szórásnyira távolodott el a spread az egyensúlyi átlagától. | Extrém z-score (pl. |z| > 4) gyakran nem „kihagyhatatlan alkalom”, hanem strukturális törés jele! | [CH06](ch06.md) |
| **Olajdeviza (Petrocurrency)** | `FX_t = α + β · Crude_t + ε_t   (R² > 0.70)` | Nagy olajexportőr országok devizája (NOK, CAD, RUB, COP), amelynek cserearányát a nyersolaj ára befolyásolja. | Geopolitikai szankciók, jegybanki kamatdöntések és csővezeték-hiány bármikor elvághatják az olaj–deviza kapcsolatot. | [CH07](ch07.md) |
| **K-Means rezsim-szegmentáció** | `min ∑_{k=1}^K ∑_{x ∈ C_k} ‖x − μ_k‖₂²` | Felügyelet nélküli klaszterezés Elbow/Silhouette választással makrogazdasági rezsimek elkülönítésére. | K-Means gömb alakú klasztereket feltételez és nem őrzi meg az időrendet, ha az idő nincs belekódolva. | [CH07](ch07.md) |
| **Nyersanyag költséggörbe** | `Price_floor ≈ Marginal Producer Cost (90th pct)` | A globális kitermelők fajlagos önköltsége (USD/hordó vagy USD/tonna) a kumulatív termelési volumen függvényében. | Rövid távon a tőzsdei árak az önköltség alá eshetnek a leállási/újraindítási költségek miatt. | [CH07](ch07.md) |
| **Konvex kvadratikus programozás (QP)** | `min ½ xᵀPx + qᵀx   s.t.  Gx ≤ h, Ax = b  (P ≽ 0)` | Kvadratikus célfüggvény optimalizálása lineáris korlátok mellett (Smart Farmers ültetés és Markowitz portfólió). | Ha a P mátrix nem pozitív szemidefinit, a feladat nem konvex és lokális optimumokban elakadhat. | [CH08](ch08.md) |
| **Korrelációs gráf & MST portfólió** | `d_{ij} = √(2(1 − ρ_{ij})) ∈ [0, 2]` | Eszközök korrelációjának leképezése metrikus távolsággráfra a valódi diverzifikáció feltárásához. | Rendszerszintű pánikban minden korreláció 1 felé tart, összenyomva a fa távolságait. | [CH08](ch08.md) |
| **Dawid–Skene & Platt–Burges konszenzus** | `P(y_i | {r_{ij}}) ∝ π_k ∏_j θ_{j, k, r_{ij}}` | Valószínűségi aggregációs modellek, amelyek megbecsülik az egyes elemzők megbízhatóságát a torzításmentes konszenzushoz. | Ha minden banki elemző ugyanazt a közös téves makrokonszenzust másolja (herding), a csoportos hiba nem tűnik el. | [CH08](ch08.md) |
| **Geometriai Brown-mozgás (GBM)** | `dS_t = μ S_t dt + σ S_t dW_t` | Folytonos idejű sztochasztikus folyamat, amelyben a log-hozamok normális eloszlásúak és az ár pozitív marad. | A GBM kizárja az éjszakai réseket, a volatilitás-klasztereződést és a vastag farkú (fat-tail) összeomlásokat. | [CH09](ch09.md) |
| **Itô-korrekció (−½σ²)** | `d(ln S_t) = (μ − ½σ²)dt + σ dW_t` | A volatilitás okozta különbség az aritmetikai várható hozam (μ) és a geometriai (összetett) növekedési ütem (μ − ½σ²) között. | A −½σ² kihagyása szisztematikusan felülbecsüli a Monte Carlo szimulációk medián jövőbeli árát! | [CH09](ch09.md) |
| **Monte Carlo pálya-túlillesztés** | `argmin_k ‖S_train − S^(k)_train‖₂  ⇒  P(Dir_test) ≈ 50%` | A múltbeli adatokhoz legjobban illeszkedő véletlen szimulációs pálya kiválasztásának hibája. | A független növekmények miatt több szimuláció csak a múltat illeszti szorosabbra, a jövőt 0%-kal javítja! | [CH09](ch09.md) |
| **Long / Short Straddle** | `Payoff_Long = |S_T − K| − (C₀ + P₀)` | Azonos kötési árú és lejáratú Call + Put együttes vétele (volatilitásra játszás) vagy eladása (stagnálásra játszás). | Események előtt az implikált volatilitás drága: ha a mozgás kisebb a beárazottnál, az IV-összeomlás elviszi a profitot. | [CH10](ch10.md) |
| **Opciós Görögök (Δ, Γ, ν, Θ)** | `Δ=∂V/∂S,  Γ=∂²V/∂S²,  ν=∂V/∂σ,  Θ=∂V/∂t` | Az opciós portfólió érzékenysége az alaptermék árára (Δ), görbületére (Γ), volatilitásra (ν) és időmúlásra (Θ). | A Görögök lokális parciális deriváltak — nagy ugrásnál a Delta-semlegesség másodpercek alatt felborul! | [CH10](ch10.md) |
| **Implikált volatilitás összeomlás (IV Crush)** | `ΔV_vega ≈ ν · (σ_post − σ_pre) < 0` | Az opciós árakba épített bizonytalansági prémium gyors leolvadása közvetlenül egy várt esemény bejelentése után. | Helyes iránytipp mellett is veszíthetsz opcióvételen, ha az IV-esés meghaladja a Delta-nyereséget. | [CH10](ch10.md) |
| **Modellmentes VIX Index** | `σ² = (2/T)∑(ΔK_i/K_i²)e^{rT}Q(K_i) − (1/T)(F/K₀−1)²` | A CBOE 30 napos várható volatilitási indexe, amelyet OTM opciók 1/K² súlyozású portfóliójából számítanak ki. | A VIX nem a múltbeli volatilitás és nem közvetlenül megvásárolható spot eszköz — csak határidős/opciós szerződéssel kereskedhető. | [CH11](ch11.md) |
| **Put–Call paritás & Forward ár (F)** | `F = K* + e^{rT} · (C(K*) − P(K*))` | Arbitrázsmentes egyenlet európai opciókra, amellyel a VIX kalkulátor kinyeri az implikált határidős indexszintet. | Amerikai opciókra a korai lehívás miatt nem teljesül pontos egyenlőségként — a VIX európai opciókat igényel. | [CH11](ch11.md) |
| **Variancia-swap & Log-kontraktus** | `E[σ²] = (2/T) · E[ (S_T − F)/F − ln(S_T / F) ]` | Folytonos derivatív szerződés, amelynek statikus replikációja 1/K² súlyozású opciós integrálhoz vezet. | Árugrások (jump diffusion) esetén a log-kontraktus csak közelítés — a Taylor-maradék harmadrendű ferdeségi hibát hordoz. | [CH11](ch11.md) |
| **Kétszeres zéró-kizárási szabály** | `Stop OTM scan when Q(K_j) = 0 ∧ Q(K_{j+1}) = 0` | A CBOE hivatalos szűrési szabálya: két egymást követő zéró bid/settle kötési ár után a további távoli opciókat elveti. | Illikvid nyersanyag-opcióknál a zéró-kizárás nélkül a zajos mély OTM árjegyzések eltorzítják a 1/K² összeget. | [CH11](ch11.md) |

## 12 Alaptétel & Képlet — a kvantitatív kereskedés pillérei

### QT-01 (Backtest • CH00)
**Grinold–Kahn Alaptörvény: IR ≈ IC · √N — az apró, de konzisztens előny (pl. 50,75%) a független kereskedések számának négyzetgyökével skálázódik.**

> Ez magyarázza Robert Mercer és Elwyn Berlekamp idézetét: nagy frekvencián és sok független eszközön már 51%-os pontosság is rendkívül magas Sharpe-rátát eredményez.

### QT-02 (Metrics • CH00)
**Veszteség-aszimmetria: d mértékű drawdown ledolgozásához d / (1 − d) nyereség szükséges (pl. −50% ⇒ +100%).**

> Ezért elsődleges a kockázatkezelés, a Sortino/Omega mérése és a stop-loss — a tőke megőrzése exponenciálisan fontosabb a csúcshozamnál.

### QT-03 (Momentum • CH01)
**Mozgóátlag-késleltetés vs. zajszűrés kompromisszum: egy N-periódusú SMA csoportkésleltetése ≈ (N − 1)/2 gyertya.**

> Az Awesome Oscillator Saucer csökkenti a késleltetést a MACD-hez képest, de növeli a zajszintet — csak kontrollcsoportos teszt dönti el, melyik nyer.

### QT-04 (Candles • CH02)
**Heikin-Ashi IIR szűrő-ekvivalencia: a HA_Open rekurziója exponenciális simítást ad az átlagárakra (α = 0.5).**

> Ezért maradnak a gyertyák huzamosabb ideig egyszínűek trendben — és ezért marad le a jel hirtelen flash crash esetén.

### QT-05 (Breakout • CH03)
**Nyitósáv-információ sűrűsödés: a tőzsde/szesszió nyitását megelőző sáv (London 07–08 GMT; Dual Thrust N-napos Range) az aszimmetrikus likviditás felszabadulását skálázza.**

> Fix pip/dollár küszöb elromlik volatilitásváltáskor; a Range-alapú sáv automatikusan tágul viharos piacokon és szűkül csendes napokon.

### QT-06 (Trailing • CH04)
**Parabolic SAR konvergencia: ha egy trend megáll (EP nem frissül), a SAR geometrikus sorral közelíti az EP-t: EP − SAR_t = (1 − AF)^t (EP − SAR_0).**

> A SAR nemcsak az ár, hanem az idő ellen is véd: ha a részvény csak oldalaz, a stop akkor is felkúszik és lezárja a tőkelektést.

### QT-07 (StatArb • CH06)
**Engle–Granger Reprezentációs Tétel (1987): két I(1) folyamat pontosan akkor kointegrált, ha létezik hibajavító modell (ECM), amelyben a spread visszahúzza az árakat az egyensúlyba.**

> Ez adja a Pair Trading elméleti garanciáját: a kointegrált spread nem véletlen bolyongás, hanem rugószerűen visszahúzó erő hat rá.

### QT-08 (Macro • CH07)
**Granger–Newbold látszólagos regresszió (1974): két teljesen független véletlen bolyongás OLS regressziója gyakran R² > 0.8 és p < 0.001 hamis találatot ad!**

> Ezért kritizálja az Oil Money projekt a puszta olaj–deviza korrelációs cikkeket, és tesztel maradék-stacionaritást, rezsimeket és gördülő R²-t.

### QT-09 (Optimization • CH08)
**Konvex optimalizálás globális optimuma: konvex halmazon (∑ a_i ≤ A) minden lokális optimum egyben globális optimum is.**

> Ez teszi megbízhatóvá és gyorsan megoldhatóvá mind a Smart Farmers növényallokációs QP-t, mind a Markowitz portfólió-optimalizálást.

### QT-10 (Stochastics • CH09)
**Wiener-folyamat független növekményei: bármely t < s esetén W_s − W_t független a teljes F_t múltbeli információhalmaztól.**

> Ez teszi matematikailag lehetetlenné, hogy a tanuló ablakhoz legjobban illeszkedő Monte Carlo pálya előrejelezze a jövőbeli irányt.

### QT-11 (Options • CH10)
**Gamma–Theta kompromisszum (Black–Scholes PDE): Delta-semleges portfóliónál Θ + ½σ²S²Γ ≈ rV — a pozitív konvexitásért időérték-vesztéssel fizetsz!**

> Egy Long Straddle pontosan akkor nyer, ha a ténylegesen realizált volatilitás meghaladja az opció árába beépített implikált volatilitást.

### QT-12 (Volatility • CH11)
**Carr–Madan / Demeterfi Statikus Replikációs Tétel (1999): bármely kétszer differenciálható f(S_T) kifizetés (így ln(S_T/F) is) pontosan replikálható OTM Call és Put opciók f''(K) súlyozású integráljával — innen ered a 1/K² súly a VIX-ben!**

> A −ln(K) második deriváltja pontosan +1/K²! Ezért modellmentes a VIX: semmilyen Black–Scholes állandó volatilitási feltevés nem kell hozzá.

## 6 Gyakori Kvantitatív Tévhit & Backtest Csapda

### MYTH #1 • CH09: „A Monte Carlo szimuláció képes előrejelezni a részvényár jövőbeli irányát, ha elég sok (pl. 10 000) pályát futtatunk.”
**CÁFOLAT:** A `Monte Carlo backtest.py` empirikusan igazolta, hogy a tanuló adathoz legjobban illeszkedő pálya kiválasztása tiszta curve-fitting (~50% pontosság), mert a Wiener-folyamat jövőbeli növekményei függetlenek a múlttól. A Monte Carlo kockázati eloszlásokhoz (VaR) és egzotikus opciók árazásához való!

### MYTH #2 • CH06 & CH07: „Ha két eszköz (pl. olaj és NOK, vagy két részvény) korrelációja 0,90 feletti, akkor garantáltan működik rájuk a Pair Trading.”
**CÁFOLAT:** Korreláció ≠ kointegráció ≠ kauzalitás! Két erősen korreláló részvény ára korlátlanul szétnyílhat, ha eltérő a driftjük. A Pair Tradinghez **stacionárius spread (Engle–Granger + ADF)** kell, és még az is megszakadhat rezsimváltáskor.

### MYTH #3 • CH00: „Ha egy Python backtest 3,5-ös Sharpe-rátát és +80% éves hozamot mutat, a stratégia készen áll az éles tőkére.”
**CÁFOLAT:** A túl szép backtest az esetek többségében négy bűnös egyikét rejti: (1) nulla súrlódás (slippage/spread hiánya), (2) look-ahead bias (pl. jövőbeli csúcs vagy teljes mintás szórás), (3) Heikin-Ashi szintetikus áron való teljesülés, vagy (4) paraméter-túloptimalizálás mintán belül.

### MYTH #4 • CH05: „RSI > 70 vagy a felső Bollinger-szalag érintése mindig azonnali eladási jel.”
**CÁFOLAT:** Erős trendekben az ár „sétál a szalagon” (walking the band), az RSI pedig 70–85 között marad. Ezért használ a repó strukturális mintázatokat (Bollinger W-alj és RSI Fej-Váll) a naiv küszöbök helyett.

### MYTH #5 • CH10: „Egy Long Straddle legnagyobb kockázata, hogy bezuhan a részvény árfolyama.”
**CÁFOLAT:** Pont fordítva! Egy nagy zuhanás hatalmas profitot termel a Put lábon. A Long Straddle valódi ellensége az **unalmas, mozdulatlan piac** (negatív Theta) és az esemény utáni **IV Crush**.

### MYTH #6 • CH07: „Idősoroknál nyugodtan futtathatunk egyszerű véletlen újramintavételezést (i.i.d. bootstrap) a p-érték kiszámításához.”
**CÁFOLAT:** Az Oil Money projekt kiemeli: a sorrendet összekeverő i.i.d. bootstrap szétrombolja az idősor autokorrelációját és volatilitás-klasztereződését! Idősorokra **blokk-bootstrap** (Stationary/Circular Block Bootstrap) vagy ökonometriai egységgyök/HAC (Newey–West) teszt szükséges.

## A Kvantitatív Kereskedés & Pénzügy Úttörői

| Úttörő | Terület | Mérföldkő | Jelentőség a kvant kereskedésben |
| --- | --- | --- | --- |
| **Jim Simons & Robert Mercer** | Quant Hedge Funds | *Renaissance Technologies / Medallion Fund (1988–)* | A 50,75%-os kis él nagy frekvenciájú felskálázásának mesterei. |
| **Elwyn Berlekamp** | Information & Game Theory | *Combinatorial Game Theory & Axcom Trading (1989)* | A kereskedési gyakoriság és a szükséges egyedi él közötti matematikai kapcsolat megfogalmazója. |
| **William F. Sharpe** | Portfolio Metrics | *Sharpe Ratio & CAPM (1966, Nobel 1990)* | A kockázattal korrigált hozam mérésének univerzális mércéje. |
| **Frank Sortino & Con Keating** | Downside Risk | *Sortino Ratio & Omega Ratio (1994 / 2002)* | Az aszimmetrikus lefelé irányuló kockázat és a teljes hozameloszlás mérése. |
| **Gerald Appel** | Technical Momentum | *MACD Oscillator (1979)* | A mozgóátlag-konvergencia/divergencia rendszer megalkotója. |
| **Bill Williams** | Technical Momentum | *Awesome Oscillator & Chaos Trading (1995)* | Középár-alapú 5/34 momentum és a Saucer/Twin Peaks jelzések bevezetője. |
| **Munehisa Homma** | Candlesticks | *Japanese Candlestick Charting (1755, Dojima Rice)* | A gyertyaalakzatok és a Shooting Star / Hammer pszichológiájának ősatyja. |
| **Michael Chalek** | Breakout Systems | *Dual Thrust Trading Algorithm (1980s)* | A mai napig népszerű aszimmetrikus nyitósáv-kitörési algoritmus szerzője. |
| **J. Welles Wilder Jr.** | Technical Systems | *New Concepts in Technical Trading Systems (1978)* | Egyszerre alkotta meg a Parabolic SAR-t, az RSI-t, az ATR-t és az ADX-et! |
| **John Bollinger** | Volatility Bands | *Bollinger on Bollinger Bands (1983 / 2001)* | Adaptív szórás-alapú szalagok, Squeeze és W-alj mintázatfelismerés. |
| **Robert F. Engle** | Econometrics | *ARCH & Cointegration (1987, Nobel 2003)* | Az Engle–Granger kétlépcsős kointegrációs módszer és a volatilitás-modellezés atyja. |
| **Clive W. J. Granger** | Econometrics | *Cointegration & Spurious Regression (Nobel 2003)* | Feltárta a látszólagos regressziót és megalapozta a Pair Trading ökonometriáját. |
| **David Dickey & Wayne Fuller** | Time Series | *Dickey–Fuller Unit Root Test (1979)* | Az ADF-teszt a spread stacionaritásának szabványos döntőbírája. |
| **Harry Markowitz** | Portfolio Theory | *Portfolio Selection (1952, Nobel 1990)* | A modern portfólióelmélet (MPT) és a kvadratikus hatékony front megalkotója. |
| **Rosario N. Mantegna** | Econophysics | *Hierarchical Structure in Financial Markets (1999)* | Bevezette a korrelációs távolsággráfot és az MST portfólió-topológiát. |
| **A. P. Dawid & A. M. Skene** | Ensemble Learning | *Maximum Likelihood Observer Error Rates (1979)* | A Wisdom of Crowds projekt EM-alapú elemzői konszenzus-tisztításának alapja. |
| **David Ricardo** | Economics | *Comparative Advantage (1817)* | A Smart Farmers projekt agrár-export és áralakulási elméleti háttere. |
| **Kiyosi Itô** | Stochastic Calculus | *Itô's Lemma (1944)* | A Geometriai Brown-mozgás (−½σ²) és a modern opcióárazás matematikai nyelve. |
| **Fischer Black, Myron Scholes & Robert Merton** | Options Pricing | *Black–Scholes–Merton Model (1973, Nobel 1997)* | Az opciós árazás, Delta-fedezés és a Görögök (Δ, Γ, ν, Θ) zárt képletei. |
| **Kresimir Demeterfi, Emanuel Derman & Peter Carr** | Volatility Derivatives | *Variance Swaps & Static Replication (1999)* | A 1/K² opciós replikáció megalkotói, amelyen a mai CBOE VIX index alapul. |
