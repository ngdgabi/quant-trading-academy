window.QT = window.QT || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

window.QT.chapters.push(
  // =========================================================================
  // CH 04: Recursive Trend Following — Parabolic SAR
  // =========================================================================
  {
    id: "ch4", num: "04", part: "p2", tagColor: "rose",
    sourceBadge: { hu: "II. Rész • #8 Parabolic SAR", en: "Part II • #8 Parabolic SAR", zh: "第二部分 • #8 抛物线转向指标 SAR", de: "Teil II • #8 Parabolic SAR" },
    shortTitle: { hu: "Parabolic SAR (Stop & Reverse)", en: "Parabolic SAR (Stop & Reverse)", zh: "抛物线转向指标 SAR", de: "Parabolic SAR (Stop & Reverse)" },
    title: {
      hu: "04. Rekurzív trendkövetés és állapotgép: Parabolic SAR",
      en: "04. Recursive Trend Following & State Machine: Parabolic SAR",
      zh: "04. 递归趋势跟踪与状态机：抛物线转向指标 Parabolic SAR",
      de: "04. Rekursive Trendfolge & Zustandsautomat: Parabolic SAR"
    },
    lead: {
      hu: "J. Welles Wilder legendás idő- és áralapú követő stopja: extrém pont (EP), gyorsulási tényező (AF), kétgyertyás korlátozás (clamping) és a rekurzív trendforduló pontos implementációja.",
      en: "J. Welles Wilder's classic time-and-price trailing stop: Extreme Point (EP), Acceleration Factor (AF), prior two-bar clamping rules, and exact recursive reversal state transitions.",
      zh: "剖析 J. Welles Wilder 经典的抛物线停损转向指标：极值点（EP）、加速因子（AF）、前两根 K 线钳位约束与精确的递归翻转状态机实现。",
      de: "J. Welles Wilders zeit- und preisbasierter Trailing-Stop: Extrempunkt (EP), Beschleunigungsfaktor (AF), Zwei-Kerzen-Clamping und exakte rekursive Trendwechsel-Logik."
    },
    sections: [
      {
        id: "ch4-s1", num: "4.1",
        title: {
          hu: "Miért parabola alakú a SAR, és miért hibásak a legtöbb online leírások?",
          en: "Why SAR Curves Parabolically & Exact Recursive State Rules",
          zh: "为何 SAR 呈抛物线加速收敛？精确递归状态转移规则",
          de: "Warum der SAR parabolisch beschleunigt & exakte Rekursionsregeln"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A <strong>Parabolic SAR (Stop and Reverse)</strong> — amelyet J. Welles Wilder Jr. (az RSI megalkotója is) vezetett be 1978-ban — egyszerre trendindikátor és adaptív követő stop (<em>trailing stop</em>). Emelkedő trendben a pontsor az árfolyam <strong>alatt</strong> fut, csökkenő trendben az árfolyam <strong>felett</strong>. Ahogy a trend időben előrehalad és új extrém pontokat (<code>EP</code>) ér el, a gyorsulási tényező (<code>AF</code>) lépésről lépésre nő (<code>0.02 → 0.04 → … → 0.20</code>), ezért a stop-görbe parabolikusan felzárkózik az árhoz.</p><p>A <code>Parabolic SAR backtest.py</code> külön kiemeli, hogy a legtöbb leegyszerűsített leírás (még a Wikipédia korai változatai is) elfelejt két kulcsfontosságú peremfeltételt: (1) a <strong>kétgyertyás korlátozást</strong> (emelkedő trendben az új SAR nem lehet magasabb az előző két gyertya <code>Low</code> értékénél; csökkenőben nem lehet alacsonyabb az előző két <code>High</code>-nál), valamint (2) <strong>trendforduláskor</strong> az új <code>SAR</code> az előző trend <code>EP</code>-jére ugrik és az <code>AF</code> visszaáll <code>0.02</code>-re!</p>",
              en: "<p><strong>Parabolic SAR (Stop and Reverse)</strong> — invented by J. Welles Wilder Jr. in 1978 alongside RSI — acts simultaneously as a trend classifier and an accelerating trailing stop. In uptrends, SAR dots sit <strong>below</strong> price; in downtrends, they sit <strong>above</strong> price. Each new Extreme Point (<code>EP</code>) increments the Acceleration Factor (<code>AF</code>) by <code>+0.02</code> up to <code>0.20</code>, causing the stop curve to accelerate parabolically toward price.</p><p>As <code>Parabolic SAR backtest.py</code> emphasizes, naive textbook summaries often omit two vital boundary rules: (1) <strong>prior two-bar clamping</strong> (in an uptrend, tomorrow's SAR cannot exceed <code>min(Low_{t-1}, Low_{t-2})</code>; in a downtrend, it cannot fall below <code>max(High_{t-1}, High_{t-2})</code>), and (2) upon reversal, the new SAR resets to the prior trend's <code>EP</code> while <code>AF</code> resets to <code>0.02</code>.</p>",
              zh: "<p><strong>抛物线转向指标（Parabolic SAR）</strong>由 RSI 发明人 J. Welles Wilder 于 1978 年提出，兼具趋势识别与加速跟踪止损双重功能。上涨趋势中 SAR 位于价格<strong>下方</strong>，下跌趋势中位于<strong>上方</strong>。每当趋势创出新的极值点（<code>EP</code>），加速因子（<code>AF</code>）就按步长 <code>+0.02</code> 递增至上限 <code>0.20</code>，使止损曲线呈抛物线加速贴近价格。</p><p>正如 <code>Parabolic SAR backtest.py</code> 所指出的，许多简化资料漏掉了两条关键边界条件：(1) <strong>前两柱钳位规则</strong>（上涨时新 SAR 不得高于前两日最低价，下跌时不得低于前两日最高价）；(2) <strong>趋势翻转重置</strong>（翻转瞬间新 SAR 设为旧趋势的 <code>EP</code>，同时 <code>AF</code> 重置回 <code>0.02</code>）。</p>",
              de: "<p>Der <strong>Parabolic SAR (Stop and Reverse)</strong> — 1978 von J. Welles Wilder Jr. entwickelt — kombiniert Trendrichtung mit einem beschleunigenden Trailing-Stop. Im Aufwärtstrend liegen die SAR-Punkte <strong>unter</strong> dem Kurs, im Abwärtstrend <strong>darüber</strong>. Jedes neue Extremum (<code>EP</code>) erhöht den Beschleunigungsfaktor (<code>AF</code>) schrittweise bis <code>0,20</code>.</p><p>Wie <code>Parabolic SAR backtest.py</code> betont, vergessen vereinfachte Darstellungen oft zwei zentrale Randbedingungen: (1) <strong>Zwei-Kerzen-Clamping</strong> gegen vorzeitige Fehlauslösungen und (2) den <strong>Reset beim Trendwechsel</strong> (neuer SAR = altes <code>EP</code>, <code>AF = 0,02</code>).</p>"
            }
          },
          {
            type: "formula",
            formula: "SAR_{t+1} = SAR_t + AF_t · (EP_t − SAR_t)\nAF_0 = 0.02,   AF_{new} = min(AF + 0.02, 0.20)  if new EP reached\nUptrend Clamp:   SAR_{t+1} ≤ min(Low_t, Low_{t−1})   |   Flip to Short if Low_{t+1} < SAR_{t+1}\nDowntrend Clamp: SAR_{t+1} ≥ max(High_t, High_{t−1}) |   Flip to Long  if High_{t+1} > SAR_{t+1}",
            caption: {
              hu: "A Parabolic SAR teljes rekurzív frissítési egyenlete a kétgyertyás korlátozással és a fordulási feltétellel.",
              en: "Complete recursive Parabolic SAR update law with two-bar clamping and stop-and-reverse flip trigger.",
              zh: "Parabolic SAR 完整递归更新方程、两柱钳位约束与翻转触发条件。",
              de: "Vollständige rekursive Parabolic-SAR-Gleichung samt Zwei-Kerzen-Clamping und Umkehrbedingung."
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 235" width="100%" style="max-width:760px;" xmlns="http://www.w3.org/2000/svg">
              <rect x="14" y="14" width="732" height="207" rx="12" fill="rgba(251,113,133,0.06)" stroke="#fb7185" stroke-width="1.5"/>
              <text x="380" y="37" text-anchor="middle" fill="#fb7185" font-size="13" font-weight="700">Parabolic SAR — Accelerating Trailing Stop &amp; Trend Reversal</text>
              <path d="M52,182 Q140,162 215,112 T365,64 Q425,62 455,108 T610,174 L708,154" fill="none" stroke="#e2e8f0" stroke-width="2.4"/>
              <!-- Uptrend SAR dots below price -->
              <circle cx="65" cy="198" r="4" fill="#34d399"/><circle cx="110" cy="192" r="4" fill="#34d399"/>
              <circle cx="155" cy="182" r="4" fill="#34d399"/><circle cx="200" cy="166" r="4" fill="#34d399"/>
              <circle cx="245" cy="146" r="4" fill="#34d399"/><circle cx="290" cy="123" r="4" fill="#34d399"/>
              <circle cx="335" cy="100" r="4" fill="#34d399"/><circle cx="380" cy="84" r="4.5" fill="#fbbf24"/>
              <circle cx="425" cy="78" r="5.5" fill="#fb7185"/>
              <!-- Flip vertical dashed line -->
              <line x1="425" y1="54" x2="425" y2="195" stroke="#fbbf24" stroke-dasharray="4,3"/>
              <text x="425" y="51" text-anchor="middle" fill="#fbbf24" font-size="10.8" font-weight="700">FLIP: SAR ← EP, AF ← 0.02</text>
              <!-- Downtrend SAR dots above price -->
              <circle cx="458" cy="64" r="4" fill="#fb7185"/><circle cx="502" cy="74" r="4" fill="#fb7185"/>
              <circle cx="546" cy="92" r="4" fill="#fb7185"/><circle cx="590" cy="116" r="4" fill="#fb7185"/>
              <circle cx="634" cy="136" r="4" fill="#fb7185"/><circle cx="678" cy="148" r="4" fill="#fb7185"/>
              <text x="200" y="206" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">Uptrend: SAR &lt; Price • AF: 0.02 → 0.20</text>
              <text x="585" y="206" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="700">Downtrend: SAR &gt; Price • Accelerating Down</text>
            </svg>`,
            caption: {
              hu: "A Parabolic SAR zöld pontjai emelkedő trendben egyre meredekebben közelítenek az árhoz; keresztezéskor a SAR az előző csúcsra (EP) ugrik, és csökkenő trendbe fordul.",
              en: "Green uptrend SAR dots accelerate parabolically upward; upon price breach, SAR jumps to the prior Extreme Point (EP) and resets AF = 0.02 for the new downtrend.",
              zh: "上涨趋势中绿色 SAR 点位随 AF 增大呈抛物线加速上移；一旦价格跌破 SAR，指标翻转至前高极值点 EP 并重置 AF = 0.02。",
              de: "Im Aufwärtstrend nähern sich die grünen SAR-Punkte parabolisch dem Kurs; beim Durchbruch springt SAR auf das vorherige EP und setzt AF auf 0,02 zurück."
            }
          },
          {
            type: "code",
            title: { hu: "Parabolic SAR backtest.py — Rekurzív állapotgép", en: "Parabolic SAR backtest.py — Recursive State Machine", zh: "Parabolic SAR backtest.py — 递归状态机核心实现", de: "Parabolic SAR backtest.py — Rekursiver Zustandsautomat" },
            lang: "python",
            code: `def parabolic_sar(high, low, af_init=0.02, af_step=0.02, af_max=0.20):
    n = len(high)
    sar = np.zeros(n); trend = np.ones(n, dtype=int)
    ep, af = high[0], af_init
    sar[0] = low[0]
    for i in range(1, n):
        prev_sar = sar[i - 1]
        next_sar = prev_sar + af * (ep - prev_sar)
        if trend[i - 1] == 1:
            next_sar = min(next_sar, low[i - 1], low[max(0, i - 2)])
            if low[i] < next_sar:
                trend[i], sar[i], ep, af = -1, ep, low[i], af_init
            else:
                trend[i], sar[i] = 1, next_sar
                if high[i] > ep:
                    ep, af = high[i], min(af + af_step, af_max)
        else:
            next_sar = max(next_sar, high[i - 1], high[max(0, i - 2)])
            if high[i] > next_sar:
                trend[i], sar[i], ep, af = 1, ep, high[i], af_init
            else:
                trend[i], sar[i] = -1, next_sar
                if low[i] < ep:
                    ep, af = low[i], min(af + af_step, af_max)
    return sar, trend`
          },
          { type: "simulator", simId: "parabolicSarLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 05: Algorithmic Pattern Recognition — Bollinger Bands & RSI
  // =========================================================================
  {
    id: "ch5", num: "05", part: "p2", tagColor: "sky",
    sourceBadge: { hu: "II. Rész • #9 Bollinger Bands & #10 RSI Pattern", en: "Part II • #9 Bollinger Bands & #10 RSI Pattern", zh: "第二部分 • #9 布林带形态与 #10 RSI 头肩形态", de: "Teil II • #9 Bollinger-Bänder & #10 RSI-Muster" },
    shortTitle: { hu: "Bollinger W-Alj & RSI Fej-Váll", en: "Bollinger W & RSI H&S Patterns", zh: "布林带 W 底与 RSI 头肩形态", de: "Bollinger-W & RSI-SKS-Muster" },
    title: {
      hu: "05. Algoritmikus mintázatfelismerés: Bollinger-szalagok (W-alj) és RSI (Fej-váll)",
      en: "05. Algorithmic Pattern Recognition: Bollinger Bands (W-Bottom) & RSI (Head & Shoulders)",
      zh: "05. 算法形态识别：布林带双底（W 底）与 RSI 头肩形态",
      de: "05. Algorithmische Mustererkennung: Bollinger-Bänder (W-Boden) & RSI (Schulter-Kopf-Schulter)"
    },
    lead: {
      hu: "Az emberi szemnek triviális a W-alj és a fej-váll alakzat — de hogyan kódoljuk le gépileg? Bollinger-intervallumok, volatilitás-szűkülés (Squeeze) és mintázatfelismerés közvetlenül az RSI oszcillátoron.",
      en: "Human traders eyeball W-bottoms and head-and-shoulders effortlessly — how do machines detect them systematically? Band-anchored structural rules, volatility squeezes, and oscillator-domain pattern recognition on RSI.",
      zh: "人类交易员一眼就能看出 W 底和头肩顶，但机器如何精确量化识别？掌握以布林带为动态区间的结构化规则，以及直接在 RSI 振荡器曲线上识别头肩形态的算法框架。",
      de: "Das menschliche Auge erkennt W-Böden und Schulter-Kopf-Schulter sofort — wie erkennt der Algorithmus sie? Band-verankerte Strukturregeln, Volatilitäts-Squeezes und Mustererkennung direkt auf dem RSI."
    },
    sections: [
      {
        id: "ch5-s1", num: "5.1",
        title: {
          hu: "Bollinger-szalagok: volatilitási szűkülés, „walking the band” és gépi W-alj",
          en: "Bollinger Bands: Squeeze, Walking the Band & Programmatic W-Bottom",
          zh: "布林带三大维度：波动率收口、沿轨运行与算法 W 底识别",
          de: "Bollinger-Bänder: Squeeze, Walking the Band & programmatischer W-Boden"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>John Bollinger klasszikus indikátora három görbéből áll: a középső szalag a 20 napos mozgóátlag (<code>SMA₂₀</code>), a felső és alsó szalag pedig ettől ±2 gördülő szórásnyira (<code>±2σ₂₀</code>) helyezkedik el. A <code>Bollinger Bands Pattern Recognition backtest.py</code> kulcsötlete, hogy a szalagokat <strong>dinamikus koordinátarendszerként</strong> használja a klasszikus <strong>W-alj (Double Bottom)</strong> automatikus felismerésére:</p><p>(1) Az első mélypont (<code>L₁</code>) áttöri vagy megérinti az alsó szalagot; (2) a köztes felpattanás eléri a középső szalagot (<code>SMA₂₀</code>); (3) a második mélypont (<code>L₂</code>) megközelíti az alsó szalagot, de <em>erősebb belső támaszon</em> (az alsó szalag felett) fordul; (4) a középvonal feletti kitörés erősíti meg a vételi jelet.</p>",
              en: "<p>John Bollinger's indicator constructs three adaptive envelopes: a 20-bar moving average (<code>SMA₂₀</code>) framed by <code>±2σ₂₀</code> rolling standard deviations. The clever insight of <code>Bollinger Bands Pattern Recognition backtest.py</code> is using these bands as a <strong>dynamic coordinate frame</strong> to detect <strong>W-Bottoms (Double Bottoms)</strong> programmatically:</p><p>(1) First trough (<code>L₁</code>) pierces or tags the lower band; (2) middle reaction rallies back toward the mid band; (3) second trough (<code>L₂</code>) holds <em>above</em> the lower band (showing weakening selling pressure even if price is near <code>L₁</code>); (4) breakout above the mid-band neckline confirms the long entry.</p>",
              zh: "<p>John Bollinger 发明的布林带由 20 日均线（中轨）与上下 <code>±2σ₂₀</code> 滚动标准差轨道组成。<code>Bollinger Bands Pattern Recognition backtest.py</code> 的精妙之处在于把动态上下轨作为<strong>自适应坐标系</strong>，将难以编码的 <strong>W 底（双底）</strong>转化为可编程区间条件：</p><p>(1) 第一低点 <code>L₁</code> 跌破或触及下轨；(2) 中间反弹回到中轨附近；(3) 第二低点 <code>L₂</code> 止跌于下轨<em>上方</em>（表明抛压衰减）；(4) 再次放量突破中轨颈线即确认多头信号。</p>",
              de: "<p>John Bollingers Indikator besteht aus dem 20-Tage-Durchschnitt (<code>SMA₂₀</code>) sowie oberem und unterem Band im Abstand <code>±2σ₂₀</code>. <code>Bollinger Bands Pattern Recognition backtest.py</code> nutzt diese Bänder als <strong>dynamisches Koordinatensystem</strong> zur maschinellen Erkennung von <strong>W-Böden</strong>:</p><p>(1) Erstes Tief <code>L₁</code> durchstößt das untere Band; (2) Zwischenerholung bis zum Mittelband; (3) Zweites Tief <code>L₂</code> bleibt <em>oberhalb</em> des unteren Bandes; (4) Ausbruch über das Mittelband bestätigt den Kauf.</p>"
            }
          },
          {
            type: "formula",
            formula: "Mid_t = SMA_N(C_t),   Upper_t = Mid_t + k·σ_N(C_t),   Lower_t = Mid_t − k·σ_N(C_t)\nRS_t  = SMMA_14(Gain_t) / SMMA_14(Loss_t)   ⇒   RSI_t = 100 − 100 / (1 + RS_t)",
            caption: {
              hu: "Bollinger-szalagok (tipikusan N=20, k=2) és Welles Wilder 14 napos Relatív Erősség Indexe (RSI ∈ [0, 100]).",
              en: "Bollinger Bands (typically N=20, k=2) and Welles Wilder's 14-period Relative Strength Index (RSI ∈ [0, 100]).",
              zh: "布林带公式（通常 N=20, k=2）与 Welles Wilder 14 日相对强弱指标（RSI ∈ [0, 100]）。",
              de: "Bollinger-Bänder (typisch N=20, k=2) und Welles Wilders 14-Tage Relative Strength Index (RSI ∈ [0, 100])."
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 235" width="100%" style="max-width:760px;" xmlns="http://www.w3.org/2000/svg">
              <rect x="14" y="14" width="356" height="207" rx="12" fill="rgba(56,189,248,0.07)" stroke="#38bdf8" stroke-width="1.5"/>
              <text x="192" y="37" text-anchor="middle" fill="#38bdf8" font-size="12.6" font-weight="700">Bollinger Bands — W-Bottom Pattern</text>
              <path d="M36,78 Q120,66 190,74 T348,58" fill="none" stroke="#60a5fa" stroke-dasharray="4,3"/>
              <path d="M36,122 Q120,124 190,126 T348,104" fill="none" stroke="#fbbf24" stroke-width="1.6"/>
              <path d="M36,166 Q120,182 190,178 T348,150" fill="none" stroke="#60a5fa" stroke-dasharray="4,3"/>
              <path d="M44,108 L92,188 L156,124 L222,168 L286,98 L342,68" fill="none" stroke="#e2e8f0" stroke-width="2.4"/>
              <circle cx="92" cy="188" r="5" fill="#fb7185"/><text x="92" y="204" text-anchor="middle" fill="#fb7185" font-size="10">L₁ &lt; Lower</text>
              <circle cx="156" cy="124" r="4.5" fill="#fbbf24"/><text x="156" y="113" text-anchor="middle" fill="#fbbf24" font-size="10">Mid Peak</text>
              <circle cx="222" cy="168" r="5" fill="#2dd4bf"/><text x="222" y="196" text-anchor="middle" fill="#2dd4bf" font-size="10">L₂ &gt; Lower</text>
              <circle cx="286" cy="98" r="5.5" fill="#34d399"/><text x="315" y="96" fill="#34d399" font-size="10.5" font-weight="700">Breakout</text>

              <rect x="390" y="14" width="356" height="207" rx="12" fill="rgba(167,139,250,0.07)" stroke="#a78bfa" stroke-width="1.5"/>
              <text x="568" y="37" text-anchor="middle" fill="#a78bfa" font-size="12.6" font-weight="700">RSI Oscillator — Head &amp; Shoulders</text>
              <line x1="414" y1="68" x2="726" y2="68" stroke="#fb7185" stroke-dasharray="4,3"/>
              <text x="724" y="63" text-anchor="end" fill="#fb7185" font-size="9.5">RSI = 70 (OB)</text>
              <line x1="414" y1="168" x2="726" y2="168" stroke="#34d399" stroke-dasharray="4,3"/>
              <text x="724" y="180" text-anchor="end" fill="#34d399" font-size="9.5">RSI = 30 (OS)</text>
              <line x1="414" y1="128" x2="726" y2="128" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5,3"/>
              <text x="420" y="142" fill="#fbbf24" font-size="9.5">Neckline</text>
              <path d="M422,152 L472,88 L516,128 L566,54 L616,128 L660,92 L718,162" fill="none" stroke="#c084fc" stroke-width="2.4"/>
              <circle cx="472" cy="88" r="4.5" fill="#38bdf8"/><text x="472" y="79" text-anchor="middle" fill="#38bdf8" font-size="10">L-Shoulder</text>
              <circle cx="566" cy="54" r="5" fill="#fb7185"/><text x="566" y="48" text-anchor="middle" fill="#fb7185" font-size="10.5" font-weight="700">Head</text>
              <circle cx="660" cy="92" r="4.5" fill="#38bdf8"/><text x="660" y="83" text-anchor="middle" fill="#38bdf8" font-size="10">R-Shoulder</text>
              <circle cx="684" cy="128" r="5.5" fill="#fb7185"/><text x="706" y="122" fill="#fb7185" font-size="10" font-weight="700">Short!</text>
            </svg>`,
            caption: {
              hu: "Balra: Bollinger-szalaghoz rögzített W-alj (a 2. alj már az alsó szalag felett tart). Jobbra: közvetlenül az RSI sorozaton felismert Fej-Váll (Head & Shoulders) fordulati alakzat.",
              en: "Left: Bollinger Band-anchored W-Bottom (second trough holds inside lower band). Right: Head & Shoulders reversal detected directly in the RSI oscillator domain.",
              zh: "左图：以布林带下轨锚定的 W 底（次低点不破下轨）；右图：直接在 RSI 振荡器序列上检测到的头肩顶与颈线破位。",
              de: "Links: Band-verankerter W-Boden (zweites Tief oberhalb des unteren Bandes). Rechts: Schulter-Kopf-Schulter-Umkehr direkt im RSI-Oszillator."
            }
          }
        ]
      },
      {
        id: "ch5-s2", num: "5.2",
        title: {
          hu: "RSI 70/30 vs. oszcillátor-térbeli Fej-Váll mintázatfelismerés",
          en: "RSI 70/30 Thresholds vs. Oscillator-Domain Head & Shoulders",
          zh: "经典 RSI 70/30 超买超卖 vs 振荡器头肩形态检测",
          de: "RSI 70/30 Schwellen vs. Schulter-Kopf-Schulter im Oszillatorraum"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A klasszikus RSI szabály egyszerű: <code>RSI &gt; 70</code> túlvett (short/eladás), <code>RSI &lt; 30</code> túladott (long/vétel). Erős trendekben azonban az RSI hetekig ragadhat 70 felett („momentum persistence”), ezért a naiv 70/30 visszaesés-kereskedés korán shortolja a bikapiacot. A <code>RSI Pattern Recognition backtest.py</code> okos alternatívát mutat: a mintázatfelismerést magára az <strong>RSI görbére</strong> alkalmazza — lokális csúcsok és mélypontok (<code>Shoulder₁ &lt; Head &gt; Shoulder₂</code>, közel azonos nyakvonallal) segítségével azonosítja a lendület kimerülését.</p>",
              en: "<p>Classic RSI trading treats <code>RSI &gt; 70</code> as overbought and <code>RSI &lt; 30</code> as oversold. Yet in strong trends, RSI stays above 70 for weeks, punishing naive counter-trend shorts. <code>RSI Pattern Recognition backtest.py</code> applies structural pattern detection directly onto the <strong>RSI series itself</strong>: identifying local extrema forming a <strong>Head &amp; Shoulders</strong> (<code>Left Shoulder &lt; Head &gt; Right Shoulder</code> with symmetric neckline) to pinpoint momentum exhaustion.</p>",
              zh: "<p>经典 RSI 策略将 <code>RSI &gt; 70</code> 视为超买、<code>RSI &lt; 30</code> 视为超卖，但在单边牛市中 RSI 可能长期钝化在 70 以上导致逆势做空爆亏。<code>RSI Pattern Recognition backtest.py</code> 展示了更巧妙的范式：直接在 <strong>RSI 序列自身</strong>上搜索局部极值，识别左肩—头部—右肩与颈线结构来捕捉动量衰竭。</p>",
              de: "<p>Klassisches RSI-Trading wertet <code>RSI &gt; 70</code> als überkauft und <code>RSI &lt; 30</code> als überverkauft — in starken Trends bleibt der RSI jedoch wochenlang extrem. <code>RSI Pattern Recognition backtest.py</code> sucht daher direkt auf der <strong>RSI-Kurve</strong> nach lokalen Extrema einer <strong>Schulter-Kopf-Schulter-Formation</strong> zur Erkennung von Momentum-Erschöpfung.</p>"
            }
          },
          { type: "simulator", simId: "bbRsiPatternLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 06: Statistical Arbitrage & Cointegration — Pair Trading
  // =========================================================================
  {
    id: "ch6", num: "06", part: "p3", tagColor: "emerald",
    sourceBadge: { hu: "III. Rész • #2 Pair Trading (StatArb)", en: "Part III • #2 Pair Trading (StatArb)", zh: "第三部分 • #2 配对交易（统计套利）", de: "Teil III • #2 Pair Trading (StatArb)" },
    shortTitle: { hu: "Pair Trading & Kointegráció", en: "Pair Trading & Cointegration", zh: "配对交易与协整检验", de: "Pair Trading & Kointegration" },
    title: {
      hu: "06. Statisztikai arbitrázs és kointegráció: Pair Trading (Engle–Granger)",
      en: "06. Statistical Arbitrage & Cointegration: Pair Trading (Engle–Granger)",
      zh: "06. 统计套利与协整理论：配对交易与 Engle–Granger 两步法",
      de: "06. Statistische Arbitrage & Kointegration: Pair Trading (Engle–Granger)"
    },
    lead: {
      hu: "Miért nem elég a korreláció? A kointegráció mint „összeragadt párkapcsolat”, az Engle–Granger kétlépcsős teszt (OLS + ADF), z-score visszatérés az átlaghoz és a strukturális törés veszélye.",
      en: "Why high correlation fails while cointegration works: the Engle–Granger two-step procedure (OLS hedge ratio + ADF unit-root test), z-score spread trading, market neutrality, and cointegration breakdown risk.",
      zh: "为什么高相关性不等于可套利？深入掌握协整的经济学直觉、Engle–Granger 两步法（OLS 对冲比率 + ADF 单位根检验）、标准化 Z-Score 均值回归交易与协整破裂风险。",
      de: "Warum Korrelation täuscht und erst Kointegration trägt: Engle-Granger-Zweistufenverfahren (OLS-Hedge-Ratio + ADF-Test), Z-Score-Mean-Reversion und Risiko von Strukturbrüchen."
    },
    sections: [
      {
        id: "ch6-s1", num: "6.1",
        title: {
          hu: "Korreláció vs. Kointegráció és az Engle–Granger kétlépcsős módszer",
          en: "Correlation vs. Cointegration & The Engle–Granger Two-Step Method",
          zh: "相关性 vs 协整性：Engle–Granger 两步法全流程",
          de: "Korrelation vs. Kointegration & das Engle-Granger-Zweistufenverfahren"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A <strong>Pair Trading</strong> a statisztikai arbitrázs alapköve. Két nemstacionárius (<code>I(1)</code>) árfolyamsor, <code>Y_t</code> és <code>X_t</code> akkor <strong>kointegrált</strong>, ha létezik olyan <code>β</code> fedezeti arány (<em>hedge ratio</em>), amely mellett a lineáris kombinációjuk — a spread <code>ε_t = Y_t − α − β X_t</code> — <strong>stacionárius</strong> (<code>I(0)</code>), vagyis állandó átlag körül visszatérő (<em>mean-reverting</em>).</p><p>A <code>Pair trading backtest.py</code> Nobel-díjas ökonometriai eljárást (Robert Engle &amp; Clive Granger, 1987) alkalmaz: (1) OLS-regresszióval becsüli <code>β</code>-t és a maradéktagot (<code>ε_t</code>); (2) <strong>Augmented Dickey–Fuller (ADF)</strong> egységgyök-teszttel ellenőrzi, hogy <code>ε_t</code> stacionárius-e (<code>p &lt; 0.05</code>); (3) ha igen, standardizálja a spreadet (<code>z_t</code>), és <code>|z_t| &gt; 1σ</code> (vagy <code>2σ</code>) esetén megveszi az olcsó és shortolja a drága részvényt.</p>",
              en: "<p><strong>Pair Trading</strong> is the canonical statistical arbitrage strategy. Two non-stationary (<code>I(1)</code>) price series <code>Y_t</code> and <code>X_t</code> are <strong>cointegrated</strong> if there exists a hedge ratio <code>β</code> such that their spread <code>ε_t = Y_t − α − β X_t</code> is <strong>stationary</strong> (<code>I(0)</code>) and mean-reverting.</p><p><code>Pair trading backtest.py</code> implements the Nobel-winning <strong>Engle–Granger two-step method</strong> (1987): (1) run OLS of <code>Y</code> on <code>X</code> to obtain hedge ratio <code>β</code> and residuals <code>ε_t</code>; (2) run an <strong>Augmented Dickey–Fuller (ADF)</strong> unit-root test on <code>ε_t</code>; (3) if stationary, compute the standardized spread <code>z_t</code> and go long the undervalued leg / short the overvalued leg when <code>|z_t|</code> exceeds the <code>±1σ</code> or <code>±2σ</code> band.</p>",
              zh: "<p><strong>配对交易（Pair Trading）</strong>是统计套利的基石。若两只非平稳（<code>I(1)</code>）股价序列 <code>Y_t</code> 与 <code>X_t</code> 存在某个对冲比率 <code>β</code>，使其线性价差 <code>ε_t = Y_t − α − β X_t</code> 成为<strong>平稳均值回归序列</strong>（<code>I(0)</code>），则称二者存在<strong>协整关系</strong>。</p><p><code>Pair trading backtest.py</code> 实现了诺贝尔经济学奖得主 Engle 与 Granger 的<strong>两步法</strong>：(1) 对 <code>Y</code> 与 <code>X</code> 做 OLS 回归得到对冲系数 <code>β</code> 与残差 <code>ε_t</code>；(2) 对残差执行 <strong>ADF 单位根检验</strong>验证平稳性；(3) 标准化残差 <code>z_t</code>，当 <code>|z_t|</code> 突破 <code>±1σ</code>（或 <code>±2σ</code>）阈值时做多低估资产、做空高估资产。</p>",
              de: "<p><strong>Pair Trading</strong> ist die Urform der statistischen Arbitrage. Zwei nicht-stationäre (<code>I(1)</code>) Preisreihen <code>Y_t</code> und <code>X_t</code> sind <strong>kointegriert</strong>, wenn ein Hedge-Ratio <code>β</code> existiert, sodass der Spread <code>ε_t = Y_t − α − β X_t</code> <strong>stationär</strong> (<code>I(0)</code>) und mittelwertumkehrend ist.</p><p><code>Pair trading backtest.py</code> nutzt das <strong>Engle-Granger-Zweistufenverfahren</strong>: (1) OLS-Regression für <code>β</code> und Residuum <code>ε_t</code>; (2) <strong>ADF-Einheitswurzeltest</strong> auf <code>ε_t</code>; (3) Standardisierung zum Z-Score <code>z_t</code> und marktneutrale Long/Short-Positionen jenseits <code>±1σ</code> bzw. <code>±2σ</code>.</p>"
            }
          },
          {
            type: "formula",
            formula: "Step 1 (OLS):  Y_t = α + β·X_t + ε_t\nStep 2 (ADF):  Δε_t = γ·ε_{t−1} + ∑ δ_j Δε_{t−j} + u_t    (H₀: γ = 0 non-stationary; reject if p < 0.05)\nZ-Score:       z_t = (ε_t − μ_ε) / σ_ε    ⇒    z_t > +θ: Short Y, Long β·X  |  z_t < −θ: Long Y, Short β·X",
            caption: {
              hu: "Engle–Granger kétlépcsős teszt és piacsemleges z-score kereskedési szabály (Long olcsó, Short drága).",
              en: "Engle–Granger two-step cointegration test and market-neutral z-score mean-reversion rule.",
              zh: "Engle–Granger 两步协整检验与市场中性 Z-Score 均值回归交易规则。",
              de: "Engle-Granger-Kointegrationstest und marktneutrale Z-Score-Handelsregel."
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 235" width="100%" style="max-width:760px;" xmlns="http://www.w3.org/2000/svg">
              <rect x="14" y="14" width="356" height="207" rx="12" fill="rgba(52,211,153,0.07)" stroke="#34d399" stroke-width="1.5"/>
              <text x="192" y="37" text-anchor="middle" fill="#34d399" font-size="12.6" font-weight="700">Cointegrated Price Pair (Yₜ &amp; β·Xₜ)</text>
              <path d="M36,158 Q85,132 135,144 T235,96 T348,74" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
              <path d="M36,162 Q85,148 135,134 T235,112 T348,72" fill="none" stroke="#fbbf24" stroke-width="2.2"/>
              <line x1="135" y1="134" x2="135" y2="144" stroke="#fb7185" stroke-width="2.5"/>
              <line x1="235" y1="96" x2="235" y2="112" stroke="#34d399" stroke-width="2.5"/>
              <text x="192" y="196" text-anchor="middle" fill="currentColor" opacity="0.76" font-size="11">Both drift randomly (I(1)), yet stay tethered</text>
              <text x="192" y="211" text-anchor="middle" fill="#34d399" font-size="10.5">Spread εₜ = Yₜ − α − βXₜ is stationary I(0)</text>

              <rect x="390" y="14" width="356" height="207" rx="12" fill="rgba(45,212,191,0.07)" stroke="#2dd4bf" stroke-width="1.5"/>
              <text x="568" y="37" text-anchor="middle" fill="#2dd4bf" font-size="12.6" font-weight="700">Standardized Spread Z-Score Bands</text>
              <line x1="414" y1="74" x2="726" y2="74" stroke="#fb7185" stroke-dasharray="4,3"/>
              <text x="724" y="69" text-anchor="end" fill="#fb7185" font-size="9.5">+2σ (Short Y / Long X)</text>
              <line x1="414" y1="122" x2="726" y2="122" stroke="#94a3b8" stroke-dasharray="3,3"/>
              <text x="724" y="117" text-anchor="end" fill="#94a3b8" font-size="9.5">μ = 0 (Exit)</text>
              <line x1="414" y1="170" x2="726" y2="170" stroke="#34d399" stroke-dasharray="4,3"/>
              <text x="724" y="183" text-anchor="end" fill="#34d399" font-size="9.5">−2σ (Long Y / Short X)</text>
              <path d="M418,122 L455,95 L490,62 L528,120 L568,145 L605,182 L652,122 L690,104 L722,124" fill="none" stroke="#2dd4bf" stroke-width="2.3"/>
              <circle cx="490" cy="62" r="5" fill="#fb7185"/>
              <circle cx="528" cy="120" r="4.5" fill="#fbbf24"/>
              <circle cx="605" cy="182" r="5" fill="#34d399"/>
              <circle cx="652" cy="122" r="4.5" fill="#fbbf24"/>
              <text x="568" y="208" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10.5">Re-test ADF periodically — relationships break!</text>
            </svg>`,
            caption: {
              hu: "Balra: két nemstacionárius, de kointegrált részvény. Jobbra: a stacionárius spread z-score sávjai, belépési küszöbök (±2σ) és az átlaghoz való visszatéréskori zárás (μ = 0).",
              en: "Left: two I(1) cointegrated equities moving together. Right: stationary z-score spread with ±2σ mean-reversion entries and zero-crossing exits.",
              zh: "左图：两只协同演化的 I(1) 协整股票；右图：平稳价差 Z-Score 通道，触及 ±2σ 建仓、回归均值 0 轴平仓。",
              de: "Links: zwei kointegrierte I(1)-Aktien. Rechts: stationärer Z-Score-Spread mit ±2σ-Einstiegen und Mittelwert-Ausstieg."
            }
          },
          {
            type: "callout", variant: "warning",
            content: {
              hu: "<strong>Kointegráció-törés (Regime Breakdown):</strong> Ahogy a forrásrepó találóan fogalmaz, a kointegráció olyan, mint egy ragaszkodó párkapcsolat — de a legtöbb kapcsolat előbb-utóbb megszakad! Ha az egyik vállalat csődbe megy vagy felvásárolják, a spread soha nem tér vissza 0-ra, és a piacsemleges pozíció korlátlan veszteséget szenvedhet el. Rendszeres gördülő ADF-újratesztelés és stop-loss kötelező.",
              en: "<strong>Cointegration Breakdown Risk:</strong> As the source repo aptly notes, cointegration is like a clingy relationship — most eventually break. If one firm suffers a structural shock (bankruptcy, M&A, regulation), the spread diverges permanently. Always run rolling ADF re-checks and hard stop-losses.",
              zh: "<strong>协整破裂风险：</strong> 正如源仓库所比喻，协整好比亲密伴侣，但多数关系终会破裂。一旦其中一家公司发生退市、并购或基本面剧变，价差将永不回归。因此必须定期滚动复检 ADF 检验并设置硬止损。",
              de: "<strong>Risiko des Kointegrationsbruchs:</strong> Kointegration gleicht einer engen Beziehung — doch Strukturbrüche (Insolvenz, M&A) lassen den Spread dauerhaft divergieren. Rollierende ADF-Tests und harte Stop-Losses sind Pflicht."
            }
          },
          { type: "simulator", simId: "pairTradingLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 07: Petrocurrencies & Commodity FX — Oil Money & Ore Money Projects
  // =========================================================================
  {
    id: "ch7", num: "07", part: "p3", tagColor: "gold",
    sourceBadge: { hu: "III. Rész • #6 Oil Money & Ore Money Projects", en: "Part III • #6 Oil Money & Ore Money Projects", zh: "第三部分 • #6 石油货币与铁矿货币项目", de: "Teil III • #6 Oil Money & Ore Money Projekte" },
    shortTitle: { hu: "Oil Money & Ore Money (FX)", en: "Oil Money & Ore Money (FX)", zh: "石油货币与铁矿货币研究", de: "Oil Money & Ore Money (FX)" },
    title: {
      hu: "07. Nyersanyag-devizák, kauzalitás és rezsimváltások: Oil Money & Ore Money",
      en: "07. Petrocurrencies, Causality & Regime Shifts: Oil Money & Ore Money",
      zh: "07. 商品货币、因果检验与结构聚类：石油货币与铁矿货币项目",
      de: "07. Rohstoffwährungen, Kausalität & Regimewechsel: Oil Money & Ore Money"
    },
    lead: {
      hu: "Valóban az olajár mozgatja a NOK, RUB, CAD és COP árfolyamát? A látszólagos korreláció kritikája, K-Means rezsim-szegmentáció, R²-szűrt gördülő OLS és a nyersanyag-költséggörbe.",
      en: "Does crude oil truly drive NOK, RUB, CAD, and COP exchange rates? Critiquing spurious correlation and naive bootstrapping, K-Means regime clustering, R²-gated rolling OLS ±2σ trading, and commodity cost curves.",
      zh: "原油价格真的驱动挪威克朗、卢布、加元与哥伦比亚比索吗？剖析伪相关与破坏自相关的错误自助法，结合 K-Means 结构断点聚类、R² 过滤的滚动 OLS ±2σ 交易与全球商品成本曲线。",
      de: "Bewegt Öl wirklich NOK, RUB, CAD und COP? Kritik an Scheinkorrelation & naivem Bootstrapping, K-Means-Regime-Clustering, R²-gefiltertes rollierendes OLS-Trading und Rohstoff-Kostenkurven."
    },
    sections: [
      {
        id: "ch7-s1", num: "7.1",
        title: {
          hu: "Korreláció ≠ Kauzalitás: 4 olajdeviza + vasérc-devizák empíriája",
          en: "Correlation ≠ Causality: Empirical Audit of 4 Petrocurrencies & Iron Ore FX",
          zh: "相关性不等于因果性：四大石油货币与铁矿石货币实证剖析",
          de: "Korrelation ≠ Kausalität: Empirie von 4 Petrowährungen & Eisenerz-FX"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>Az <strong>Oil Money Project</strong> egy Bloomberg-cikk állítását teszteli szigorú ökonometriával: ha a kőolaj ára emelkedik, valóban automatikusan erősödnek az olajexportőr országok devizái? A projekt 4 devizapárt vizsgál saját regionális kőolaj-benchmarkjukkal szemben: <code>NOK/JPY vs. Brent</code>, <code>RUB/AUD vs. Urals</code>, <code>CAD/AUD vs. Western Canadian Select (WCS)</code> és <code>COP/AUD vs. Vasconia</code> — majd az <strong>Ore Money Project</strong> ugyanezt terjeszti ki a vasércre (<code>AUD/EUR, BRL/AUD, UAH/USD</code>).</p><p>Két éles statisztikai tanulság emelkedik ki: (1) a <strong>naiv bootstrapping tönkreteszi az idősoros autokorrelációt</strong>, hamis szignifikanciát gyártva; (2) a makrogazdasági kapcsolat nem állandó — szankciók, kamatciklusok vagy csővezeték-szűk keresztmetszetek miatt <strong>strukturális rezsimváltások</strong> történnek, amelyeket a projekt <strong>K-Means klaszterezéssel</strong> (Elbow + Silhouette módszerrel) és lépcsőzetes (stepwise) regresszióval bont szét!</p>",
              en: "<p>The <strong>Oil Money Project</strong> rigorously audits a popular Bloomberg thesis: do crude rallies reliably lift petrocurrencies? It tests four currency pairs against their local crude grades — <code>NOK/JPY vs. Brent</code>, <code>RUB/AUD vs. Urals</code>, <code>CAD/AUD vs. Western Canadian Select (WCS)</code>, and <code>COP/AUD vs. Vasconia</code> — while the companion <strong>Ore Money Project</strong> extends the framework to iron ore (<code>AUD/EUR, BRL/AUD, UAH/USD</code>).</p><p>Two sharp methodological lessons emerge: (1) <strong>naive i.i.d. bootstrapping destroys time-series autocorrelation</strong>, producing bogus p-values; (2) commodity–FX relationships undergo <strong>structural regime shifts</strong> (sanctions, monetary policy, pipeline bottlenecks), which the project uncovers via <strong>K-Means clustering</strong> (Elbow &amp; Silhouette scores) and stepwise regression.</p>",
              zh: "<p><strong>石油货币项目（Oil Money）</strong>以严谨计量方法检验彭博社经典论断：油价上涨是否必然推动产油国货币升值？项目系统对比了四组本地油种与汇率：<code>NOK/JPY vs Brent</code>、<code>RUB/AUD vs Urals</code>、<code>CAD/AUD vs WCS</code>、<code>COP/AUD vs Vasconia</code>，并在 <strong>铁矿货币项目（Ore Money）</strong>中拓展至铁矿石（<code>AUD/EUR, BRL/AUD, UAH/USD</code>）。</p><p>研究揭示了两大统计教训：(1) <strong>简单随机自助法（Bootstrapping）会破坏时间序列自相关</strong>，制造虚假显著性；(2) 商品与汇率的关系存在显著<strong>结构性机制切换</strong>（制裁、利率周期、输油管线瓶颈），项目借助 <strong>K-Means 聚类</strong>（手肘法 + 轮廓系数）与逐步回归识别不同市场体制。</p>",
              de: "<p>Das <strong>Oil-Money-Projekt</strong> prüft eine populäre Bloomberg-These ökonometrisch: Steigen Petrowährungen verlässlich mit dem Ölpreis? Analysiert werden <code>NOK/JPY vs. Brent</code>, <code>RUB/AUD vs. Urals</code>, <code>CAD/AUD vs. WCS</code> und <code>COP/AUD vs. Vasconia</code> sowie im <strong>Ore-Money-Projekt</strong> Eisenerz-Währungen (<code>AUD/EUR, BRL/AUD, UAH/USD</code>).</p><p>Zwei zentrale Lehren: (1) <strong>Naives Bootstrapping zerstört zeitliche Autokorrelation</strong>; (2) Sanktionen, Zinszyklen und Pipeline-Engpässe verursachen <strong>Regimewechsel</strong>, die das Projekt mittels <strong>K-Means-Clustering</strong> (Elbow &amp; Silhouette) und schrittweiser Regression aufdeckt.</p>"
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 235" width="100%" style="max-width:760px;" xmlns="http://www.w3.org/2000/svg">
              <defs><marker id="qarr7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#fbbf24"/></marker></defs>
              <rect x="14" y="20" width="220" height="194" rx="12" fill="rgba(251,191,36,0.07)" stroke="#fbbf24" stroke-width="1.5"/>
              <text x="124" y="43" text-anchor="middle" fill="#fbbf24" font-size="12.2" font-weight="700">1. K-Means Regime Split</text>
              <circle cx="72" cy="148" r="32" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-dasharray="3,2"/>
              <circle cx="168" cy="96" r="32" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-dasharray="3,2"/>
              <circle cx="62" cy="154" r="3.5" fill="#38bdf8"/><circle cx="78" cy="142" r="3.5" fill="#38bdf8"/><circle cx="84" cy="158" r="3.5" fill="#38bdf8"/>
              <circle cx="158" cy="92" r="3.5" fill="#34d399"/><circle cx="174" cy="86" r="3.5" fill="#34d399"/><circle cx="178" cy="105" r="3.5" fill="#34d399"/>
              <text x="124" y="198" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10.2">Pre-2016 vs Post-2017 Regimes</text>

              <line x1="234" y1="116" x2="262" y2="116" stroke="#fbbf24" stroke-width="2" marker-end="url(#qarr7)"/>

              <rect x="266" y="20" width="224" height="194" rx="12" fill="rgba(45,212,191,0.07)" stroke="#2dd4bf" stroke-width="1.5"/>
              <text x="378" y="43" text-anchor="middle" fill="#2dd4bf" font-size="12.2" font-weight="700">2. Rolling OLS Gate (R² &gt; 0.7)</text>
              <line x1="292" y1="166" x2="462" y2="76" stroke="#2dd4bf" stroke-width="2.2"/>
              <line x1="292" y1="142" x2="462" y2="52" stroke="#fb7185" stroke-dasharray="4,3"/>
              <line x1="292" y1="190" x2="462" y2="100" stroke="#34d399" stroke-dasharray="4,3"/>
              <text x="456" y="66" text-anchor="end" fill="#fb7185" font-size="9.5">+2σ</text>
              <text x="456" y="114" text-anchor="end" fill="#34d399" font-size="9.5">−2σ</text>
              <text x="378" y="198" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10.2">Trade only when OLS fit holds</text>

              <line x1="490" y1="116" x2="518" y2="116" stroke="#fbbf24" stroke-width="2" marker-end="url(#qarr7)"/>

              <rect x="522" y="20" width="224" height="194" rx="12" fill="rgba(167,139,250,0.07)" stroke="#a78bfa" stroke-width="1.5"/>
              <text x="634" y="43" text-anchor="middle" fill="#a78bfa" font-size="12.2" font-weight="700">3. Oil Money Backtest Rules</text>
              <text x="540" y="78" fill="#34d399" font-size="11" font-weight="700">• Entry: FX outside ±2σ band</text>
              <text x="540" y="106" fill="#38bdf8" font-size="11" font-weight="700">• Gate: R² &gt; 0.70 required</text>
              <text x="540" y="134" fill="#fbbf24" font-size="11" font-weight="700">• Time Stop: ≤ 10 days hold</text>
              <text x="540" y="162" fill="#fb7185" font-size="11" font-weight="700">• Price Stop: |ΔP| ≥ stop</text>
              <text x="634" y="198" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10.2">NOK/Brent • CAD/WCS • COP/VAS</text>
            </svg>`,
            caption: {
              hu: "Az Oil Money teljes kutatási-kereskedési csővezetéke: K-Means rezsim-szegmentáció → R² > 0,70 feltételű gördülő OLS → ±2σ belépés idő- és árstopokkal.",
              en: "The Oil Money quantamental pipeline: K-Means regime detection → R² > 0.70 gated rolling OLS → ±2σ FX divergence entries with time and price stops.",
              zh: "石油货币量化基本面全流程：K-Means 市场体制聚类 → R² > 0.70 过滤的滚动 OLS 回归 → ±2σ 汇率偏离建仓与时间/价格双止损。",
              de: "Die Oil-Money-Pipeline: K-Means-Regime-Erkennung → R² > 0,70 gefilterte rollierende OLS → ±2σ-FX-Signale mit Zeit- und Kurs-Stopp."
            }
          },
          {
            type: "code",
            title: { hu: "Oil Money Trading backtest.py — R²-szűrt gördülő ±2σ kereskedés", en: "Oil Money Trading backtest.py — R²-Gated Rolling ±2σ Logic", zh: "Oil Money Trading backtest.py — R² 过滤滚动 ±2σ 核心逻辑", de: "Oil Money Trading backtest.py — R²-gefilterte ±2σ-Logik" },
            lang: "python",
            code: `# Fit rolling OLS only when flat; require R^2 > 0.70 before setting +/- 2*sigma bands
m = sm.OLS(Y_window, sm.add_constant(X_window)).fit()
if m.rsquared > 0.70:
    sigma = np.std(Y_window - m.predict(sm.add_constant(X_window)))
    upper_2s = forecast + 2.0 * sigma
    lower_2s = forecast - 2.0 * sigma
    # Enter mean-reversion FX trade if actual FX breaches +/-2*sigma;
    # exit on mean reversion, holding_days > 10, or |price - entry| >= stop.`
          },
          { type: "simulator", simId: "oilMoneyLab" }
        ]
      }
    ]
  }
);
