window.QT = window.QT || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

window.QT.glossary = [
  // === 1. backtest_momentum (10) ===
  {
    id: "g_sharpe", cat: "backtest_momentum", ch: "ch0", ref: "CH00",
    term: { hu: "Sharpe-ráta", en: "Sharpe Ratio", zh: "夏普比率", de: "Sharpe Ratio" },
    math: "SR = (R_p − R_f) / σ_p",
    def: {
      hu: "Kockázattal korrigált többlethozam egységnyi teljes volatilitásra vetítve.",
      en: "Excess return per unit of total return volatility.",
      zh: "每承受一单位总波动率所获得的超额收益。",
      de: "Überrendite pro Einheit Gesamtvolatilität."
    },
    trap: {
      hu: "A Sharpe egyaránt bünteti a felfelé és lefelé irányuló kiugrásokat, és elrejti a vastag farkú (fat-tail) összeomlásokat.",
      en: "Penalizes upside spikes identically to crashes and understates fat-tail skewness.",
      zh: "对正向暴涨和暴跌施加同等惩罚，容易低估厚尾风险。",
      de: "Bestraft Aufwärtssprünge genauso wie Crashs und unterschätzt Fat-Tail-Risiken."
    }
  },
  {
    id: "g_sortino", cat: "backtest_momentum", ch: "ch0", ref: "CH00",
    term: { hu: "Sortino-ráta", en: "Sortino Ratio", zh: "索提诺比率", de: "Sortino Ratio" },
    math: "Sortino = (R_p − R_f) / σ_downside",
    def: {
      hu: "Csak a célküszöb (pl. 0%) alatti lefelé irányuló szórást bünteti.",
      en: "Excess return divided strictly by downside semi-deviation below a target.",
      zh: "仅以低于目标收益的下行标准差作为风险分母。",
      de: "Überrendite bezogen ausschließlich auf die Abwärts-Semivolatilität."
    },
    trap: {
      hu: "Kevés negatív nap esetén a nevező alulbecsült lehet, irreálisan magas Sortino-értéket adva.",
      en: "With very few losing periods in a short backtest, downside deviation is noisily underestimated.",
      zh: "短周期回测若亏损样本极少，下行标准差会被严重低估。",
      de: "Bei wenigen Verlusttagen in kurzen Backtests wird die Abwärtsstreuung stark unterschätzt."
    }
  },
  {
    id: "g_omega", cat: "backtest_momentum", ch: "ch0", ref: "CH00",
    term: { hu: "Omega-ráta", en: "Omega Ratio", zh: "欧米茄比率", de: "Omega Ratio" },
    math: "Ω(τ) = ∑ max(r_t − τ, 0) / ∑ max(τ − r_t, 0)",
    def: {
      hu: "A τ hozamküszöb feletti nyereségek és alatti veszteségek aránya, amely minden magasabb momentumot figyelembe vesz.",
      en: "Probability-weighted ratio of gains above threshold τ to losses below τ, capturing all distribution moments.",
      zh: "阈值 τ 以上收益总和与以下亏损总和之比，完整纳入偏度与峰度。",
      de: "Verhältnis der Gewinne oberhalb von τ zu Verlusten unterhalb von τ inkl. höherer Momente."
    },
    trap: {
      hu: "Két stratégia Omega-rátáját csak azonos τ küszöb mellett szabad összehasonlítani.",
      en: "Omega values are only comparable across strategies evaluated at the exact same threshold τ.",
      zh: "仅在相同阈值 τ 下比较不同策略的欧米茄比率才有意义。",
      de: "Omega-Werte sind nur bei identischer Schwelle τ vergleichbar."
    }
  },
  {
    id: "g_mdd", cat: "backtest_momentum", ch: "ch0", ref: "CH00",
    term: { hu: "Maximális visszaesés (MDD)", en: "Maximum Drawdown (MDD)", zh: "最大回撤 (MDD)", de: "Maximum Drawdown (MDD)" },
    math: "MDD = min_t (V_t − max_{s≤t} V_s) / max_{s≤t} V_s",
    def: {
      hu: "A tőkegörbe legnagyobb csúcstól mélypontig tartó százalékos esése.",
      en: "Largest peak-to-trough percentage decline in portfolio equity.",
      zh: "资金曲线从历史最高点到后续最低点的最大百分比跌幅。",
      de: "Größter prozentualer Rückgang vom Höchststand bis zum Tiefpunkt."
    },
    trap: {
      hu: "Egy −50%-os drawdown ledolgozásához +100% hozam szükséges — a veszteség aszimmetrikus!",
      en: "Recovering from a −50% drawdown requires +100% gain — compounding losses is painfully asymmetric.",
      zh: "回撤 −50% 需要 +100% 的涨幅才能回本，亏损复利具有强烈不对称性。",
      de: "Nach −50 % Drawdown sind +100 % Gewinn nötig, um wieder den Ausgangswert zu erreichen."
    }
  },
  {
    id: "g_friction", cat: "backtest_momentum", ch: "ch0", ref: "CH00",
    term: { hu: "Súrlódásmentes feltevés", en: "Frictionless Assumption", zh: "无摩擦假设", de: "Reibungsfreie Annahme" },
    math: "Slippage = 0,  Commission = 0,  Spread = 0",
    def: {
      hu: "Ideális backtest feltevés, amely elhanyagolja a spreadet, jutalékot, csúszást és likviditási korlátot.",
      en: "Idealized backtest assumption ignoring bid-ask spread, brokerage fees, market impact, and slippage.",
      zh: "忽略买卖价差、佣金、滑点与流动性冲击的理想化回测前提。",
      de: "Idealisierte Backtest-Annahme ohne Spread, Gebühren, Slippage und Markt-Impact."
    },
    trap: {
      hu: "Magas kereskedési gyakoriságnál a valós súrlódás pillanatok alatt lenullázza a látszólagos alfát.",
      en: "High-turnover alpha routinely turns deeply negative once realistic 5–15 bps round-trip costs are added.",
      zh: "高频换手策略叠加真实交易成本后常由盈转亏。",
      de: "Bei hohem Umschlag vernichten reale Transaktionskosten scheinbares Alpha rasch."
    }
  },
  {
    id: "g_macd", cat: "backtest_momentum", ch: "ch1", ref: "CH01",
    term: { hu: "MACD Oszcillátor", en: "MACD Oscillator", zh: "MACD 振荡器", de: "MACD-Oszillator" },
    math: "MACD_t = EMA_{12}(C_t) − EMA_{26}(C_t)",
    def: {
      hu: "Rövid és hosszú mozgóátlag különbsége, amely a trend lendületét és irányváltását méri.",
      en: "Difference between fast and slow moving averages measuring directional momentum.",
      zh: "快慢移动平均线之差，用于刻画价格趋势动量与转向。",
      de: "Differenz zwischen schnellem und langsamem Durchschnitt als Momentum-Maß."
    },
    trap: {
      hu: "Oldalazó (range-bound) piacon a késleltetés miatt sorozatos hamis keresztezéseket (whipsaw) termel.",
      en: "In sideways markets, moving-average lag causes chronic whipsaw losses.",
      zh: "在横盘震荡市中滞后性极易导致频繁来回止损。",
      de: "In Seitwärtsmärkten führt die Verzögerung zu häufigen Fehlsignalen (Whipsaws)."
    }
  },
  {
    id: "g_awesome", cat: "backtest_momentum", ch: "ch1", ref: "CH01",
    term: { hu: "Awesome Oscillator (AO)", en: "Awesome Oscillator (AO)", zh: "动量震荡指标 (AO)", de: "Awesome Oscillator (AO)" },
    math: "AO_t = SMA_5((H+L)/2) − SMA_{34}((H+L)/2)",
    def: {
      hu: "Bill Williams középár-alapú 5/34 momentum oszcillátora, amely támogatja a Saucer és Twin Peaks mintákat.",
      en: "Bill Williams' 5/34 midpoint momentum oscillator supporting Saucer and Twin Peaks signals.",
      zh: "比尔·威廉姆斯基于中位价 (H+L)/2 的 5/34 动量指标，支持茶托与双峰信号。",
      de: "Bill Williams' 5/34-Mittelpreis-Oszillator für Saucer- und Twin-Peaks-Signale."
    },
    trap: {
      hu: "A gyorsabb Saucer-reakció nem garantál magasabb Sharpe-rátát — mindig kontrollcsoporttal teszteld!",
      en: "Faster reaction via Saucer signals does not guarantee higher Sharpe than slower MACD.",
      zh: "茶托信号更灵敏但不一定优于经典 MACD，需同样本对照检验。",
      de: "Schnellere Saucer-Signale garantieren kein besseres Sharpe Ratio als langsamer MACD."
    }
  },
  {
    id: "g_saucer", cat: "backtest_momentum", ch: "ch1", ref: "CH01",
    term: { hu: "Saucer (Csészealj) jelzés", en: "Saucer Signal", zh: "茶托信号 (Saucer)", de: "Saucer-Signal" },
    math: "AO_t > 0 ∧ AO_{t-2} > AO_{t-1} > 0 ∧ AO_t > AO_{t-1}",
    def: {
      hu: "Az Awesome Oscillator 3 gyertyás lendület-újjáéledési mintája a nullvonal felett (bika) vagy alatt (medve).",
      en: "Three-bar momentum re-acceleration pattern on AO above zero (bullish) or below zero (bearish).",
      zh: "AO 指标在零轴上方（多头）或下方（空头）的三柱缩量回调再加速形态。",
      de: "Drei-Kerzen-Momentum-Wiederbeschleunigung im AO ober- oder unterhalb der Nulllinie."
    },
    trap: {
      hu: "Ha a jelzés túl közel van a nullvonalhoz, a trendgyengülés már előrehaladott lehet.",
      en: "Saucers forming barely above zero often break down into zero-line bearish crosses.",
      zh: "紧贴零轴形成的茶托形态容易失效并演变为下穿零轴。",
      de: "Nahe der Nulllinie gebildete Saucer kippen oft schnell in ein Gegensignal."
    }
  },
  {
    id: "g_heikin", cat: "backtest_momentum", ch: "ch2", ref: "CH02",
    term: { hu: "Heikin-Ashi gyertya", en: "Heikin-Ashi Candlestick", zh: "平均 K 线 (Heikin-Ashi)", de: "Heikin-Ashi-Kerze" },
    math: "HA_C = (O+H+L+C)/4,  HA_O_t = (HA_O_{t-1}+HA_C_{t-1})/2",
    def: {
      hu: "Rekurzív átlagolású japán gyertyaábrázolás a piaci zaj kiszűrésére és trendek kiemelésére.",
      en: "Recursively averaged Japanese candlestick transformation that filters noise and highlights trend runs.",
      zh: "通过递归均值滤波平滑短期噪音、凸显连续趋势的日本平均 K 线。",
      de: "Rekursiv geglättete Kerzendarstellung zur Rauschunterdrückung in Trends."
    },
    trap: {
      hu: "Soha ne számolj PnL-t HA árakon — a valódi megbízások mindig a nyers piaci áron teljesülnek!",
      en: "Never backtest fills on synthetic HA prices; always execute at actual OHLC market prices.",
      zh: "切勿用合成 HA 价格撮合回测，盈亏必须基于真实市场价格计算。",
      de: "Niemals zu synthetischen HA-Kursen abrechnen — Trades erfolgen immer zum echten Marktpreis!"
    }
  },
  {
    id: "g_shooting_star", cat: "backtest_momentum", ch: "ch2", ref: "CH02",
    term: { hu: "Shooting Star & Hammer család", en: "Shooting Star & Hammer Family", zh: "流星线与锤子线家族", de: "Shooting Star & Hammer-Familie" },
    math: "UpperWick ≥ 2·|O − C|,  LowerWick ≤ 0.2·|O − C|",
    def: {
      hu: "Hosszú kanócú, kis testű egygyertyás fordulati alakzatok (Shooting Star, Hammer, Inverted Hammer, Hanging Man).",
      en: "Single-bar long-wick, small-body reversal patterns whose meaning depends on prior trend direction.",
      zh: "长影线小实体的单根反转形态，含义取决于所处趋势顶部还是底部。",
      de: "Einzelkerzen-Umkehrmuster mit langem Docht und kleinem Körper, abhängig vom Vortrend."
    },
    trap: {
      hu: "A merev tankönyvi arányok szinte sosem teljesülnek valós adaton; gyakorlatban finom paraméterlazítás kell.",
      en: "Strict textbook inequalities fire almost never on live data; controlled threshold relaxation is needed.",
      zh: "严苛的教科书条件在实盘中极少触发，通常需要适度放宽比例阈值。",
      de: "Strenge Lehrbuchbedingungen treten selten auf; maßvolle Lockerung ist nötig."
    }
  },

  // === 2. breakout_patterns (10) ===
  {
    id: "g_london", cat: "breakout_patterns", ch: "ch3", ref: "CH03",
    term: { hu: "London Breakout", en: "London Breakout", zh: "伦敦开盘突破", de: "London Breakout" },
    math: "Upper = max(H_{07:00..07:59}),  Lower = min(L_{07:00..07:59})",
    def: {
      hu: "Napon belüli FX nyitósáv-kitörés a londoni nyitás (GMT 08:00) előtti utolsó ázsiai óra sávjára építve.",
      en: "Intraday FX opening range breakout anchored to the pre-London GMT 07:00–07:59 hour.",
      zh: "以伦敦开盘前 GMT 07:00–07:59 一小时高低点构建通道的外汇日内突破策略。",
      de: "Intraday-FX-Ausbruch auf Basis der Vorbörsen-Stunde GMT 07:00–07:59 vor London-Start."
    },
    trap: {
      hu: "A nyári/téli időszámítás (BST vs. GMT) 1 órával eltolja a londoni nyitást — elrontott időzóna = hamis jel!",
      en: "Daylight Saving Time (BST vs. GMT) shifts London open by 1 hour — timezone bugs ruin FX backtests.",
      zh: "英国夏令时（BST）会导致开盘时间偏移 1 小时，时区未对齐将彻底破坏策略。",
      de: "Sommerzeit (BST vs. GMT) verschiebt den London-Start um 1 Stunde."
    }
  },
  {
    id: "g_dual_thrust", cat: "breakout_patterns", ch: "ch3", ref: "CH03",
    term: { hu: "Dual Thrust", en: "Dual Thrust", zh: "Dual Thrust 策略", de: "Dual Thrust" },
    math: "R = max(HH − LC, HC − LL);  U = O + k₁R,  L = O − k₂R",
    def: {
      hu: "N-napos előzményből számolt aszimmetrikus nyitósáv-kitörési és nap végi zárású stratégia.",
      en: "Asymmetric N-day range breakout with intraday reversal and end-of-day flat liquidation.",
      zh: "基于前 N 日振幅构建非对称上下轨、支持日内反手与收盘平仓的经典突破模型。",
      de: "Asymmetrischer N-Tage-Ausbruch mit Intraday-Umkehr und EOD-Glattstellung."
    },
    trap: {
      hu: "A k₁, k₂ paraméterek túloptimalizálása (grid search) egyetlen részvényre könnyen curve-fittinghez vezet.",
      en: "Grid-searching k₁ and k₂ on a single asset quickly overfits historical noise.",
      zh: "在单一品种上暴力网格搜索 k₁、k₂ 极易造成参数过拟合。",
      de: "Grid-Search über k₁ und k₂ auf nur einem Asset führt schnell zu Overfitting."
    }
  },
  {
    id: "g_eod_flat", cat: "breakout_patterns", ch: "ch3", ref: "CH03",
    term: { hu: "Nap végi zárás (EOD Flat)", en: "End-of-Day Liquidation (EOD Flat)", zh: "日终强平 (EOD Flat)", de: "EOD-Glattstellung" },
    math: "Position(T_close) = 0",
    def: {
      hu: "Minden napon belüli pozíció lezárása tőzsdezárás előtt az éjszakai réskockázat (overnight gap) kiiktatására.",
      en: "Flattening all intraday positions before market close to eliminate overnight gap risk.",
      zh: "收盘前清空所有日内仓位以彻底规避隔夜跳空风险。",
      de: "Schließen aller Positionen vor Handelsschluss zur Vermeidung von Overnight-Gap-Risiko."
    },
    trap: {
      hu: "Kiküszöböli az éjszakai réseket, de megduplázza a tranzakciós költségeket többnapos trendeknél.",
      en: "Avoids overnight shocks but increases turnover and transaction costs during multi-day trends.",
      zh: "虽能避免隔夜跳空，但在跨日大趋势中会增加重复进出的手续费。",
      de: "Vermeidet Overnight-Gaps, erhöht jedoch Handelskosten in mehrtägigen Trends."
    }
  },
  {
    id: "g_psar", cat: "breakout_patterns", ch: "ch4", ref: "CH04",
    term: { hu: "Parabolic SAR", en: "Parabolic SAR", zh: "抛物线转向指标 (SAR)", de: "Parabolic SAR" },
    math: "SAR_{t+1} = SAR_t + AF_t · (EP_t − SAR_t)",
    def: {
      hu: "Welles Wilder rekurzív, parabolikusan gyorsuló trendkövető és stop-and-reverse rendszere.",
      en: "Welles Wilder's recursive, parabolically accelerating trailing stop-and-reverse indicator.",
      zh: "Welles Wilder 提出的递归抛物线加速止损与反转指标。",
      de: "Welles Wilders rekursiver, parabolisch beschleunigender Trailing-Stop-Indikator."
    },
    trap: {
      hu: "A kétgyertyás clamping kihagyása hibásan korai trendfordulókat generál minden visszatesztnél.",
      en: "Omitting prior two-bar clamping triggers premature reversals on normal pullbacks.",
      zh: "遗漏前两柱高低点钳位会导致正常回调时过早触发假翻转。",
      de: "Ohne Zwei-Kerzen-Clamping entstehen bei normalen Rücksetzern vorzeitige Fehlsignale."
    }
  },
  {
    id: "g_af_ep", cat: "breakout_patterns", ch: "ch4", ref: "CH04",
    term: { hu: "Gyorsulási tényező (AF) & Extrém pont (EP)", en: "Acceleration Factor (AF) & Extreme Point (EP)", zh: "加速因子 (AF) 与极值点 (EP)", de: "Beschleunigungsfaktor (AF) & Extrempunkt (EP)" },
    math: "AF ∈ [0.02, 0.20],  ΔAF = +0.02 per new EP",
    def: {
      hu: "Az EP a folyamatban lévő trend csúcsa/mélypontja; minden új EP növeli az AF-et, közelebb húzva a stopot.",
      en: "EP tracks the running trend extreme; each new extreme increments AF to tighten the trailing stop.",
      zh: "EP 记录当前趋势最高/最低极值；每创新极值就递增 AF 以收紧止损距离。",
      de: "EP speichert das aktuelle Trendextrem; jedes neue EP erhöht AF und zieht den Stop enger."
    },
    trap: {
      hu: "Túl nagy AF_max (>0.25) túl szorosra húzza a stopot és idő előtt kiszór az erős trendből.",
      en: "Excessive AF_max tightens stops too aggressively, ejecting trades mid-trend.",
      zh: "AF 上限设得过高会导致止损过紧，在主升浪中途被提前震出。",
      de: "Zu hohes AF_max zieht den Stop zu eng und wirft Trader vorzeitig aus dem Trend."
    }
  },
  {
    id: "g_bb", cat: "breakout_patterns", ch: "ch5", ref: "CH05",
    term: { hu: "Bollinger-szalagok", en: "Bollinger Bands", zh: "布林带 (Bollinger Bands)", de: "Bollinger-Bänder" },
    math: "Upper/Lower = SMA_{20} ± 2·σ_{20}",
    def: {
      hu: "Mozgóátlag köré rajzolt adaptív volatilitási sáv, amely szűküléssel és tágulással jelzi a rezsimváltást.",
      en: "Adaptive volatility envelope around a moving average tracking contractions (squeezes) and expansions.",
      zh: "围绕均线构建的动态标准差通道，用于衡量波动率收口与扩张。",
      de: "Adaptiver Volatilitätskanal um einen Durchschnitt für Squeezes und Ausbrüche."
    },
    trap: {
      hu: "A felső szalag megérintése NEM automatikus eladási jel — erős trendben az ár „sétál a szalagon” (walking the band).",
      en: "Tagging the upper band is NOT an automatic sell signal — strong trends 'walk the band'.",
      zh: "触及上轨绝不等于必须做空——强趋势中价格会持续“沿轨运行”。",
      de: "Das Berühren des oberen Bandes ist kein automatisches Verkaufssignal ('Walking the Band')."
    }
  },
  {
    id: "g_bb_squeeze", cat: "breakout_patterns", ch: "ch5", ref: "CH05",
    term: { hu: "Bollinger Squeeze & W-Alj", en: "Bollinger Squeeze & W-Bottom", zh: "布林带收口与 W 底形态", de: "Bollinger Squeeze & W-Boden" },
    math: "BandWidth_t = (Upper_t − Lower_t) / Mid_t",
    def: {
      hu: "A szalagszélesség összehúzódása közelgő kitörést jelez; a W-aljban a 2. mélypont már az alsó szalag felett marad.",
      en: "Band contraction foreshadows volatility expansion; W-bottom confirms reversal when the second trough holds inside the lower band.",
      zh: "带宽收窄预示变盘；W 底要求第二次探底稳守布林下轨上方，显示跌势衰竭。",
      de: "Bandverengung kündigt Volatilität an; beim W-Boden bleibt das zweite Tief über dem unteren Band."
    },
    trap: {
      hu: "A Squeeze megmutatja, hogy jön a nagy mozgás, de az irányát önmagában nem árulja el.",
      en: "A squeeze forecasts volatility expansion, NOT its direction.",
      zh: "布林带收口只预示即将爆发大波动，并不指明向上还是向下。",
      de: "Ein Squeeze prognostiziert steigende Volatilität, nicht die Richtung."
    }
  },
  {
    id: "g_rsi", cat: "breakout_patterns", ch: "ch5", ref: "CH05",
    term: { hu: "Relatív Erősség Index (RSI)", en: "Relative Strength Index (RSI)", zh: "相对强弱指标 (RSI)", de: "Relative Strength Index (RSI)" },
    math: "RSI = 100 − 100 / (1 + AvgGain_{14} / AvgLoss_{14})",
    def: {
      hu: "0 és 100 közé skálázott momentum-oszcillátor, amely az átlagos nyereségek és veszteségek arányát méri.",
      en: "Bounded [0, 100] momentum oscillator comparing smoothed upward gains to downward losses.",
      zh: "归一化到 [0, 100] 区间的动量振荡器，刻画涨跌幅相对强弱。",
      de: "Auf [0, 100] normierter Momentum-Oszillator aus geglätteten Gewinnen und Verlusten."
    },
    trap: {
      hu: "Erős bikapiacon az RSI hetekig maradhat 70 felett — a vak 70-es shortolás súlyos veszteséget okoz.",
      en: "In powerful bull runs RSI stays above 70 for weeks; mechanical overbought shorting bleeds capital.",
      zh: "强趋势行情下 RSI 会长期处于 70 以上高位钝化，机械做空风险极高。",
      de: "In starken Bullenmärkten bleibt der RSI lange über 70 — blindes Shorten ist gefährlich."
    }
  },
  {
    id: "g_rsi_hs", cat: "breakout_patterns", ch: "ch5", ref: "CH05",
    term: { hu: "RSI Fej-Váll mintázat", en: "RSI Head & Shoulders Pattern", zh: "RSI 振荡器头肩形态", de: "RSI Schulter-Kopf-Schulter" },
    math: "Peak(L) < Peak(Head) > Peak(R),  Neckline break",
    def: {
      hu: "Strukturális csúcs-mélypont mintázatfelismerés közvetlenül a normalizált RSI sorozaton.",
      en: "Structural extrema pattern detection applied directly to the bounded RSI oscillator series.",
      zh: "直接在有界 RSI 序列上搜索局部极值构成的头肩顶/底结构。",
      de: "Strukturelle Extremwert-Mustererkennung direkt auf der normierten RSI-Zeitreihe."
    },
    trap: {
      hu: "A lokális csúcsok definíciója (ablakméret) look-ahead hibát okozhat, ha jövőbeli gyertyákkal keresünk csúcsot!",
      en: "Defining local peaks using future bars introduces look-ahead bias unless confirmation lag is enforced.",
      zh: "若用未来 K 线确认局部高点，将引入严重的前视偏差（look-ahead bias）。",
      de: "Die Erkennung lokaler Gipfel mit zukünftigen Kerzen erzeugt Look-Ahead-Bias!"
    }
  },
  {
    id: "g_lookahead", cat: "breakout_patterns", ch: "ch5", ref: "CH05",
    term: { hu: "Előretekintési torzítás (Look-Ahead Bias)", en: "Look-Ahead Bias", zh: "前视偏差 (Look-Ahead Bias)", de: "Look-Ahead-Bias" },
    math: "Signal_t uses info from s > t (INVALID)",
    def: {
      hu: "Olyan jövőbeli információ véletlen felhasználása a backtestben, amely a döntés pillanatában még nem volt ismert.",
      en: "Accidentally using future data (full-sample mean/std, centered extrema, or future closes) in historical signals.",
      zh: "回测中无意使用未来信息（如全样本均值标准差或未来极值），导致虚高回测收益。",
      de: "Versehentliche Nutzung zukünftiger Daten (z. B. Gesamtstichproben-Std) bei historischen Signalen."
    },
    trap: {
      hu: "A teljes adatsorra számolt z-score vagy skálázás klasszikus rejtett look-ahead hiba — használj gördülő ablakot!",
      en: "Standardizing spreads with full-sample μ and σ leaks future prices; always use expanding/rolling windows.",
      zh: "用全样本均值方差做 Z-Score 标准化会泄露未来信息，务必改用滚动窗口。",
      de: "Standardisierung mit Gesamt-μ und -σ leakt Zukunftswissen — stets rollierende Fenster nutzen!"
    }
  },

  // === 3. statarb_macro (10) ===
  {
    id: "g_coint", cat: "statarb_macro", ch: "ch6", ref: "CH06",
    term: { hu: "Kointegráció", en: "Cointegration", zh: "协整 (Cointegration)", de: "Kointegration" },
    math: "Y_t, X_t ~ I(1)  ∧  ε_t = Y_t − α − βX_t ~ I(0)",
    def: {
      hu: "Két nemstacionárius idősor közötti hosszú távú egyensúlyi kapcsolat, amelynek lineáris kombinációja stacionárius.",
      en: "Long-run equilibrium binding two non-stationary I(1) series so their spread is stationary I(0).",
      zh: "两个非平稳 I(1) 序列之间存在长期均衡，其线性价差为平稳 I(0) 序列。",
      de: "Langfristiges Gleichgewicht zweier I(1)-Reihen mit stationärem Spread I(0)."
    },
    trap: {
      hu: "Magas hozamkorreláció NEM jelent kointegrációt: két 0,95 korrelációjú részvény ára korlátlanul szétnyílhat!",
      en: "High return correlation does NOT imply cointegration; correlated prices can drift arbitrarily far apart.",
      zh: "高相关性绝不等于协整，两只高度相关的股票价格仍可能永久背离。",
      de: "Hohe Korrelation bedeutet keine Kointegration — korrelierte Kurse können dauerhaft auseinanderdriften."
    }
  },
  {
    id: "g_eg", cat: "statarb_macro", ch: "ch6", ref: "CH06",
    term: { hu: "Engle–Granger kétlépcsős teszt", en: "Engle–Granger Two-Step Test", zh: "Engle–Granger 两步法", de: "Engle-Granger-Zweistufentest" },
    math: "1) OLS: Y = α + βX + ε    2) ADF test on ε̂_t",
    def: {
      hu: "OLS fedezeti arány becsléséből és a maradéktag egységgyök-tesztjéből álló kointegrációs eljárás.",
      en: "Two-step test estimating hedge ratio β by OLS and checking residual stationarity via ADF.",
      zh: "第一步 OLS 估计对冲比率 β，第二步对残差执行 ADF 单位根检验的经典协整检验。",
      de: "Zweistufenverfahren aus OLS-Schätzung des Hedge-Ratios und ADF-Test der Residuen."
    },
    trap: {
      hu: "Az OLS aszimmetrikus: Y~X és X~Y eltérő β-t és ADF p-értéket adhat! Több eszközhöz Johansen-teszt kell.",
      en: "OLS is asymmetric (Y on X ≠ X on Y); for >2 assets use the Johansen trace/eigenvalue test.",
      zh: "OLS 具有方向不对称性（Y 对 X 与 X 对 Y 结果可能不同）；多资产应采用 Johansen 检验。",
      de: "OLS ist asymmetrisch (Y auf X ≠ X auf Y); für mehr als 2 Assets dient der Johansen-Test."
    }
  },
  {
    id: "g_adf", cat: "statarb_macro", ch: "ch6", ref: "CH06",
    term: { hu: "Augmented Dickey–Fuller (ADF) teszt", en: "Augmented Dickey–Fuller (ADF) Test", zh: "增广迪基-富勒检验 (ADF)", de: "Augmented-Dickey-Fuller-Test (ADF)" },
    math: "Δε_t = γ ε_{t-1} + ∑ δ_j Δε_{t-j} + u_t   (H₀: γ = 0)",
    def: {
      hu: "Egységgyök-próba a stacionaritás ellenőrzésére; H₀ elutasítása (negatív t-statisztika, p < 0.05) igazolja az átlaghoz való visszatérést.",
      en: "Unit-root hypothesis test; rejecting H₀ (γ < 0, p < 0.05) provides statistical evidence of stationarity.",
      zh: "检验时间序列是否存在单位根；拒绝原假设（p < 0.05）支持序列平稳与均值回归。",
      de: "Einheitswurzeltest; Ablehnung von H₀ (p < 0,05) spricht für Stationarität."
    },
    trap: {
      hu: "OLS-maradékokra szigorúbb (MacKinnon / Engle–Granger) kritikus értékek kellenek, mint nyers idősorokra!",
      en: "Residuals from estimated OLS require stricter Engle–Granger critical values than standard ADF tables.",
      zh: "对 OLS 估计残差做 ADF 检验需采用更严格的 Engle–Granger 临界值。",
      de: "Für geschätzte OLS-Residuen gelten strengere kritische Werte als in der Standard-ADF-Tabelle."
    }
  },
  {
    id: "g_zscore", cat: "statarb_macro", ch: "ch6", ref: "CH06",
    term: { hu: "Z-Score (Standardizált Spread)", en: "Z-Score (Standardized Spread)", zh: "标准化价差 (Z-Score)", de: "Z-Score (Standardisierter Spread)" },
    math: "z_t = (ε_t − μ_ε) / σ_ε",
    def: {
      hu: "Megmutatja, hány szórásnyira távolodott el a spread az egyensúlyi átlagától.",
      en: "Measures how many standard deviations the spread deviates from its equilibrium mean.",
      zh: "衡量当前价差偏离均衡均值多少个标准差。",
      de: "Misst die Abweichung des Spreads vom Mittelwert in Standardabweichungen."
    },
    trap: {
      hu: "Extrém z-score (pl. |z| > 4) gyakran nem „kihagyhatatlan alkalom”, hanem strukturális törés jele!",
      en: "Extreme z-scores (|z| > 4) often signal a structural regime break rather than an easy arbitrage!",
      zh: "极端 Z-Score（如 |z| > 4）往往意味着基本面结构破裂而非天赐套利良机！",
      de: "Extreme Z-Scores (|z| > 4) deuten oft auf einen Strukturbruch statt auf ein Schnäppchen hin!"
    }
  },
  {
    id: "g_petro", cat: "statarb_macro", ch: "ch7", ref: "CH07",
    term: { hu: "Olajdeviza (Petrocurrency)", en: "Petrocurrency", zh: "石油货币", de: "Petrowährung" },
    math: "FX_t = α + β · Crude_t + ε_t   (R² > 0.70)",
    def: {
      hu: "Nagy olajexportőr országok devizája (NOK, CAD, RUB, COP), amelynek cserearányát a nyersolaj ára befolyásolja.",
      en: "Currency of a major oil exporter (NOK, CAD, RUB, COP) sensitive to regional crude benchmarks.",
      zh: "挪威克朗、加元、卢布、哥伦比亚比索等受原油出口收入深刻影响的货币。",
      de: "Währung großer Ölexporteure (NOK, CAD, RUB, COP), beeinflusst von regionalen Ölpreisen."
    },
    trap: {
      hu: "Geopolitikai szankciók, jegybanki kamatdöntések és csővezeték-hiány bármikor elvághatják az olaj–deviza kapcsolatot.",
      en: "Sanctions, central bank rate hikes, or pipeline bottlenecks can abruptly sever the oil–FX link.",
      zh: "制裁、加息周期或管道运力瓶颈随时可能切断油价与汇率的联动。",
      de: "Sanktionen, Zinswenden oder Pipeline-Engpässe können die Öl-FX-Kopplung abrupt brechen."
    }
  },
  {
    id: "g_kmeans_regime", cat: "statarb_macro", ch: "ch7", ref: "CH07",
    term: { hu: "K-Means rezsim-szegmentáció", en: "K-Means Regime Clustering", zh: "K-Means 市场体制聚类", de: "K-Means-Regime-Clustering" },
    math: "min ∑_{k=1}^K ∑_{x ∈ C_k} ‖x − μ_k‖₂²",
    def: {
      hu: "Felügyelet nélküli klaszterezés Elbow/Silhouette választással makrogazdasági rezsimek elkülönítésére.",
      en: "Unsupervised clustering (selected via Elbow & Silhouette scores) separating distinct macro regimes.",
      zh: "借助手肘法与轮廓系数确定簇数，将不同宏观体制（如制裁前后）自动分离。",
      de: "Unüberwachtes Clustering (Elbow/Silhouette) zur Trennung makroökonomischer Regime."
    },
    trap: {
      hu: "K-Means gömb alakú klasztereket feltételez és nem őrzi meg az időrendet, ha az idő nincs belekódolva.",
      en: "K-Means assumes isotropic clusters and ignores time ordering unless explicitly structured.",
      zh: "K-Means 假设簇呈球形且不天然保留时间顺序，需结合结构断点验证。",
      de: "K-Means setzt kugelförmige Cluster voraus und ignoriert die Zeitreihenfolge."
    }
  },
  {
    id: "g_cost_curve", cat: "statarb_macro", ch: "ch7", ref: "CH07",
    term: { hu: "Nyersanyag költséggörbe", en: "Commodity Cost Curve", zh: "大宗商品成本曲线", de: "Rohstoff-Kostenkurve" },
    math: "Price_floor ≈ Marginal Producer Cost (90th pct)",
    def: {
      hu: "A globális kitermelők fajlagos önköltsége (USD/hordó vagy USD/tonna) a kumulatív termelési volumen függvényében.",
      en: "Global producers ranked by marginal extraction cost vs. cumulative output, anchoring fundamental price floors.",
      zh: "按边际开采成本排序的全球产能分布曲线，为商品价格提供基本面底部支撑。",
      de: "Globale Förderer sortiert nach Grenzkosten vs. kumulierte Menge als fundamentaler Preisboden."
    },
    trap: {
      hu: "Rövid távon a tőzsdei árak az önköltség alá eshetnek a leállási/újraindítási költségek miatt.",
      en: "Spot prices can trade below marginal cost for months due to shut-in hysteresis and hedging.",
      zh: "短期内由于停产重启成本极高，现货价可能较长时间低于边际成本。",
      de: "Kurzfristig können Kurse wegen Stilllegungskosten unter die Grenzkosten fallen."
    }
  },
  {
    id: "g_qp", cat: "statarb_macro", ch: "ch8", ref: "CH08",
    term: { hu: "Konvex kvadratikus programozás (QP)", en: "Convex Quadratic Programming (QP)", zh: "凸二次规划 (QP)", de: "Konvexe Quadratische Programmierung (QP)" },
    math: "min ½ xᵀPx + qᵀx   s.t.  Gx ≤ h, Ax = b  (P ≽ 0)",
    def: {
      hu: "Kvadratikus célfüggvény optimalizálása lineáris korlátok mellett (Smart Farmers ültetés és Markowitz portfólió).",
      en: "Optimizing a convex quadratic objective under linear constraints — powering Smart Farmers and Markowitz MPT.",
      zh: "在线性约束下极小化凸二次目标函数，是智慧农场种植规划与马科维茨组合优化的核心引擎。",
      de: "Optimierung einer konvexen quadratischen Zielfunktion unter linearen Nebenbedingungen."
    },
    trap: {
      hu: "Ha a P mátrix nem pozitív szemidefinit, a feladat nem konvex és lokális optimumokban elakadhat.",
      en: "If P is not positive semidefinite (e.g., positive demand slope), global optimality is lost.",
      zh: "若二次项矩阵 P 非半正定（如需求斜率符号估计错误），问题将失去全局凸性。",
      de: "Ist P nicht positiv semidefinit, geht die globale Optimalität verloren."
    }
  },
  {
    id: "g_mst", cat: "statarb_macro", ch: "ch8", ref: "CH08",
    term: { hu: "Korrelációs gráf & MST portfólió", en: "Correlation Graph & MST Portfolio", zh: "相关性图与最小生成树组合", de: "Korrelationsgraph & MST-Portfolio" },
    math: "d_{ij} = √(2(1 − ρ_{ij})) ∈ [0, 2]",
    def: {
      hu: "Eszközök korrelációjának leképezése metrikus távolsággráfra a valódi diverzifikáció feltárásához.",
      en: "Mapping asset correlations into an ultrametric distance graph and Minimum Spanning Tree to locate peripheral diversifiers.",
      zh: "将资产相关系数映射为度量距离并构建最小生成树，筛选边缘低相关资产分散风险。",
      de: "Abbildung von Korrelationen in einen Distanzgraphen und MST zur Wahl peripherer Diversifizierer."
    },
    trap: {
      hu: "Rendszerszintű pánikban minden korreláció 1 felé tart, összenyomva a fa távolságait.",
      en: "During systemic liquidity crashes, correlations spike toward 1, shrinking graph distances simultaneously.",
      zh: "系统性崩盘时所有资产相关性趋向 1，图结构距离瞬间坍缩。",
      de: "In systemischen Krisen streben Korrelationen gegen 1 und verkürzen alle Graph-Distanzen."
    }
  },
  {
    id: "g_dawid_skene", cat: "statarb_macro", ch: "ch8", ref: "CH08",
    term: { hu: "Dawid–Skene & Platt–Burges konszenzus", en: "Dawid–Skene & Platt–Burges Ensemble", zh: "Dawid–Skene 与 Platt–Burges 集成", de: "Dawid-Skene & Platt-Burges Ensemble" },
    math: "P(y_i | {r_{ij}}) ∝ π_k ∏_j θ_{j, k, r_{ij}}",
    def: {
      hu: "Valószínűségi aggregációs modellek, amelyek megbecsülik az egyes elemzők megbízhatóságát a torzításmentes konszenzushoz.",
      en: "Probabilistic crowd-aggregation models estimating each analyst's latent reliability to debias consensus forecasts.",
      zh: "通过估计每位分析师潜在误差矩阵来消除认知偏差、提炼真实市场共识的概率集成模型。",
      de: "Probabilistische Konsensmodelle, die individuelle Analystenfehler per EM herausrechnen."
    },
    trap: {
      hu: "Ha minden banki elemző ugyanazt a közös téves makrokonszenzust másolja (herding), a csoportos hiba nem tűnik el.",
      en: "Ensemble weighting removes idiosyncratic noise, NOT correlated analyst herding.",
      zh: "集成模型可过滤独立噪声，但无法消除所有分析师集体羊群效应导致的共同错误。",
      de: "Ensemble-Verfahren entfernen individuelles Rauschen, aber kein korreliertes Herdenverhalten."
    }
  },

  // === 4. stochastic_options (10) ===
  {
    id: "g_gbm", cat: "stochastic_options", ch: "ch9", ref: "CH09",
    term: { hu: "Geometriai Brown-mozgás (GBM)", en: "Geometric Brownian Motion (GBM)", zh: "几何布朗运动 (GBM)", de: "Geometrische Brownsche Bewegung (GBM)" },
    math: "dS_t = μ S_t dt + σ S_t dW_t",
    def: {
      hu: "Folytonos idejű sztochasztikus folyamat, amelyben a log-hozamok normális eloszlásúak és az ár pozitív marad.",
      en: "Continuous-time stochastic process with log-normal returns guaranteeing strictly positive prices.",
      zh: "对数收益率服从正态分布且保证价格恒为正的经典连续时间随机过程。",
      de: "Zeitstetiger stochastischer Prozess mit log-normalen Renditen und strikt positiven Kursen."
    },
    trap: {
      hu: "A GBM kizárja az éjszakai réseket, a volatilitás-klasztereződést és a vastag farkú (fat-tail) összeomlásokat.",
      en: "GBM ignores overnight gaps, stochastic volatility clustering, and fat-tailed crashes.",
      zh: "GBM 忽略了隔夜跳空、波动率聚集以及极端厚尾崩盘事件。",
      de: "GBM ignoriert Overnight-Gaps, Volatilitätscluster und Fat-Tail-Crashs."
    }
  },
  {
    id: "g_ito", cat: "stochastic_options", ch: "ch9", ref: "CH09",
    term: { hu: "Itô-korrekció (−½σ²)", en: "Itô Convexity Drag (−½σ²)", zh: "伊藤修正项 (−½σ²)", de: "Itô-Driftkorrektur (−½σ²)" },
    math: "d(ln S_t) = (μ − ½σ²)dt + σ dW_t",
    def: {
      hu: "A volatilitás okozta különbség az aritmetikai várható hozam (μ) és a geometriai (összetett) növekedési ütem (μ − ½σ²) között.",
      en: "Volatility drag separating arithmetic expected return μ from median geometric growth μ − ½σ².",
      zh: "波动率导致的算术期望收益 μ 与几何复合增长率 μ − ½σ² 之间的凹性损耗。",
      de: "Volatilitäts-Drag zwischen arithmetischer Rendite μ und geometrischem Wachstum μ − ½σ²."
    },
    trap: {
      hu: "A −½σ² kihagyása szisztematikusan felülbecsüli a Monte Carlo szimulációk medián jövőbeli árát!",
      en: "Omitting −½σ² systematically inflates simulated Monte Carlo price medians.",
      zh: "在蒙特卡洛模拟中漏掉 −½σ² 会系统性高估未来价格中位数。",
      de: "Fehlt −½σ², überschätzen Monte-Carlo-Simulationen den Mediankurs systematisch."
    }
  },
  {
    id: "g_mc_overfit", cat: "stochastic_options", ch: "ch9", ref: "CH09",
    term: { hu: "Monte Carlo pálya-túlillesztés", en: "Monte Carlo Best-Fit Overfitting", zh: "蒙特卡洛路径过拟合", de: "Monte-Carlo-Pfad-Overfitting" },
    math: "argmin_k ‖S_train − S^(k)_train‖₂  ⇒  P(Dir_test) ≈ 50%",
    def: {
      hu: "A múltbeli adatokhoz legjobban illeszkedő véletlen szimulációs pálya kiválasztásának hibája.",
      en: "Fallacy of picking whichever random GBM path best matched past prices and using its tail to forecast future direction.",
      zh: "挑选历史训练集误差最小的随机模拟路径作为未来预测的经典统计谬误。",
      de: "Trugschluss, den historisch bestpassenden Zufallspfad zur Zukunftsprognose zu nutzen."
    },
    trap: {
      hu: "A független növekmények miatt több szimuláció csak a múltat illeszti szorosabbra, a jövőt 0%-kal javítja!",
      en: "Adding more paths tightens training fit while leaving out-of-sample directional accuracy stuck at 50%.",
      zh: "增加模拟路径数量只会让样本内拟合更漂亮，样本外方向胜率依然约 50%。",
      de: "Mehr Pfade verbessern nur den Trainings-Fit — out-of-sample bleibt es bei 50 %."
    }
  },
  {
    id: "g_straddle", cat: "stochastic_options", ch: "ch10", ref: "CH10",
    term: { hu: "Long / Short Straddle", en: "Long / Short Straddle", zh: "买入 / 卖出跨式期权", de: "Long / Short Straddle" },
    math: "Payoff_Long = |S_T − K| − (C₀ + P₀)",
    def: {
      hu: "Azonos kötési árú és lejáratú Call + Put együttes vétele (volatilitásra játszás) vagy eladása (stagnálásra játszás).",
      en: "Simultaneous Call + Put at identical strike K and expiry T to go pure long or short volatility.",
      zh: "在同一执行价与到期日同时买入（做多波动率）或卖出（做空波动率）看涨和看跌期权。",
      de: "Gleichzeitiger Kauf (Long Vol) oder Verkauf (Short Vol) von Call und Put mit gleichem K und T."
    },
    trap: {
      hu: "Események előtt az implikált volatilitás drága: ha a mozgás kisebb a beárazottnál, az IV-összeomlás elviszi a profitot.",
      en: "Pre-event implied volatility is rich; even a sizeable move can lose money if IV crushes harder than realized move.",
      zh: "重大事件前隐含波动率高企，若事件落地后实际波动不及预期，IV 坍塌会导致双杀亏损。",
      de: "Vor Events ist IV teuer: Bei zu kleinem Kursprung vernichtet IV-Crush den Gewinn."
    }
  },
  {
    id: "g_greeks", cat: "stochastic_options", ch: "ch10", ref: "CH10",
    term: { hu: "Opciós Görögök (Δ, Γ, ν, Θ)", en: "Option Greeks (Δ, Γ, ν, Θ)", zh: "期权希腊字母 (Δ, Γ, ν, Θ)", de: "Options-Griechen (Δ, Γ, ν, Θ)" },
    math: "Δ=∂V/∂S,  Γ=∂²V/∂S²,  ν=∂V/∂σ,  Θ=∂V/∂t",
    def: {
      hu: "Az opciós portfólió érzékenysége az alaptermék árára (Δ), görbületére (Γ), volatilitásra (ν) és időmúlásra (Θ).",
      en: "Partial derivatives measuring option sensitivity to spot (Δ), convexity (Γ), implied vol (ν), and time decay (Θ).",
      zh: "刻画期权价值对标的价（Δ）、凸性（Γ）、隐含波动率（ν）与时间流逝（Θ）敏感度的偏导数。",
      de: "Sensitivitäten bezüglich Kurs (Δ), Konvexität (Γ), Volatilität (ν) und Zeitwertverlust (Θ)."
    },
    trap: {
      hu: "A Görögök lokális parciális deriváltak — nagy ugrásnál a Delta-semlegesség másodpercek alatt felborul!",
      en: "Greeks are local approximations; large gaps shatter Delta neutrality instantly via Gamma.",
      zh: "希腊字母仅在微小变动下精确，大幅跳空会通过 Gamma 瞬间打破 Delta 中性。",
      de: "Griechen gelten nur lokal — große Sprünge sprengen Delta-Neutralität über Gamma sofort."
    }
  },
  {
    id: "g_iv_crush", cat: "stochastic_options", ch: "ch10", ref: "CH10",
    term: { hu: "Implikált volatilitás összeomlás (IV Crush)", en: "Implied Volatility Crush (IV Crush)", zh: "隐含波动率坍塌 (IV Crush)", de: "Impliziter Volatilitäts-Crush" },
    math: "ΔV_vega ≈ ν · (σ_post − σ_pre) < 0",
    def: {
      hu: "Az opciós árakba épített bizonytalansági prémium gyors leolvadása közvetlenül egy várt esemény bejelentése után.",
      en: "Sharp collapse in implied volatility immediately after an uncertainty event (earnings/vote) resolves.",
      zh: "财报或决议公布后不确定性消除，导致期权隐含波动率与时间价值骤降的现象。",
      de: "Abrupter Einbruch der impliziten Volatilität unmittelbar nach Auflösung eines Events."
    },
    trap: {
      hu: "Helyes iránytipp mellett is veszíthetsz opcióvételen, ha az IV-esés meghaladja a Delta-nyereséget.",
      en: "You can guess the direction right and still lose money on a long option if IV crush overwhelms Delta.",
      zh: "即使猜对涨跌方向，若隐含波动率骤降幅度过大，买方依然可能亏损。",
      de: "Selbst bei richtiger Richtung kann IV-Crush den Delta-Gewinn eines gekauften Optionsscheins übersteigen."
    }
  },
  {
    id: "g_vix", cat: "stochastic_options", ch: "ch11", ref: "CH11",
    term: { hu: "Modellmentes VIX Index", en: "Model-Free VIX Index", zh: "无模型 VIX 指数", de: "Modellfreier VIX-Index" },
    math: "σ² = (2/T)∑(ΔK_i/K_i²)e^{rT}Q(K_i) − (1/T)(F/K₀−1)²",
    def: {
      hu: "A CBOE 30 napos várható volatilitási indexe, amelyet OTM opciók 1/K² súlyozású portfóliójából számítanak ki.",
      en: "CBOE's 30-day model-free expected volatility synthesized from a 1/K²-weighted OTM option strip.",
      zh: "CBOE 基于 1/K² 加权虚值期权组合合成的 30 天无模型预期年化波动率指数。",
      de: "CBOEs 30-Tage-Volatilitätsindex aus einer 1/K²-gewichteten OTM-Optionsreihe."
    },
    trap: {
      hu: "A VIX nem a múltbeli volatilitás és nem közvetlenül megvásárolható spot eszköz — csak határidős/opciós szerződéssel kereskedhető.",
      en: "Spot VIX is an index calculation, not a directly tradable asset; VIX futures carry steep contango roll drag.",
      zh: "VIX 现货指数无法直接买卖，而 VIX 期货长期存在显著升水（Contango）展期损耗。",
      de: "Spot-VIX ist nicht direkt handelbar; VIX-Futures leiden oft unter starkem Contango-Rollverlust."
    }
  },
  {
    id: "g_pcp", cat: "stochastic_options", ch: "ch11", ref: "CH11",
    term: { hu: "Put–Call paritás & Forward ár (F)", en: "Put–Call Parity & Forward Price (F)", zh: "看涨看跌平价与远期价 (F)", de: "Put-Call-Parität & Forward-Preis (F)" },
    math: "F = K* + e^{rT} · (C(K*) − P(K*))",
    def: {
      hu: "Arbitrázsmentes egyenlet európai opciókra, amellyel a VIX kalkulátor kinyeri az implikált határidős indexszintet.",
      en: "No-arbitrage identity for European options used by the VIX engine to infer forward level F without dividends.",
      zh: "欧式期权无套利恒等式，VIX 计算器据此在无需显式股息假设下反推远期价格 F。",
      de: "Arbitragefreie Identität für europäische Optionen zur Herleitung des Forward-Kurses F."
    },
    trap: {
      hu: "Amerikai opciókra a korai lehívás miatt nem teljesül pontos egyenlőségként — a VIX európai opciókat igényel.",
      en: "Early-exercise premium breaks exact Put–Call parity on American options; VIX requires European-style strips.",
      zh: "美式期权因存在提前行权溢价而不严格满足该等式，VIX 需采用欧式期权链。",
      de: "Bei amerikanischen Optionen bricht vorzeitige Ausübung die exakte Parität."
    }
  },
  {
    id: "g_varswap", cat: "stochastic_options", ch: "ch11", ref: "CH11",
    term: { hu: "Variancia-swap & Log-kontraktus", en: "Variance Swap & Log Contract", zh: "方差互换与对数合约", de: "Varianz-Swap & Log-Kontrakt" },
    math: "E[σ²] = (2/T) · E[ (S_T − F)/F − ln(S_T / F) ]",
    def: {
      hu: "Folytonos derivatív szerződés, amelynek statikus replikációja 1/K² súlyozású opciós integrálhoz vezet.",
      en: "Derivative paying realized variance, statically replicated by a 1/K²-weighted continuum of OTM options.",
      zh: "支付已实现方差的衍生品，其静态复制公式直接推导出 1/K² 加权的虚值期权积分。",
      de: "Derivat auf realisierte Varianz, statisch repliziert durch ein 1/K²-gewichtetes OTM-Optionsintegral."
    },
    trap: {
      hu: "Árugrások (jump diffusion) esetén a log-kontraktus csak közelítés — a Taylor-maradék harmadrendű ferdeségi hibát hordoz.",
      en: "Under large price jumps, static log-contract replication incurs O((ΔS/S)³) cubic skewness error.",
      zh: "在存在大幅价格跳跃时，对数合约复制会产生三阶偏度截断误差。",
      de: "Bei Preissprüngen entsteht ein kubischer Schiefe-Fehler in der statischen Replikation."
    }
  },
  {
    id: "g_zero_cutoff", cat: "stochastic_options", ch: "ch11", ref: "CH11",
    term: { hu: "Kétszeres zéró-kizárási szabály", en: "Two-Consecutive-Zero Cutoff Rule", zh: "连续双零报价截断规则", de: "Doppel-Null-Abbruchregel" },
    math: "Stop OTM scan when Q(K_j) = 0 ∧ Q(K_{j+1}) = 0",
    def: {
      hu: "A CBOE hivatalos szűrési szabálya: két egymást követő zéró bid/settle kötési ár után a további távoli opciókat elveti.",
      en: "Official CBOE rule halting OTM strike inclusion once two consecutive strikes show zero bid/settle price.",
      zh: "CBOE 官方清洗规则：虚值方向连续出现两个零买价/结算价后，剔除更远端的所有行权价。",
      de: "Offizielle CBOE-Regel: Nach zwei aufeinanderfolgenden Null-Quotes werden fernere Strikes ignoriert."
    },
    trap: {
      hu: "Illikvid nyersanyag-opcióknál a zéró-kizárás nélkül a zajos mély OTM árjegyzések eltorzítják a 1/K² összeget.",
      en: "On illiquid commodity chains, skipping this cutoff lets stale far-OTM quotes corrupt the 1/K² integral.",
      zh: "在流动性较差的商品期权链中，不执行该截断会让远端失真报价污染 1/K² 积分。",
      de: "Ohne diese Regel verzerren illiquide tiefe OTM-Quotes das 1/K²-Integral."
    }
  }
];

window.QT.theorems = [
  {
    id: "t1", code: "QT-01", pillar: "Backtest", ch: "ch0", chRef: "CH00",
    statement: {
      hu: "Grinold–Kahn Alaptörvény: IR ≈ IC · √N — az apró, de konzisztens előny (pl. 50,75%) a független kereskedések számának négyzetgyökével skálázódik.",
      en: "Fundamental Law of Active Management: IR ≈ IC · √N — a tiny consistent edge (50.75%) scales with the square root of independent bets.",
      zh: "主动管理基本定律：IR ≈ IC · √N —— 微小而稳定的胜率优势（如 50.75%）随独立交易次数的平方根放大。",
      de: "Grundgesetz des aktiven Managements: IR ≈ IC · √N — ein kleiner konsistenter Vorteil skaliert mit √N."
    },
    intuition: {
      hu: "Ez magyarázza Robert Mercer és Elwyn Berlekamp idézetét: nagy frekvencián és sok független eszközön már 51%-os pontosság is rendkívül magas Sharpe-rátát eredményez.",
      en: "Explains Mercer & Berlekamp's core insight: broad independent diversification turns a 1% edge into institutional Sharpe ratios.",
      zh: "这正是文艺复兴科技用 50.75% 胜率创造传奇的数学底座。",
      de: "Erklärt Mercer & Berlekamps Prinzip: Breite unabhängige Diversifikation macht aus 51 % Trefferquote Top-Sharpe."
    }
  },
  {
    id: "t2", code: "QT-02", pillar: "Metrics", ch: "ch0", chRef: "CH00",
    statement: {
      hu: "Veszteség-aszimmetria: d mértékű drawdown ledolgozásához d / (1 − d) nyereség szükséges (pl. −50% ⇒ +100%).",
      en: "Drawdown Asymmetry: recovering from fractional loss d requires a gain of d / (1 − d) (e.g., −50% requires +100%).",
      zh: "回撤不对称定理：从比例为 d 的回撤恢复至前高需要 d / (1 − d) 的涨幅（如 −50% 需涨 +100%）。",
      de: "Drawdown-Asymmetrie: Um einen Verlust d aufzuholen, ist ein Gewinn von d / (1 − d) erforderlich."
    },
    intuition: {
      hu: "Ezért elsődleges a kockázatkezelés, a Sortino/Omega mérése és a stop-loss — a tőke megőrzése exponenciálisan fontosabb a csúcshozamnál.",
      en: "Capital preservation compounds nonlinearly — avoiding deep drawdowns beats chasing marginal upside.",
      zh: "控制深幅回撤比追逐短期暴利更具长期复利价值。",
      de: "Kapitalerhalt wirkt nichtlinear — tiefe Drawdowns zu vermeiden schlägt kurzfristige Renditejagd."
    }
  },
  {
    id: "t3", code: "QT-03", pillar: "Momentum", ch: "ch1", chRef: "CH01",
    statement: {
      hu: "Mozgóátlag-késleltetés vs. zajszűrés kompromisszum: egy N-periódusú SMA csoportkésleltetése ≈ (N − 1)/2 gyertya.",
      en: "Smoothing–Lag Trade-Off: an N-bar simple moving average introduces a phase lag of ≈ (N − 1)/2 bars.",
      zh: "平滑-滞后权衡定律：N 周期简单移动平均必然引入约 (N − 1)/2 根 K 线的相位滞后。",
      de: "Glättungs-Lag-Trade-off: Ein N-Perioden-SMA besitzt eine Phasenverzögerung von ca. (N − 1)/2 Kerzen."
    },
    intuition: {
      hu: "Az Awesome Oscillator Saucer csökkenti a késleltetést a MACD-hez képest, de növeli a zajszintet — csak kontrollcsoportos teszt dönti el, melyik nyer.",
      en: "Awesome Oscillator Saucer cuts lag relative to MACD but admits more noise — hence control-group benchmarking is essential.",
      zh: "AO 茶托通过缩短响应时间降低滞后，但代价是更多高频噪声，必须与 MACD 做同样本对比。",
      de: "Awesome-Saucer verkürzt den Lag gegenüber MACD, erhöht aber das Rauschen — nur Benchmarks entscheiden."
    }
  },
  {
    id: "t4", code: "QT-04", pillar: "Candles", ch: "ch2", chRef: "CH02",
    statement: {
      hu: "Heikin-Ashi IIR szűrő-ekvivalencia: a HA_Open rekurziója exponenciális simítást ad az átlagárakra (α = 0.5).",
      en: "Heikin-Ashi IIR Equivalence: the HA_Open recursion acts as an α = 0.5 exponential moving average of prior OHLC midpoints.",
      zh: "Heikin-Ashi 递归滤波等价性：HA_Open 递归等价于对历史平均价做 α = 0.5 的指数平滑。",
      de: "Heikin-Ashi-Filteräquivalenz: Die HA_Open-Rekursion entspricht einem EMA (α = 0,5) der OHLC-Mittel."
    },
    intuition: {
      hu: "Ezért maradnak a gyertyák huzamosabb ideig egyszínűek trendben — és ezért marad le a jel hirtelen flash crash esetén.",
      en: "Explains both why HA eliminates choppy color flips and why explicit stop-losses are mandatory for flash crashes.",
      zh: "既解释了为何 HA 在趋势中呈现干净的连续同色柱，也解释了为何闪崩时必须依赖止损。",
      de: "Erklärt sowohl die sauberen Trendserien als auch die Notwendigkeit harter Stop-Losses."
    }
  },
  {
    id: "t5", code: "QT-05", pillar: "Breakout", ch: "ch3", chRef: "CH03",
    statement: {
      hu: "Nyitósáv-információ sűrűsödés: a tőzsde/szesszió nyitását megelőző sáv (London 07–08 GMT; Dual Thrust N-napos Range) az aszimmetrikus likviditás felszabadulását skálázza.",
      en: "Opening Range Volatility Scaling: pre-open ranges (London 07–08 GMT; Dual Thrust Range) normalize intraday breakout thresholds to current market volatility.",
      zh: "开盘区间波动率自适应定理：前序区间（伦敦 07–08 GMT 或 Dual Thrust N 日振幅）自动将突破阈值缩放至当前波动率水平。",
      de: "Opening-Range-Skalierung: Vorbörsen-Spannen passen Ausbruchsschwellen dynamisch an die aktuelle Volatilität an."
    },
    intuition: {
      hu: "Fix pip/dollár küszöb elromlik volatilitásváltáskor; a Range-alapú sáv automatikusan tágul viharos piacokon és szűkül csendes napokon.",
      en: "Fixed dollar thresholds break across volatility regimes; range-scaled triggers adapt automatically.",
      zh: "固定点数阈值在波动率切换时会失效，而振幅比例阈值能自动适应平静与剧烈行情。",
      de: "Fixe Punktschwellen versagen bei Regimewechseln; Range-skalierte Trigger passen sich automatisch an."
    }
  },
  {
    id: "t6", code: "QT-06", pillar: "Trailing", ch: "ch4", chRef: "CH04",
    statement: {
      hu: "Parabolic SAR konvergencia: ha egy trend megáll (EP nem frissül), a SAR geometrikus sorral közelíti az EP-t: EP − SAR_t = (1 − AF)^t (EP − SAR_0).",
      en: "Parabolic SAR Convergence: once a trend stalls (fixed EP), the gap decays geometrically as (1 − AF)^t (EP − SAR_0), guaranteeing eventual exit.",
      zh: "Parabolic SAR 几何收敛性：一旦趋势停滞（EP 不再创新高），止损距以 (1 − AF)^t 指数收窄，确保必触发离场。",
      de: "Parabolic-SAR-Konvergenz: Stagniert der Trend, schrumpft der Abstand geometrisch mit (1 − AF)^t."
    },
    intuition: {
      hu: "A SAR nemcsak az ár, hanem az idő ellen is véd: ha a részvény csak oldalaz, a stop akkor is felkúszik és lezárja a tőkelektést.",
      en: "SAR acts as a time-stop as well as a price-stop — forcing exits when momentum stalls.",
      zh: "SAR 既是价格止损也是时间止损，防止资金长期滞留在停滞行情中。",
      de: "SAR kombiniert Preis- und Zeitstopp und beendet stagnierende Trades automatisch."
    }
  },
  {
    id: "t7", code: "QT-07", pillar: "StatArb", ch: "ch6", chRef: "CH06",
    statement: {
      hu: "Engle–Granger Reprezentációs Tétel (1987): két I(1) folyamat pontosan akkor kointegrált, ha létezik hibajavító modell (ECM), amelyben a spread visszahúzza az árakat az egyensúlyba.",
      en: "Engle–Granger Representation Theorem (1987): two I(1) series are cointegrated if and only if they admit an Error Correction Model (ECM) pulling deviations back to equilibrium.",
      zh: "Engle–Granger 表示定理（1987）：两个 I(1) 序列协整当且仅当存在误差修正机制（ECM）将偏离拉回均衡。",
      de: "Engle-Granger-Repräsentationstheorem (1987): Zwei I(1)-Reihen sind genau dann kointegriert, wenn ein Fehlerkorrekturmodell (ECM) existiert."
    },
    intuition: {
      hu: "Ez adja a Pair Trading elméleti garanciáját: a kointegrált spread nem véletlen bolyongás, hanem rugószerűen visszahúzó erő hat rá.",
      en: "Gives pair trading its mathematical backbone: cointegrated spreads experience a restoring spring force.",
      zh: "这是配对交易能够依靠均值回归持续获利的根本数学保证。",
      de: "Liefert die mathematische Basis für Pair Trading: eine rückstellende Federkraft im Spread."
    }
  },
  {
    id: "t8", code: "QT-08", pillar: "Macro", ch: "ch7", chRef: "CH07",
    statement: {
      hu: "Granger–Newbold látszólagos regresszió (1974): két teljesen független véletlen bolyongás OLS regressziója gyakran R² > 0.8 és p < 0.001 hamis találatot ad!",
      en: "Granger–Newbold Spurious Regression (1974): regressing two completely independent random walks yields bogus high R² and significant t-stats.",
      zh: "Granger–Newbold 伪回归定理（1974）：对两条完全独立的随机游走做 OLS 回归，常出现极高 R² 与虚假显著性！",
      de: "Granger-Newbold-Scheinregression (1974): OLS zwischen zwei unabhängigen Random Walks liefert oft scheinbar hohes R²!"
    },
    intuition: {
      hu: "Ezért kritizálja az Oil Money projekt a puszta olaj–deviza korrelációs cikkeket, és tesztel maradék-stacionaritást, rezsimeket és gördülő R²-t.",
      en: "Explains why Oil Money rejects naive oil–FX correlation headlines and enforces regime separation plus residual diagnostics.",
      zh: "这解释了为何石油货币项目批判简单相关性新闻，而坚持因果、体制聚类与残差检验。",
      de: "Deshalb verwirft das Oil-Money-Projekt naive Korrelations-Schlagzeilen und prüft Regime & Residuen."
    }
  },
  {
    id: "t9", code: "QT-09", pillar: "Optimization", ch: "ch8", chRef: "CH08",
    statement: {
      hu: "Konvex optimalizálás globális optimuma: konvex halmazon (∑ a_i ≤ A) minden lokális optimum egyben globális optimum is.",
      en: "Convex Global Optimality: over a convex feasible set (∑ a_i ≤ A), every local optimum of a convex QP is guaranteed to be globally optimal.",
      zh: "凸优化全局最优性：在凸可行域（如耕地总面积或权重和为 1）上，凸二次规划的任意局部最优解即为全局最优解。",
      de: "Globale Optimalität konvexer Probleme: Auf konvexem zulässigem Bereich ist jedes lokale Optimum eines konvexen QP global optimal."
    },
    intuition: {
      hu: "Ez teszi megbízhatóvá és gyorsan megoldhatóvá mind a Smart Farmers növényallokációs QP-t, mind a Markowitz portfólió-optimalizálást.",
      en: "Makes both Smart Farmers land allocation and Markowitz portfolio optimization fast, unique, and reproducible.",
      zh: "保证智慧农场种植模型与马科维茨有效前沿都能稳定求得唯一全局最优解。",
      de: "Macht Smart-Farmers-QP und Markowitz-Optimierung schnell, eindeutig und reproduzierbar."
    }
  },
  {
    id: "t10", code: "QT-10", pillar: "Stochastics", ch: "ch9", chRef: "CH09",
    statement: {
      hu: "Wiener-folyamat független növekményei: bármely t < s esetén W_s − W_t független a teljes F_t múltbeli információhalmaztól.",
      en: "Independent Increments of Brownian Motion: for any s > t, W_s − W_t is strictly independent of all past history F_t.",
      zh: "维纳过程独立增量定理：对任意 s > t，未来增量 W_s − W_t 与全部历史信息 F_t 完全统计独立。",
      de: "Unabhängige Zuwächse der Brownschen Bewegung: W_s − W_t ist strikt unabhängig von der gesamten Historie F_t."
    },
    intuition: {
      hu: "Ez teszi matematikailag lehetetlenné, hogy a tanuló ablakhoz legjobban illeszkedő Monte Carlo pálya előrejelezze a jövőbeli irányt.",
      en: "Mathematically proves why selecting the best-fitting historical Monte Carlo path yields ~50% coin-flip accuracy out of sample.",
      zh: "从数学根源宣判“挑历史最像的蒙特卡洛路径来预测未来涨跌”必然失败。",
      de: "Beweist mathematisch, warum Best-Fit-Monte-Carlo-Pfade out-of-sample nur Münzwurf-Qualität haben."
    }
  },
  {
    id: "t11", code: "QT-11", pillar: "Options", ch: "ch10", chRef: "CH10",
    statement: {
      hu: "Gamma–Theta kompromisszum (Black–Scholes PDE): Delta-semleges portfóliónál Θ + ½σ²S²Γ ≈ rV — a pozitív konvexitásért időérték-vesztéssel fizetsz!",
      en: "Gamma–Theta Trade-Off (Black–Scholes PDE): for a Delta-neutral straddle, Θ + ½σ²S²Γ ≈ rV — convexity (Gamma) is rented by paying Theta.",
      zh: "Gamma–Theta 权衡（B-S 偏微分方程）：对 Delta 中性跨式组合，Θ + ½σ²S²Γ ≈ rV —— 你每天支付 Theta 租金以换取 Gamma 凸性爆发力。",
      de: "Gamma-Theta-Trade-off (Black-Scholes-PDE): Bei Delta-Neutralität gilt Θ + ½σ²S²Γ ≈ rV — Konvexität kostet Zeitwert."
    },
    intuition: {
      hu: "Egy Long Straddle pontosan akkor nyer, ha a ténylegesen realizált volatilitás meghaladja az opció árába beépített implikált volatilitást.",
      en: "A Long Straddle profits precisely when realized price variance beats the implied variance paid via Theta.",
      zh: "买入跨式赚钱的充要条件是：未来已实现波动率大于买入时付出的隐含波动率。",
      de: "Ein Long Straddle gewinnt genau dann, wenn die realisierte Volatilität die bezahlte implizite Volatilität schlägt."
    }
  },
  {
    id: "t12", code: "QT-12", pillar: "Volatility", ch: "ch11", chRef: "CH11",
    statement: {
      hu: "Carr–Madan / Demeterfi Statikus Replikációs Tétel (1999): bármely kétszer differenciálható f(S_T) kifizetés (így ln(S_T/F) is) pontosan replikálható OTM Call és Put opciók f''(K) súlyozású integráljával — innen ered a 1/K² súly a VIX-ben!",
      en: "Carr–Madan / Demeterfi Static Replication Theorem (1999): any smooth payoff f(S_T), notably ln(S_T/F), is replicated by OTM options weighted by f''(K) — yielding the exact 1/K² weight in CBOE VIX!",
      zh: "Carr–Madan 静态复制定理（1999）：任意光滑收益函数（特别是 −ln(S_T/F)）均可由权重为 f''(K) 的虚值期权组合静态复制，因为 (−ln K)'' = 1/K²，这正是 VIX 权重的由来！",
      de: "Carr-Madan-Replikationstheorem (1999): Jedes glatte Payoff f(S_T) lässt sich mit Gewichten f''(K) über OTM-Optionen replizieren — für −ln(K) ergibt sich exakt 1/K² im VIX!"
    },
    intuition: {
      hu: "A −ln(K) második deriváltja pontosan +1/K²! Ezért modellmentes a VIX: semmilyen Black–Scholes állandó volatilitási feltevés nem kell hozzá.",
      en: "The second derivative of −ln(K) is literally +1/K² — giving VIX its exact model-free formula without assuming constant volatility.",
      zh: "−ln(K) 的二阶导数正好是 1/K²，这就是 VIX 彻底摆脱布莱克-舒尔斯恒定波动率假设的数学奇迹。",
      de: "Die zweite Ableitung von −ln(K) ist exakt +1/K² — deshalb funktioniert der VIX völlig modellfrei."
    }
  }
];

window.QT.myths = [
  {
    tag: "MYTH #1 • CH09",
    q: {
      hu: "„A Monte Carlo szimuláció képes előrejelezni a részvényár jövőbeli irányát, ha elég sok (pl. 10 000) pályát futtatunk.”",
      en: "'Monte Carlo simulation can forecast future stock direction if you run enough paths (e.g., 10,000 simulations).'",
      zh: "“只要跑足够多条（例如 10,000 条）蒙特卡洛路径，就能精准预测未来股价涨跌方向。”",
      de: "„Monte-Carlo-Simulationen prognostizieren die Kursrichtung, wenn man nur genügend Pfade (z. B. 10.000) simuliert.“"
    },
    a: {
      hu: "<strong>CÁFOLAT:</strong> A <code>Monte Carlo backtest.py</code> empirikusan igazolta, hogy a tanuló adathoz legjobban illeszkedő pálya kiválasztása tiszta curve-fitting (~50% pontosság), mert a Wiener-folyamat jövőbeli növekményei függetlenek a múlttól. A Monte Carlo kockázati eloszlásokhoz (VaR) és egzotikus opciók árazásához való!",
      en: "<strong>DEBUNKED:</strong> <code>Monte Carlo backtest.py</code> proves that picking the historically best-fitting random path is pure overfitting (~50% directional accuracy) due to independent Brownian increments. Monte Carlo belongs to option pricing and risk distribution (VaR/CVaR), not directional prediction.",
      zh: "<strong>证伪：</strong> <code>Monte Carlo backtest.py</code> 实证表明，挑选样本内最拟合路径属于纯粹过拟合（样本外方向准确率约 50%）。蒙特卡洛真正用于衍生品定价与尾部风险分布估计。",
      de: "<strong>WIDERLEGT:</strong> <code>Monte Carlo backtest.py</code> zeigt ~50 % Out-of-Sample-Trefferquote wegen unabhängiger Zuwächse. Monte Carlo gehört in Optionsbewertung und Risikoanalyse (VaR), nicht in Richtungsprognosen."
    }
  },
  {
    tag: "MYTH #2 • CH06 & CH07",
    q: {
      hu: "„Ha két eszköz (pl. olaj és NOK, vagy két részvény) korrelációja 0,90 feletti, akkor garantáltan működik rájuk a Pair Trading.”",
      en: "'If two assets (e.g., crude oil and NOK, or two stocks) have >0.90 correlation, pair trading is guaranteed to work.'",
      zh: "“只要两个资产（如原油与挪威克朗，或两只同业股票）相关性超过 0.90，就一定适合配对交易。”",
      de: "„Bei über 0,90 Korrelation zwischen zwei Assets funktioniert Pair Trading garantiert.“"
    },
    a: {
      hu: "<strong>CÁFOLAT:</strong> Korreláció ≠ kointegráció ≠ kauzalitás! Két erősen korreláló részvény ára korlátlanul szétnyílhat, ha eltérő a driftjük. A Pair Tradinghez <strong>stacionárius spread (Engle–Granger + ADF)</strong> kell, és még az is megszakadhat rezsimváltáskor.",
      en: "<strong>DEBUNKED:</strong> Correlation ≠ cointegration ≠ causality! Two 0.95-correlated series with different drifts can diverge forever. Pair trading requires a stationary residual (Engle–Granger + ADF) and periodic regime re-testing.",
      zh: "<strong>证伪：</strong> 相关性 ≠ 协整 ≠ 因果！高相关序列若漂移率不同，价差会无限发散。配对交易必须通过 Engle–Granger 协整与 ADF 平稳性检验。",
      de: "<strong>WIDERLEGT:</strong> Korrelation ≠ Kointegration ≠ Kausalität! Erst ein stationärer Spread (Engle-Granger + ADF) ermöglicht Mean-Reversion-Trading."
    }
  },
  {
    tag: "MYTH #3 • CH00",
    q: {
      hu: "„Ha egy Python backtest 3,5-ös Sharpe-rátát és +80% éves hozamot mutat, a stratégia készen áll az éles tőkére.”",
      en: "'If a Python backtest reports a 3.5 Sharpe ratio and +80% annual return, it is ready for live capital.'",
      zh: "“只要 Python 回测跑出 3.5 的夏普比率和 80% 年化收益，就可以直接上实盘。”",
      de: "„Wenn ein Python-Backtest Sharpe 3,5 und +80 % p.a. zeigt, ist die Strategie reif für Echtgeld.“"
    },
    a: {
      hu: "<strong>CÁFOLAT:</strong> A túl szép backtest az esetek többségében négy bűnös egyikét rejti: (1) nulla súrlódás (slippage/spread hiánya), (2) look-ahead bias (pl. jövőbeli csúcs vagy teljes mintás szórás), (3) Heikin-Ashi szintetikus áron való teljesülés, vagy (4) paraméter-túloptimalizálás mintán belül.",
      en: "<strong>DEBUNKED:</strong> Too-good-to-be-true backtests usually hide one of four bugs: zero transaction costs/slippage, look-ahead bias, filling orders at synthetic indicator prices (like HA_Close), or in-sample parameter overfitting.",
      zh: "<strong>证伪：</strong> 过于完美的回测往往隐藏四大陷阱：无摩擦假设、前视偏差、在合成指标价（如 HA_Close）上撮合，或样本内过度调参。",
      de: "<strong>WIDERLEGT:</strong> Zu gute Backtests verbergen fast immer vier Fehler: fehlende Kosten/Slippage, Look-Ahead-Bias, synthetische Ausführungskurse oder Overfitting."
    }
  },
  {
    tag: "MYTH #4 • CH05",
    q: {
      hu: "„RSI > 70 vagy a felső Bollinger-szalag érintése mindig azonnali eladási jel.”",
      en: "'RSI > 70 or touching the upper Bollinger Band is always an immediate sell signal.'",
      zh: "“RSI 超过 70 或价格触碰布林带上轨时，必然是立刻做空的绝佳卖点。”",
      de: "„RSI > 70 oder das Berühren des oberen Bollinger-Bandes ist immer ein sofortiges Verkaufssignal.“"
    },
    a: {
      hu: "<strong>CÁFOLAT:</strong> Erős trendekben az ár „sétál a szalagon” (walking the band), az RSI pedig 70–85 között marad. Ezért használ a repó strukturális mintázatokat (Bollinger W-alj és RSI Fej-Váll) a naiv küszöbök helyett.",
      en: "<strong>DEBUNKED:</strong> Strong momentum regimes 'walk the upper band' while RSI stays pinned above 70 for weeks. That is why structural patterns (W-Bottom, RSI Head & Shoulders) beat blind threshold fading.",
      zh: "<strong>证伪：</strong> 强趋势中价格会持续沿上轨推进且 RSI 长期高位钝化，盲目摸顶极易爆仓；结构形态（W 底、RSI 头肩）比单一阈值更可靠。",
      de: "<strong>WIDERLEGT:</strong> Starke Trends laufen wochenlang am oberen Band entlang ('Walking the Band'). Strukturelle Muster schlagen naive Schwellenwerte."
    }
  },
  {
    tag: "MYTH #5 • CH10",
    q: {
      hu: "„Egy Long Straddle legnagyobb kockázata, hogy bezuhan a részvény árfolyama.”",
      en: "'The biggest risk of a Long Straddle is a market crash.'",
      zh: "“买入跨式期权最大的风险是标的大幅暴跌。”",
      de: "„Das größte Risiko eines Long Straddle ist ein Börsencrash.“"
    },
    a: {
      hu: "<strong>CÁFOLAT:</strong> Pont fordítva! Egy nagy zuhanás hatalmas profitot termel a Put lábon. A Long Straddle valódi ellensége az <strong>unalmas, mozdulatlan piac</strong> (negatív Theta) és az esemény utáni <strong>IV Crush</strong>.",
      en: "<strong>DEBUNKED:</strong> Exactly the opposite! A sharp crash generates huge profit on the Put leg. The real enemy of a Long Straddle is price stagnation (Theta bleed) and post-event IV crush.",
      zh: "<strong>证伪：</strong> 恰恰相反！暴跌会让看跌期权腿大赚。买入跨式真正的天敌是行情横盘不动（Theta 耗损）与隐含波动率骤降（IV Crush）。",
      de: "<strong>WIDERLEGT:</strong> Genau umgekehrt! Ein Crash bringt hohen Put-Gewinn. Die wahren Feinde sind Stagnation (Theta) und IV-Crush."
    }
  },
  {
    tag: "MYTH #6 • CH07",
    q: {
      hu: "„Idősoroknál nyugodtan futtathatunk egyszerű véletlen újramintavételezést (i.i.d. bootstrap) a p-érték kiszámításához.”",
      en: "'Standard i.i.d. random bootstrapping is valid for estimating p-values on financial time series.'",
      zh: "“对金融时间序列可以直接使用普通随机自助法（i.i.d. Bootstrap）估计置信区间和 p 值。”",
      de: "„Einfaches i.i.d.-Bootstrapping liefert valide p-Werte für finanzielle Zeitreihen.“"
    },
    a: {
      hu: "<strong>CÁFOLAT:</strong> Az Oil Money projekt kiemeli: a sorrendet összekeverő i.i.d. bootstrap szétrombolja az idősor autokorrelációját és volatilitás-klasztereződését! Idősorokra <strong>blokk-bootstrap</strong> (Stationary/Circular Block Bootstrap) vagy ökonometriai egységgyök/HAC (Newey–West) teszt szükséges.",
      en: "<strong>DEBUNKED:</strong> As the Oil Money study stresses, shuffling dates destroys autocorrelation and volatility clustering! Time series require Block Bootstrapping or HAC (Newey–West) / unit-root econometrics.",
      zh: "<strong>证伪：</strong> 石油货币研究特别警示：打乱时间顺序的普通自助法会彻底破坏自相关与波动率聚集！时间序列必须使用分块自助法（Block Bootstrap）或 HAC/单位根检验。",
      de: "<strong>WIDERLEGT:</strong> Wie Oil Money betont, zerstört zufälliges Mischen die Autokorrelation! Zeitreihen erfordern Block-Bootstrapping oder Newey-West-HAC-Tests."
    }
  }
];

window.QT.pioneers = [
  { name: "Jim Simons & Robert Mercer", area: "Quant Hedge Funds", milestone: "Renaissance Technologies / Medallion Fund (1988–)", impact: { hu: "A 50,75%-os kis él nagy frekvenciájú felskálázásának mesterei.", en: "Proved that a 50.75% statistical edge scaled across breadth compounds into historic alpha.", zh: "用 50.75% 胜率与高频广度缔造大奖章基金传奇。", de: "Bewiesen die Macht eines 50,75-%-Vorteils bei hoher Handelsbreite." }, ch: "ch0" },
  { name: "Elwyn Berlekamp", area: "Information & Game Theory", milestone: "Combinatorial Game Theory & Axcom Trading (1989)", impact: { hu: "A kereskedési gyakoriság és a szükséges egyedi él közötti matematikai kapcsolat megfogalmazója.", en: "Formalized how higher trade frequency reduces the required edge per trade.", zh: "阐明交易频率提升如何降低单笔所需统计优势。", de: "Formulierte das Verhältnis von Handelsfrequenz und benötigtem Edge." }, ch: "ch0" },
  { name: "William F. Sharpe", area: "Portfolio Metrics", milestone: "Sharpe Ratio & CAPM (1966, Nobel 1990)", impact: { hu: "A kockázattal korrigált hozam mérésének univerzális mércéje.", en: "Standardized risk-adjusted performance evaluation across finance.", zh: "确立金融领域风险调整收益评价的通用标尺。", de: "Standardisierte die risikoadjustierte Performance-Messung." }, ch: "ch0" },
  { name: "Frank Sortino & Con Keating", area: "Downside Risk", milestone: "Sortino Ratio & Omega Ratio (1994 / 2002)", impact: { hu: "Az aszimmetrikus lefelé irányuló kockázat és a teljes hozameloszlás mérése.", en: "Replaced symmetric variance with downside risk and full-distribution gain/loss ratios.", zh: "用下行波动率与完整收益分布比率弥补夏普比率缺陷。", de: "Ersetzten symmetrische Varianz durch Abwärtsrisiko und Omega." }, ch: "ch0" },
  { name: "Gerald Appel", area: "Technical Momentum", milestone: "MACD Oscillator (1979)", impact: { hu: "A mozgóátlag-konvergencia/divergencia rendszer megalkotója.", en: "Created the Moving Average Convergence/Divergence indicator.", zh: "发明风靡全球的 MACD 动量指标。", de: "Erfinder des MACD-Oszillators." }, ch: "ch1" },
  { name: "Bill Williams", area: "Technical Momentum", milestone: "Awesome Oscillator & Chaos Trading (1995)", impact: { hu: "Középár-alapú 5/34 momentum és a Saucer/Twin Peaks jelzések bevezetője.", en: "Introduced midpoint-based 5/34 momentum and Saucer acceleration signals.", zh: "提出中位价 5/34 AO 指标与茶托加速信号。", de: "Entwickelte den Awesome Oscillator und Saucer-Signale." }, ch: "ch1" },
  { name: "Munehisa Homma", area: "Candlesticks", milestone: "Japanese Candlestick Charting (1755, Dojima Rice)", impact: { hu: "A gyertyaalakzatok és a Shooting Star / Hammer pszichológiájának ősatyja.", en: "Pioneered candlestick price-action psychology (Shooting Star, Hammer) in Osaka rice futures.", zh: "大阪堂岛米市 K 线与流星线/锤子线形态分析奠基人。", de: "Pionier der japanischen Kerzenanalyse im Reishandel von Osaka." }, ch: "ch2" },
  { name: "Michael Chalek", area: "Breakout Systems", milestone: "Dual Thrust Trading Algorithm (1980s)", impact: { hu: "A mai napig népszerű aszimmetrikus nyitósáv-kitörési algoritmus szerzője.", en: "Designed the classic asymmetric N-day range breakout system.", zh: "设计流传至今的 Dual Thrust 非对称开盘突破系统。", de: "Entwickler des klassischen Dual-Thrust-Ausbruchssystems." }, ch: "ch3" },
  { name: "J. Welles Wilder Jr.", area: "Technical Systems", milestone: "New Concepts in Technical Trading Systems (1978)", impact: { hu: "Egyszerre alkotta meg a Parabolic SAR-t, az RSI-t, az ATR-t és az ADX-et!", en: "Invented Parabolic SAR, RSI, ATR, and ADX in a single landmark 1978 book.", zh: "在 1978 年同一部巨著中同时发明了 Parabolic SAR、RSI、ATR 与 ADX！", de: "Erfand Parabolic SAR, RSI, ATR und ADX in einem einzigen Werk." }, ch: "ch4" },
  { name: "John Bollinger", area: "Volatility Bands", milestone: "Bollinger on Bollinger Bands (1983 / 2001)", impact: { hu: "Adaptív szórás-alapú szalagok, Squeeze és W-alj mintázatfelismerés.", en: "Created adaptive standard-deviation envelopes and band-anchored W-bottom rules.", zh: "创立动态标准差布林带与 W 底量化形态识别体系。", de: "Schuf adaptive Standardabweichungs-Bänder und W-Boden-Regeln." }, ch: "ch5" },
  { name: "Robert F. Engle", area: "Econometrics", milestone: "ARCH & Cointegration (1987, Nobel 2003)", impact: { hu: "Az Engle–Granger kétlépcsős kointegrációs módszer és a volatilitás-modellezés atyja.", en: "Co-developed cointegration and ARCH volatility modeling, powering StatArb.", zh: "协整理论与 ARCH 模型联合创始人，统计套利奠基人。", de: "Mitbegründer von Kointegration und ARCH-Modellen (Nobelpreis 2003)." }, ch: "ch6" },
  { name: "Clive W. J. Granger", area: "Econometrics", milestone: "Cointegration & Spurious Regression (Nobel 2003)", impact: { hu: "Feltárta a látszólagos regressziót és megalapozta a Pair Trading ökonometriáját.", en: "Exposed spurious regressions and co-authored the Engle–Granger Representation Theorem.", zh: "揭示伪回归陷阱并共同奠定协整表示定理。", de: "Entlarvte Scheinregressionen und begründete Kointegration." }, ch: "ch6" },
  { name: "David Dickey & Wayne Fuller", area: "Time Series", milestone: "Dickey–Fuller Unit Root Test (1979)", impact: { hu: "Az ADF-teszt a spread stacionaritásának szabványos döntőbírája.", en: "Built the unit-root test that validates spread stationarity in pair trading.", zh: "提出的 ADF 单位根检验是验证配对价差平稳性的金标准。", de: "Entwickelten den Standard-Einheitswurzeltest (ADF) für Spreads." }, ch: "ch6" },
  { name: "Harry Markowitz", area: "Portfolio Theory", milestone: "Portfolio Selection (1952, Nobel 1990)", impact: { hu: "A modern portfólióelmélet (MPT) és a kvadratikus hatékony front megalkotója.", en: "Founded Modern Portfolio Theory via mean-variance quadratic optimization.", zh: "创立均值-方差现代投资组合理论（MPT）。", de: "Begründer der Modernen Portfoliotheorie (MPT)." }, ch: "ch8" },
  { name: "Rosario N. Mantegna", area: "Econophysics", milestone: "Hierarchical Structure in Financial Markets (1999)", impact: { hu: "Bevezette a korrelációs távolsággráfot és az MST portfólió-topológiát.", en: "Introduced metric correlation distance √(2(1−ρ)) and Minimum Spanning Tree finance graphs.", zh: "首创金融市场相关距离度量与最小生成树网络拓扑分析。", de: "Führte Korrelationsdistanz √(2(1−ρ)) und Finanz-MSTs ein." }, ch: "ch8" },
  { name: "A. P. Dawid & A. M. Skene", area: "Ensemble Learning", milestone: "Maximum Likelihood Observer Error Rates (1979)", impact: { hu: "A Wisdom of Crowds projekt EM-alapú elemzői konszenzus-tisztításának alapja.", en: "Created the EM confusion-matrix model used to debias sell-side analyst forecasts.", zh: "提出 EM 混淆矩阵模型，用于量化消除卖方分析师群体偏差。", de: "Entwickelten das EM-Modell zur Bereinigung von Analysten-Schätzungen." }, ch: "ch8" },
  { name: "David Ricardo", area: "Economics", milestone: "Comparative Advantage (1817)", impact: { hu: "A Smart Farmers projekt agrár-export és áralakulási elméleti háttere.", en: "Explained global agricultural specialization and export price formation in Smart Farmers.", zh: "比较优势理论为智慧农场项目解释跨国农产品出口定价提供基石。", de: "Komparativer Vorteil erklärt globale Agrarpreisbildung in Smart Farmers." }, ch: "ch8" },
  { name: "Kiyosi Itô", area: "Stochastic Calculus", milestone: "Itô's Lemma (1944)", impact: { hu: "A Geometriai Brown-mozgás (−½σ²) és a modern opcióárazás matematikai nyelve.", en: "Built stochastic calculus powering GBM simulation and option pricing PDEs.", zh: "创立伊藤随机微积分，奠定 GBM 与衍生品定价数学语言。", de: "Begründer der stochastischen Analysis hinter GBM und Options-PDEs." }, ch: "ch9" },
  { name: "Fischer Black, Myron Scholes & Robert Merton", area: "Options Pricing", milestone: "Black–Scholes–Merton Model (1973, Nobel 1997)", impact: { hu: "Az opciós árazás, Delta-fedezés és a Görögök (Δ, Γ, ν, Θ) zárt képletei.", en: "Derived closed-form option valuation, dynamic Delta hedging, and the Greeks.", zh: "推导欧式期权定价闭式解、动态对冲与希腊字母体系。", de: "Leiteten Optionsbewertung, Delta-Hedging und die Griechen her." }, ch: "ch10" },
  { name: "Kresimir Demeterfi, Emanuel Derman & Peter Carr", area: "Volatility Derivatives", milestone: "Variance Swaps & Static Replication (1999)", impact: { hu: "A 1/K² opciós replikáció megalkotói, amelyen a mai CBOE VIX index alapul.", en: "Proved 1/K² static replication of variance swaps — the exact mathematical core of modern CBOE VIX.", zh: "证明方差互换的 1/K² 静态期权复制定理，直接催生现代 CBOE VIX 公式。", de: "Bewiesen die 1/K²-Replikation von Varianz-Swaps — Grundlage des modernen VIX." }, ch: "ch11" }
];

window.QT.quizzes = [
  {
    id: "q1", chapter: "ch0",
    q: { hu: "Mekkora nyereség szükséges egy −50%-os maximális visszaesés (MDD) teljes ledolgozásához?", en: "What percentage gain is required to fully recover from a −50% Maximum Drawdown?", zh: "从 −50% 的最大回撤完全恢复至前高，需要多少百分比的涨幅？", de: "Welcher prozentuale Gewinn ist nötig, um einen −50-%-Drawdown vollständig aufzuholen?" },
    options: { hu: ["+50%", "+75%", "+100%", "+150%"], en: ["+50%", "+75%", "+100%", "+150%"], zh: ["+50%", "+75%", "+100%", "+150%"], de: ["+50 %", "+75 %", "+100 %", "+150 %"] },
    correct: 2,
    exp: { hu: "Ha 100-ról 50-re esik a tőke (−50%), akkor 50-ről 100-ra való visszatéréshez meg kell duplázni: d/(1−d) = 0.5/0.5 = +100%.", en: "Dropping from 100 to 50 requires doubling back to 100: d/(1−d) = 0.5/0.5 = +100%.", zh: "资金从 100 跌至 50 后必须翻倍才能回到 100：0.5 / (1 − 0.5) = +100%。", de: "Von 100 auf 50 gefallen, muss sich das Kapital verdoppeln: d/(1−d) = +100 %." }
  },
  {
    id: "q2", chapter: "ch0",
    q: { hu: "Miben különbözik a Sortino-ráta a Sharpe-rátától?", en: "How does the Sortino Ratio differ from the Sharpe Ratio?", zh: "索提诺比率（Sortino）与夏普比率（Sharpe）的核心区别是什么？", de: "Wie unterscheidet sich das Sortino Ratio vom Sharpe Ratio?" },
    options: {
      hu: ["Csak a pozitív hozamokat szórja", "Csak a célküszöb alatti lefelé irányuló szórást bünteti", "Figyelmen kívül hagyja a kockázatmentes kamatot", "Csak opciókra használható"],
      en: ["Only measures upside volatility", "Penalizes only downside deviation below a target threshold", "Ignores the risk-free rate", "Applies only to options"],
      zh: ["只衡量上行波动率", "分母仅惩罚低于目标阈值的下行标准差", "忽略无风险利率", "仅适用于期权策略"],
      de: ["Misst nur Aufwärtsvolatilität", "Bestraft nur Abwärtsabweichungen unter einer Zielschwelle", "Ignoriert den risikofreien Zins", "Gilt nur für Optionen"]
    },
    correct: 1,
    exp: { hu: "A Sortino-ráta nevezője kizárólag a lefelé irányuló szórást (downside deviation) tartalmazza, így nem bünteti a nagy nyereséges kiugrásokat.", en: "Sortino isolates downside semi-deviation so positive upside bursts are never penalized as risk.", zh: "索提诺比率只惩罚下行波动，避免把大幅盈利误判为风险。", de: "Sortino verwendet nur die Abwärts-Semivolatilität und bestraft positive Ausreißer nicht." }
  },
  {
    id: "q3", chapter: "ch1",
    q: { hu: "Melyik ársoron számolja Bill Williams az Awesome Oscillator 5 és 34 periódusú mozgóátlagait?", en: "Which price series does Bill Williams' Awesome Oscillator average over 5 and 34 bars?", zh: "比尔·威廉姆斯 AO 指标的 5 周期与 34 周期均线是基于哪个价格计算的？", de: "Auf welcher Preisreihe berechnet der Awesome Oscillator seine 5- und 34-Perioden-SMAs?" },
    options: { hu: ["Záróár (Close)", "Nyitóár (Open)", "Napi középár: (High + Low) / 2", "Volume-súlyozott átlagár (VWAP)"], en: ["Close price", "Open price", "Bar midpoint: (High + Low) / 2", "VWAP"], zh: ["收盘价 (Close)", "开盘价 (Open)", "K 线中位价：(High + Low) / 2", "成交量加权均价 (VWAP)"], de: ["Schlusskurs (Close)", "Eröffnungskurs (Open)", "Mittelpreis: (High + Low) / 2", "VWAP"] },
    correct: 2,
    exp: { hu: "Az AO a gyertya középárát ((High + Low)/2) használja, ellentétben a záróár-alapú MACD-vel.", en: "Awesome Oscillator uses SMA_5((H+L)/2) − SMA_34((H+L)/2), whereas MACD uses Close prices.", zh: "AO 使用 (High + Low)/2 中位价，而 MACD 使用收盘价。", de: "AO nutzt SMA_5((H+L)/2) − SMA_34((H+L)/2) statt Schlusskursen." }
  },
  {
    id: "q4", chapter: "ch1",
    q: { hu: "Mi jellemzi a Bullish Saucer jelzést az Awesome Oscillatoron?", en: "What defines a Bullish Saucer signal on the Awesome Oscillator?", zh: "AO 指标上“多头茶托（Bullish Saucer）”信号的定义是什么？", de: "Was kennzeichnet ein Bullish-Saucer-Signal im Awesome Oscillator?" },
    options: {
      hu: ["AO < 0 és tovább esik", "AO > 0 felett két csökkenő oszlop után egy emelkedő zöld oszlop", "AO átlépi a 70-es szintet", "A rövid MA alulról keresztezi az árat"],
      en: ["AO < 0 falling further", "Above zero (AO > 0), a dip (AO[t-2] > AO[t-1]) followed by a rebound (AO[t] > AO[t-1])", "AO crosses above 70", "Fast MA crosses below Close"],
      zh: ["AO < 0 且继续下行", "零轴上方经历回落（AO[t-2] > AO[t-1] > 0）后出现反弹绿柱（AO[t] > AO[t-1]）", "AO 突破 70", "短期均线下穿收盘价"],
      de: ["AO < 0 weiter fallend", "Oberhalb von 0 ein Rücksetzer (AO[t-2] > AO[t-1]) gefolgt von einem Anstieg (AO[t] > AO[t-1])", "AO steigt über 70", "Schneller MA kreuzt unter Close"]
    },
    correct: 1,
    exp: { hu: "A Bullish Saucer a nullvonal felett elkapja a rövid megtorpanás utáni újbóli lendületgyorsulást.", en: "A Bullish Saucer detects momentum re-acceleration above zero without waiting for a zero-line cross.", zh: "多头茶托在零轴上方捕捉短暂停顿后的动能再加速。", de: "Der Bullish Saucer erkennt neue Aufwärtsdynamik oberhalb der Nulllinie." }
  },
  {
    id: "q5", chapter: "ch2",
    q: { hu: "Mi a legveszélyesebb backtest hiba Heikin-Ashi stratégiák tesztelésekor?", en: "What is the most dangerous backtesting bug when testing Heikin-Ashi strategies?", zh: "回测 Heikin-Ashi 策略时最危险的错误是什么？", de: "Was ist der gefährlichste Backtesting-Fehler bei Heikin-Ashi-Strategien?" },
    options: {
      hu: ["Túl hosszú idősor használata", "A megbízások és a PnL kiszámítása a szintetikus HA_Close áron a valódi piaci ár helyett", "A napi Open elhagyása", "A logaritmikus skála használata"],
      en: ["Using too long a history", "Executing fills and computing PnL at synthetic HA_Close instead of real market prices", "Omitting volume", "Using log charts"],
      zh: ["历史数据过长", "按合成的 HA_Close 价格撮合并计算盈亏，而非真实市场成交价", "未包含成交量", "使用对数坐标"],
      de: ["Zu lange Historie", "Abrechnung und PnL zu synthetischen HA_Close-Kursen statt echten Marktpreisen", "Fehlendes Volumen", "Logarithmische Skala"]
    },
    correct: 1,
    exp: { hu: "A HA_Close = (O+H+L+C)/4 nem létező tőzsdei ár; jelet szabad belőle generálni, de a végrehajtás mindig a valós áron történik!", en: "HA_Close is a smoothed synthetic average you cannot buy on an exchange — fills must use real OHLC prices.", zh: "HA_Close 只是平滑均值，交易所并无此报价；必须用真实市场价计算成交与盈亏。", de: "HA_Close ist ein geglätteter Durchschnitt; Ausführungen müssen immer zu realen Kursen erfolgen." }
  },
  {
    id: "q6", chapter: "ch2",
    q: { hu: "Melyik gyertyaalakzat rendelkezik hosszú felső kanóccal és kis testtel egy CSÖKKENŐ trend alján (bika fordulat)?", en: "Which candlestick has a long upper wick and small body at the bottom of a DOWNTREND (bullish reversal)?", zh: "哪种 K 线在下跌趋势底部出现长上影线和小实体（看涨反转）？", de: "Welche Kerze zeigt langen oberen Docht und kleinen Körper am Ende eines ABWÄRTSTRENDS?" },
    options: { hu: ["Shooting Star", "Hanging Man", "Inverted Hammer", "Doji"], en: ["Shooting Star", "Hanging Man", "Inverted Hammer", "Doji"], zh: ["流星线 (Shooting Star)", "上吊线 (Hanging Man)", "倒锤子线 (Inverted Hammer)", "十字星 (Doji)"], de: ["Shooting Star", "Hanging Man", "Inverted Hammer", "Doji"] },
    correct: 2,
    exp: { hu: "Az Inverted Hammer geometriailag hasonlít a Shooting Starra, de csökkenő trend alján (C > O) bika fordulatot jelez.", en: "Inverted Hammer shares Shooting Star's silhouette but occurs after a downtrend with C > O as a bullish omen.", zh: "倒锤子线与流星线外形相似，但出现在下跌末端且常为阳线，预示看涨反转。", de: "Der Inverted Hammer hat die Form eines Shooting Star, tritt aber am Ende eines Abwärtstrends auf." }
  },
  {
    id: "q7", chapter: "ch3",
    q: { hu: "A London Breakout stratégia melyik kritikus 1 órás ablakból veszi a kitörési sávot (téli időszámítás szerint)?", en: "Which crucial 1-hour pre-open window defines the London Breakout range (standard GMT)?", zh: "伦敦突破策略（标准格林威治时间）采用哪一个关键小时的高低点设定上下轨？", de: "Welches kritische 1-Stunden-Fenster definiert die Spanne beim London Breakout (GMT)?" },
    options: { hu: ["GMT 00:00–00:59", "GMT 07:00–07:59", "GMT 12:00–12:59", "GMT 21:00–21:59"], en: ["GMT 00:00–00:59", "GMT 07:00–07:59", "GMT 12:00–12:59", "GMT 21:00–21:59"], zh: ["GMT 00:00–00:59", "GMT 07:00–07:59", "GMT 12:00–12:59", "GMT 21:00–21:59"], de: ["GMT 00:00–00:59", "GMT 07:00–07:59", "GMT 12:00–12:59", "GMT 21:00–21:59"] },
    correct: 1,
    exp: { hu: "GMT 07:00–07:59 az utolsó óra a londoni GMT 08:00 nyitás előtt, amely sűríti a tokiói szesszió éjszakai információit.", en: "GMT 07:00–07:59 immediately precedes London's GMT 08:00 open and summarizes overnight Asian order flow.", zh: "GMT 07:00–07:59 紧接伦敦 GMT 08:00 开盘，浓缩了整个亚太隔夜时段信息。", de: "GMT 07:00–07:59 liegt unmittelbar vor dem London-Start um 08:00 GMT." }
  },
  {
    id: "q8", chapter: "ch3",
    q: { hu: "A Dual Thrust stratégiában mit eredményez, ha k₁ < k₂ (pl. k₁ = 0.3, k₂ = 0.7)?", en: "In Dual Thrust, what bias is introduced by setting k₁ < k₂ (e.g., k₁ = 0.3, k₂ = 0.7)?", zh: "在 Dual Thrust 策略中，设置 k₁ < k₂（如 k₁ = 0.3, k₂ = 0.7）会产生什么偏向？", de: "Welche Ausrichtung entsteht bei Dual Thrust mit k₁ < k₂ (z. B. 0,3 vs. 0,7)?" },
    options: {
      hu: ["Medve (short) preferencia", "Bika (long) preferencia — közelebbi felső vételi küszöb", "Nulla pozíció egész nap", "Azonnali stop-loss minden gyertyán"],
      en: ["Bearish bias", "Bullish bias — tighter upper buy trigger relative to lower sell trigger", "No trades allowed", "Tighter fixed stop-loss"],
      zh: ["偏空设置", "偏多设置 —— 上轨买入触发价更接近开盘价，更容易做多", "全天禁止交易", "更紧的固定止损"],
      de: ["Bärische Präferenz", "Bullische Präferenz — engerer oberer Kaufschwelle", "Keine Trades", "Engerer fixer Stop-Loss"]
    },
    correct: 1,
    exp: { hu: "Mivel Buy_Trigger = Open + k₁·Range, a kisebb k₁ közelebb hozza a vételi kitörési szintet, megkönnyítve a long belépést.", en: "Smaller k₁ places Open + k₁·Range closer to Open, triggering longs more easily than shorts.", zh: "k₁ 越小，Open + k₁·Range 越靠近开盘价，多头触发门槛越低。", de: "Kleineres k₁ rückt Open + k₁·Range näher an den Eröffnungskurs." }
  },
  {
    id: "q9", chapter: "ch4",
    q: { hu: "Mi történik a Parabolic SAR-ral abban a pillanatban, amikor emelkedő trendben az árfolyam az aktuális SAR alá esik?", en: "What happens to Parabolic SAR the moment price falls below SAR during an uptrend?", zh: "上涨趋势中价格跌破当前 Parabolic SAR 的瞬间会发生什么？", de: "Was geschieht beim Parabolic SAR, wenn der Kurs im Aufwärtstrend unter den SAR fällt?" },
    options: {
      hu: ["Az AF megduplázódik", "A trend megfordul, az új SAR az előző trend extrém csúcsára (EP) ugrik, és az AF visszaáll 0.02-re", "A SAR 0 lesz", "A SAR változatlan marad"],
      en: ["AF doubles", "Trend flips to down, new SAR jumps to prior uptrend's Extreme Point (EP), and AF resets to 0.02", "SAR resets to zero", "SAR stays frozen"],
      zh: ["AF 翻倍", "趋势翻转为下跌，新 SAR 跳至前高极值点 (EP)，同时 AF 重置为 0.02", "SAR 归零", "SAR 保持冻结不变"],
      de: ["AF verdoppelt sich", "Trend kippt auf Abwärts, neuer SAR springt auf das vorherige EP und AF startet wieder bei 0,02", "SAR wird 0", "SAR bleibt unverändert"]
    },
    correct: 1,
    exp: { hu: "Trendforduláskor a SAR mindig az előző trend legtávolabbi EP pontjára áll át, és a gyorsulás elölről (0.02) indul.", en: "Reversal sets SAR = prior EP (highest high of the ended uptrend) and resets AF back to its initial 0.02.", zh: "趋势翻转瞬间，新 SAR 重置为旧趋势的最高极值点 EP，同时 AF 重置为初始值 0.02。", de: "Beim Wechsel wird SAR auf das alte EP gesetzt und AF auf 0,02 zurückgesetzt." }
  },
  {
    id: "q10", chapter: "ch4",
    q: { hu: "Mi a célja a Parabolic SAR kétgyertyás korlátozásának (clamping) emelkedő trendben?", en: "What is the purpose of prior two-bar clamping in an uptrending Parabolic SAR?", zh: "上涨趋势中 Parabolic SAR 前两柱钳位规则的目的是什么？", de: "Wozu dient das Zwei-Kerzen-Clamping beim steigenden Parabolic SAR?" },
    options: {
      hu: ["Hogy a SAR soha ne lépje túl az előző két gyertya minimumát (Low), megelőzve az azonnali önkiütést", "Hogy a SAR mindig az átlagár felett legyen", "Hogy ne kelljen EP-t számolni", "Hogy az AF elérje az 1.0-t"],
      en: ["Ensure tomorrow's SAR never exceeds min(Low_{t-1}, Low_{t-2}), preventing premature self-flipping", "Keep SAR above Close", "Eliminate EP tracking", "Push AF to 1.0"],
      zh: ["确保次日 SAR 不高于前两日最低价，避免正常回撤时误触发翻转", "让 SAR 始终高于收盘价", "免去记录极值点 EP", "将 AF 推升至 1.0"],
      de: ["Verhindern, dass der SAR über min(Low_{t-1}, Low_{t-2}) steigt und sich selbst auslöst", "SAR über Close halten", "EP eliminieren", "AF auf 1,0 erhöhen"]
    },
    correct: 0,
    exp: { hu: "A clamping megakadályozza, hogy a gyorsuló SAR beleugorjon a közvetlen múlt gyertyáiba és téves fordulót okozzon.", en: "Clamping keeps the accelerating stop strictly below recent price floors.", zh: "钳位约束保证加速上移的止损点不会穿透最近两根 K 线底部。", de: "Clamping hält den beschleunigenden Stop strikt unter den jüngsten Tiefs." }
  },
  {
    id: "q11", chapter: "ch5",
    q: { hu: "A Bollinger-szalagos W-alj (Double Bottom) mintázatban miből látszik a második mélypontnál, hogy az eladói nyomás gyengül?", en: "In a Bollinger Band W-Bottom, what confirms weakening selling pressure at the second trough?", zh: "在布林带 W 底形态中，第二次探底的什么特征确认了抛压衰竭？", de: "Was bestätigt beim Bollinger-W-Boden am zweiten Tief nachlassenden Verkaufsdruck?" },
    options: {
      hu: ["A 2. mélypont messze az alsó szalag alá szakad", "A 2. mélypont az alsó szalag FELETT fordul (még akkor is, ha abszolút árban közel van az 1.-höz)", "A felső szalag eltűnik", "A szórás negatív lesz"],
      en: ["Second trough crashes far below the lower band", "Second trough holds ABOVE the lower Bollinger band (stronger relative band position)", "Upper band vanishes", "Standard deviation turns negative"],
      zh: ["次低点大幅跌穿下轨", "次低点稳守布林下轨上方（即便绝对价格接近甚至略低于第一低点）", "上轨消失", "标准差变为负数"],
      de: ["Zweites Tief fällt weit unter das untere Band", "Zweites Tief bleibt OBERHALB des unteren Bollinger-Bandes", "Oberes Band verschwindet", "Standardabweichung wird negativ"]
    },
    correct: 1,
    exp: { hu: "John Bollinger kulcsfeltétele: az 1. mélypont az alsó szalagon kívül, a 2. mélypont pedig már a szalagon BELÜL alakul ki.", en: "Trough 1 pierces outside the lower band while Trough 2 stays inside — proving lower relative downward momentum.", zh: "第一低点在下轨之外、第二低点回到下轨之内，说明相对下行动能明显衰减。", de: "Tief 1 liegt außerhalb, Tief 2 innerhalb des unteren Bandes — ein klares Zeichen für nachlassenden Druck." }
  },
  {
    id: "q12", chapter: "ch5",
    q: { hu: "Mi a különbség a repó 9. (Bollinger) és 10. (RSI) mintázatfelismerő stratégiája között?", en: "How does Strategy #10 (RSI Pattern Recognition) differ from Strategy #9 (Bollinger Pattern Recognition)?", zh: "仓库第 10 个策略（RSI 形态识别）与第 9 个（布林带形态识别）的核心区别是什么？", de: "Wie unterscheidet sich Strategie #10 (RSI-Muster) von #9 (Bollinger-Muster)?" },
    options: {
      hu: ["Az RSI stratégia közvetlenül az RSI oszcillátor görbéjén keres Fej-Váll alakzatot az árgörbe helyett", "Az RSI nem használ múltbeli adatot", "A Bollinger nem használ szórást", "Nincs köztük különbség"],
      en: ["RSI Pattern Recognition detects Head & Shoulders directly on the RSI oscillator series rather than raw price", "RSI uses no historical data", "Bollinger ignores volatility", "They are identical"],
      zh: ["RSI 策略直接在 RSI 振荡器曲线上识别头肩形态，而非在原始价格曲线上识别", "RSI 不使用历史数据", "布林带不使用标准差", "两者完全相同"],
      de: ["RSI erkennt Schulter-Kopf-Schulter direkt auf der RSI-Kurve statt auf dem Kursverlauf", "RSI braucht keine Historie", "Bollinger nutzt keine Varianz", "Kein Unterschied"]
    },
    correct: 0,
    exp: { hu: "A 10. stratégia a 0–100 közé normalizált RSI sorozaton futtatja a csúcs-mélypont Fej-Váll felismerőt.", en: "Applying pattern recognition in the bounded RSI domain normalizes scale across regimes and highlights momentum exhaustion.", zh: "在 [0, 100] 有界 RSI 空间中做形态识别，能直接捕捉动量结构的衰竭。", de: "Mustererkennung direkt im normierten RSI-Raum macht Momentum-Erschöpfung sichtbar." }
  },
  {
    id: "q13", chapter: "ch6",
    q: { hu: "Mi az Engle–Granger kétlépcsős kointegrációs vizsgálat második lépése?", en: "What is Step 2 of the Engle–Granger two-step cointegration test?", zh: "Engle–Granger 两步协整检验的第二步是什么？", de: "Was ist Schritt 2 des Engle-Granger-Kointegrationstests?" },
    options: {
      hu: ["K-Means klaszterezés", "Augmented Dickey–Fuller (ADF) egységgyök-teszt az OLS regresszió maradéktagján (ε_t)", "Black–Scholes opcióárazás", "Heikin-Ashi simítás"],
      en: ["K-Means clustering", "Augmented Dickey–Fuller (ADF) unit-root test on the OLS regression residuals (ε_t)", "Black–Scholes pricing", "Heikin-Ashi smoothing"],
      zh: ["K-Means 聚类", "对第一步 OLS 回归得到的残差序列 ε_t 执行 ADF 单位根平稳性检验", "Black–Scholes 期权定价", "Heikin-Ashi 平滑"],
      de: ["K-Means-Clustering", "Augmented-Dickey-Fuller-Einheitswurzeltest (ADF) auf den OLS-Residuen ε_t", "Black-Scholes-Bewertung", "Heikin-Ashi-Glättung"]
    },
    correct: 1,
    exp: { hu: "Csak akkor kointegrált a pár, ha az OLS maradéktagja (spread) szignifikánsan stacionárius (ADF p < 0.05).", en: "Cointegration holds only when the OLS residual spread rejects the unit-root null under the ADF test.", zh: "只有当 OLS 残差价差通过 ADF 检验拒绝单位根原假设时，协整关系才成立。", de: "Kointegration besteht nur, wenn der ADF-Test für die OLS-Residuen Stationarität bestätigt." }
  },
  {
    id: "q14", chapter: "ch6",
    q: { hu: "Pair Tradingnél ha a standardizált spread z_t = (Y_t − α − βX_t − μ)/σ meghaladja a +2σ küszöböt, mit kereskedünk?", en: "In Pair Trading, when z_t = (Y_t − α − βX_t − μ)/σ rises above +2σ, what position do we open?", zh: "在配对交易中，当标准化价差 z_t 突破 +2σ 上轨时，应如何建仓？", de: "Welche Position eröffnet Pair Trading, wenn z_t über +2σ steigt?" },
    options: {
      hu: ["Long Y és Long X", "Short Y (drága) és Long β·X (olcsó)", "Long Y és Short β·X", "Semmit, várunk +10σ-ig"],
      en: ["Long Y and Long X", "Short Y (overvalued) and Long β·X (undervalued)", "Long Y and Short β·X", "Wait for +10σ"],
      zh: ["同时做多 Y 与 X", "做空高估的 Y，同时按 β 比例做多低估的 X", "做多 Y 并做空 X", "等待 +10σ"],
      de: ["Long Y und Long X", "Short Y (teuer) und Long β·X (günstig)", "Long Y und Short β·X", "Auf +10σ warten"]
    },
    correct: 1,
    exp: { hu: "Pozitív extrém z-score esetén Y túl drága X-hez képest, így Y short + β·X long piacsemleges pozícióval fogadunk a visszatérésre.", en: "Positive z_t means Y is rich relative to β·X; we short the expensive leg (Y) and buy the cheap leg (β·X).", zh: "z_t > +2σ 说明 Y 相对 X 被高估，应做空 Y、做多 β·X 等待价差回归均值。", de: "Bei z_t > +2σ ist Y relativ zu teuer: Short Y und Long β·X." }
  },
  {
    id: "q15", chapter: "ch7",
    q: { hu: "Az Oil Money Trading backtest milyen statisztikai kapuval (gate) védi ki, hogy gyenge olaj–deviza kapcsolat mellett kereskedjen?", en: "Which statistical gate in Oil Money Trading backtest prevents trading when the oil–FX relationship breaks down?", zh: "Oil Money 回测脚本使用哪项统计门控指标来防止在油价与汇率脱钩时交易？", de: "Welches statistische Gate verhindert im Oil-Money-Backtest Trades bei zerbrochener Öl-FX-Kopplung?" },
    options: {
      hu: ["Gördülő OLS determinációs együttható: R² > 0.70", "RSI > 80", "VIX < 10", "Csak pénteki kereskedés"],
      en: ["Rolling OLS coefficient of determination: R² > 0.70", "RSI > 80", "VIX < 10", "Friday-only filter"],
      zh: ["滚动 OLS 回归拟合优度门控：R² > 0.70", "RSI > 80", "VIX < 10", "仅在周五交易"],
      de: ["Rollierendes OLS-Bestimmtheitsmaß: R² > 0,70", "RSI > 80", "VIX < 10", "Nur Freitags-Filter"]
    },
    correct: 0,
    exp: { hu: "Csak akkor állítja fel a ±2σ belépési sávokat, ha a gördülő OLS R² értéke meghaladja a 0,70 küszöböt — plusz 10 napos időstop és árstop védi a pozíciót.", en: "Signals activate only when rolling OLS R² exceeds 0.70, reinforced by a 10-day holding limit and price stop.", zh: "仅当滚动 OLS 的 R² > 0.70 时才启用 ±2σ 信号，同时叠加 10 日持仓上限与止损。", de: "Signale werden nur bei R² > 0,70 aktiviert, ergänzt durch 10-Tage-Zeitstopp und Kursstopp." }
  },
  {
    id: "q16", chapter: "ch7",
    q: { hu: "Miért alkalmazott az Oil Money projekt K-Means klaszterezést (Elbow & Silhouette) az olajdeviza adatokon?", en: "Why did the Oil Money project apply K-Means clustering (with Elbow & Silhouette) to petrocurrency datasets?", zh: "为什么石油货币项目要在汇率与油价数据上使用 K-Means 聚类（配手肘法与轮廓系数）？", de: "Warum nutzt das Oil-Money-Projekt K-Means-Clustering (Elbow & Silhouette)?" },
    options: {
      hu: ["Árfolyam-előrejelzésre mélyhálóval", "Eltérő makrogazdasági rezsimek (pl. 2016 előtti vs. 2017 utáni strukturális törések) szétválasztására", "Opciós prémium számításra", "Kereskedési jutalék becslésére"],
      en: ["Deep learning price prediction", "Separating distinct macroeconomic structural regimes (e.g., pre-2016 vs. post-2017 shifts)", "Option pricing", "Commission estimation"],
      zh: ["用于深度学习直接预测价格", "识别并拆分不同的宏观结构性体制（如 2016 前后断点）", "计算期权费", "估计佣金"],
      de: ["Deep-Learning-Prognose", "Trennung struktureller Makro-Regime (z. B. vor 2016 vs. nach 2017)", "Optionsbewertung", "Gebührenschätzung"]
    },
    correct: 1,
    exp: { hu: "Az egyetlen globális regresszió elbukik rezsimváltáskor; a K-Means feltárta a különálló korszakokat (pl. RUB 2016 előtt/után, COP 2017 előtt/után).", en: "A single global regression mixes incompatible regimes; K-Means cleanly partitioned pre/post structural breaks.", zh: "全局单一回归会混淆不同宏观阶段，K-Means 清晰分开了制裁或政策转向前后的数据体制。", de: "Eine einzelne Regression vermischt inkompatible Regime; K-Means trennt Strukturbrüche sauber." }
  },
  {
    id: "q17", chapter: "ch8",
    q: { hu: "Milyen optimalizálási feladatot old meg a Smart Farmers projekt a gazdálkodók ültetési döntésének modellezésére?", en: "What optimization class does the Smart Farmers project solve to model farmer crop allocation?", zh: "智慧农场项目通过哪类数学优化模型来刻画理性农民的作物种植面积分配？", de: "Welche Optimierungsklasse löst das Smart-Farmers-Projekt für die Anbauplanung?" },
    options: {
      hu: ["Konvex kvadratikus programozás (QP) lineáris földterület-korláttal", "Egészértékű utazó ügynök feladat", "Genetikus algoritmus opciós láncra", "Fourier-transzformáció"],
      en: ["Convex Quadratic Programming (QP) under arable land constraints", "Traveling Salesman Problem", "Genetic algorithm on options", "Fast Fourier Transform"],
      zh: ["耕地面积线性约束下的凸二次规划（QP）", "旅行商问题", "期权遗传算法", "快速傅里叶变换"],
      de: ["Konvexe Quadratische Programmierung (QP) unter Flächenrestriktionen", "Handlungsreisendenproblem", "Genetischer Algorithmus", "Fourier-Transformation"]
    },
    correct: 0,
    exp: { hu: "A lineáris keresleti görbe (P = α − βQ) miatt a bevétel P·Q = αQ − βQ² kvadratikus, így konvex QP-vel oldható meg globálisan.", en: "Linear inverse demand makes revenue P(Q)·Q quadratic, yielding a globally solvable Convex QP over the land simplex.", zh: "线性反需求函数使总收入呈凹二次型，在线性耕地约束下构成凸二次规划。", de: "Lineare Nachfrage ergibt quadratischen Erlös — ein global lösbares konvexes QP." }
  },
  {
    id: "q18", chapter: "ch8",
    q: { hu: "A Portfolio Optimization projektben hogyan alakítja át a gráfelmélet két eszköz ρ_{ij} korrelációját metrikus távolsággá?", en: "In the Portfolio Optimization project, how is correlation ρ_{ij} converted into a metric graph distance?", zh: "在图论组合优化项目中，如何将相关系数 ρ_{ij} 转换为满足三角不等式的图距离？", de: "Wie wandelt das Portfolio-Graph-Projekt die Korrelation ρ_{ij} in eine metrische Distanz um?" },
    options: { hu: ["d = 1 / ρ_{ij}", "d = √(2(1 − ρ_{ij}))", "d = ρ_{ij}²", "d = ln(ρ_{ij})"], en: ["d = 1 / ρ_{ij}", "d = √(2(1 − ρ_{ij}))", "d = ρ_{ij}²", "d = ln(ρ_{ij})"], zh: ["d = 1 / ρ_{ij}", "d = √(2(1 − ρ_{ij}))", "d = ρ_{ij}²", "d = ln(ρ_{ij})"], de: ["d = 1 / ρ_{ij}", "d = √(2(1 − ρ_{ij}))", "d = ρ_{ij}²", "d = ln(ρ_{ij})"] },
    correct: 1,
    exp: { hu: "A Mantegna-féle d = √(2(1 − ρ)) valódi euklideszi metrika (ρ=1 ⇒ d=0; ρ=−1 ⇒ d=2), amelyre Minimum Spanning Tree építhető.", en: "Mantegna's d = √(2(1 − ρ)) satisfies all metric axioms (ρ=1 ⇒ 0, ρ=−1 ⇒ 2) so MST diversification is well-defined.", zh: "Mantegna 距离 d = √(2(1 − ρ)) 满足非负性、对称性与三角不等式，可用于构建最小生成树。", de: "Mantegnas d = √(2(1 − ρ)) erfüllt alle Metrik-Axiome für Minimum Spanning Trees." }
  },
  {
    id: "q19", chapter: "ch9",
    q: { hu: "Miért tartalmaz a Geometriai Brown-mozgás diszkrét képlete −½σ² tagot a driftben?", en: "Why does the exact discrete Geometric Brownian Motion step contain −½σ² in its drift?", zh: "几何布朗运动精确离散更新方程的漂移项中为什么必须包含 −½σ²？", de: "Warum enthält der exakte diskrete GBM-Schritt den Term −½σ² im Drift?" },
    options: {
      hu: ["Az Itô-lemma másodrendű volatilitási korrekciója miatt (dW² = dt)", "A bróker jutalék levonása miatt", "A szökőévek kompenzálására", "Hiba a képletben"],
      en: ["Itô's Lemma second-order convexity correction (since (dW)² = dt)", "Brokerage commission adjustment", "Leap-year calendar correction", "A typographical error"],
      zh: ["源于伊藤引理中 (dW)² = dt 产生的二阶凸性修正", "扣除券商手续费", "闰年日历修正", "公式印刷错误"],
      de: ["Itô-Lemma-Konvexitätskorrektur zweiter Ordnung wegen (dW)² = dt", "Gebührenabzug", "Schaltjahrkorrektur", "Druckfehler"]
    },
    correct: 0,
    exp: { hu: "Az ln(S) második deriváltja −1/S², így Itô-lemmából d(ln S) = (μ − ½σ²)dt + σ dW adódik.", en: "Applying Itô's Lemma to ln(S) produces −½σ²dt from the second derivative −1/S².", zh: "对 ln(S) 应用伊藤引理，二阶导数 −1/S² 必然导出 −½σ²dt 修正项。", de: "Die zweite Ableitung von ln(S) liefert über das Itô-Lemma exakt −½σ²dt." }
  },
  {
    id: "q20", chapter: "ch9",
    q: { hu: "Mi volt a Monte Carlo projekt legfőbb empirikus konklúziója a részvényirány-előrejelzésről?", en: "What was the main empirical finding of the Monte Carlo project regarding stock direction forecasting?", zh: "蒙特卡洛研究项目关于预测股票未来涨跌方向的核心实证结论是什么？", de: "Was war das zentrale empirische Ergebnis des Monte-Carlo-Projekts zur Kursrichtungsprognose?" },
    options: {
      hu: ["1000 szimuláció felett 90% feletti a pontosság", "A tanuló adathoz legjobban illeszkedő pálya mintán kívül pénzfeldobás (~50%) szintű — „kártyavár”", "Csak technológiai részvényeken működik", "Minél nagyobb a σ, annál pontosabb"],
      en: ["Over 90% accuracy above 1,000 paths", "Selecting the best-fit historical path yields coin-flip (~50%) out-of-sample accuracy — a 'house of cards'", "Works only on tech stocks", "Higher σ increases directional accuracy"],
      zh: ["超过 1000 条路径后胜率高于 90%", "挑选历史最拟合路径在样本外仅约 50% 抛硬币胜率，纯属“纸牌屋”", "仅对科技股有效", "波动率越大预测越准"],
      de: ["Über 90 % Trefferquote ab 1.000 Pfaden", "Best-Fit-Pfadselektion liefert out-of-sample nur ~50 % (Münzwurf) — ein 'Kartenhaus'", "Funktioniert nur bei Tech-Aktien", "Höheres σ verbessert die Prognose"]
    },
    correct: 1,
    exp: { hu: "Mivel a Brown-növekmények függetlenek, a múltbeli zajhoz illesztett pálya nem prediktív — a Monte Carlo árazásra és kockázatbecslésre való.", en: "Independent Brownian shocks make historical path-matching non-predictive out-of-sample.", zh: "独立增量决定了拟合历史噪声毫无未来预测力，蒙特卡洛应用于定价与风险分布。", de: "Unabhängige Brownsche Schocks verhindern prädiktive Kraft historischer Pfad-Matches." }
  },
  {
    id: "q21", chapter: "ch10",
    q: { hu: "Ha egy Long Straddle kötési ára K = 100, a Call ára 6, a Put ára 5, mely áraknál lesz lejáratkor nyereséges a pozíció?", en: "For a Long Straddle at strike K = 100 with Call = 6 and Put = 5, at which expiration prices is the trade profitable?", zh: "买入执行价 K = 100 的跨式组合，Call = 6、Put = 5，到期价格落在哪一区间时盈利？", de: "Ein Long Straddle bei K = 100 kostet Call = 6 und Put = 5. Wann entsteht bei Verfall Gewinn?" },
    options: { hu: ["94 és 105 között", "89 alatt vagy 111 felett", "Csak 100-nál", "95 alatt vagy 106 felett"], en: ["Between 94 and 105", "Below 89 or above 111", "Only at 100", "Below 95 or above 106"], zh: ["94 与 105 之间", "低于 89 或高于 111", "仅在 100 时", "低于 95 或高于 106"], de: ["Zwischen 94 und 105", "Unter 89 oder über 111", "Nur bei 100", "Unter 95 oder über 106"] },
    correct: 1,
    exp: { hu: "Az összprémium C₀ + P₀ = 6 + 5 = 11, így a két fedezeti pont K − 11 = 89 és K + 11 = 111.", en: "Total premium paid is 6 + 5 = 11, setting breakevens at 100 − 11 = 89 and 100 + 11 = 111.", zh: "总权利金支出为 6 + 5 = 11，故盈亏平衡点为 89 与 111，超出该区间即盈利。", de: "Gesamtprämie = 11 ⇒ Break-even-Punkte bei 89 und 111." }
  },
  {
    id: "q22", chapter: "ch10",
    q: { hu: "Milyen előjelű egy ATM Long Straddle Gamma (Γ), Vega (ν) és Theta (Θ) értéke?", en: "What are the signs of Gamma (Γ), Vega (ν), and Theta (Θ) for an ATM Long Straddle?", zh: "平值买入跨式组合（ATM Long Straddle）的 Gamma、Vega 与 Theta 符号分别是？", de: "Welche Vorzeichen haben Gamma (Γ), Vega (ν) und Theta (Θ) eines ATM Long Straddle?" },
    options: { hu: ["Γ < 0, ν < 0, Θ > 0", "Γ > 0, ν > 0, Θ < 0", "Γ > 0, ν < 0, Θ > 0", "Mindhárom nulla"], en: ["Γ < 0, ν < 0, Θ > 0", "Γ > 0, ν > 0, Θ < 0", "Γ > 0, ν < 0, Θ > 0", "All zero"], zh: ["Γ < 0, ν < 0, Θ > 0", "Γ > 0, ν > 0, Θ < 0", "Γ > 0, ν < 0, Θ > 0", "全为零"], de: ["Γ < 0, ν < 0, Θ > 0", "Γ > 0, ν > 0, Θ < 0", "Γ > 0, ν < 0, Θ > 0", "Alle null"] },
    correct: 1,
    exp: { hu: "Opcióvásárlóként pozitív Gamma (konvexitás) és pozitív Vega (volatilitás-érzékenység) a jutalom, negatív Theta (időkopás) az ára.", en: "Long options own convexity (+Γ) and volatility (+ν) while paying daily time decay (−Θ).", zh: "期权买方享有正 Gamma 与正 Vega，代价是每日承担负 Theta 时间衰减。", de: "Long-Optionen besitzen +Γ und +ν und bezahlen dafür mit −Θ (Zeitwertverlust)." }
  },
  {
    id: "q23", chapter: "ch11",
    q: { hu: "Miért súlyozza a CBOE VIX képlet az OTM opciókat ΔK_i / K_i² arányban?", en: "Why does the CBOE VIX formula weight OTM options by ΔK_i / K_i²?", zh: "为什么 CBOE VIX 公式对各虚值期权赋予 ΔK_i / K_i² 权重？", de: "Warum gewichtet die CBOE-VIX-Formel OTM-Optionen mit ΔK_i / K_i²?" },
    options: {
      hu: ["Mert a variancia-swapot replikáló log-kontraktus (−ln K) második deriváltja pontosan 1/K²", "Mert az S&P 500 részvények száma 500", "Mert a magas kötési árakat akarja előnyben részesíteni", "Önkényes empirikus konstans"],
      en: ["Because the second derivative of the variance-swap log contract (−ln K) is exactly 1/K²", "Because S&P 500 has 500 stocks", "To overweight high-strike calls", "An arbitrary empirical constant"],
      zh: ["因为复制方差互换的对数合约 (−ln K) 的二阶导数正好等于 1/K²", "因为标普 500 包含 500 只股票", "为了给高执行价看涨期权更高权重", "纯属经验常数"],
      de: ["Weil die zweite Ableitung des Log-Kontrakts (−ln K) exakt 1/K² beträgt", "Wegen der 500 Aktien im S&P 500", "Um hohe Calls zu bevorzugen", "Willkürliche Konstante"]
    },
    correct: 0,
    exp: { hu: "A Carr–Madan / Demeterfi statikus replikációból f''(K) = (−ln K)'' = 1/K² adódik, amit diszkrét Riemann-összeggel közelítünk.", en: "Static replication weights each strike by f''(K); for f(K) = −ln(K), f''(K) = 1/K².", zh: "由静态复制定理，每档执行价权重为 f''(K)，对 −ln(K) 求二阶导即得 1/K²。", de: "Statische Replikation gewichtet mit f''(K) = (−ln K)'' = 1/K²." }
  },
  {
    id: "q24", chapter: "ch11",
    q: { hu: "Hogyan határozza meg a VIX Calculator az F forward indexszintet az opciós láncból?", en: "How does the VIX Calculator infer the forward price F from the option chain?", zh: "VIX 计算器如何从期权链中反推出远期价格 F？", de: "Wie bestimmt der VIX-Rechner den Forward-Kurs F aus der Optionskette?" },
    options: {
      hu: ["A legnagyobb forgalmú Put árából", "Put–Call paritással azon a K* kötési áron, ahol |C(K*) − P(K*)| minimális: F = K* + e^{rT}(C − P)", "A 20 napos mozgóátlagból", "A múlt havi záróárból"],
      en: ["From the highest-volume Put", "Via Put–Call parity at the strike K* minimizing |C(K*) − P(K*)|: F = K* + e^{rT}(C − P)", "From a 20-day SMA", "From last month's close"],
      zh: ["取成交量最大的看跌期权价格", "在 |C(K*) − P(K*)| 最小的行权价 K* 处利用看涨看跌平价计算：F = K* + e^{rT}(C − P)", "取 20 日均线", "取上月收盘价"],
      de: ["Aus dem meistgehandelten Put", "Per Put-Call-Parität beim Strike K* mit minimalem |C − P|: F = K* + e^{rT}(C − P)", "Aus dem 20-Tage-SMA", "Aus dem Vormonatsschluss"]
    },
    correct: 1,
    exp: { hu: "Az ATM-hez legközelebbi K* kötési árnál a Put–Call paritás közvetlenül és osztalék-előrejelzés nélkül megadja az implikált forward árat.", en: "At the strike minimizing |C − P|, Put–Call parity directly recovers F = K* + e^{rT}(C − P) without needing dividend forecasts.", zh: "在最接近平值的 K* 处，看涨看跌平价直接给出包含股息预期的隐含远期价 F。", de: "Beim Strike mit minimalem |C − P| liefert die Put-Call-Parität direkt F ohne Dividendenannahmen." }
  }
];
