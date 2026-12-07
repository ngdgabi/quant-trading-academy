window.QT = window.QT || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

window.QT.chapters.push(
  // =========================================================================
  // CH 08: Smart Farmers QP, Portfolio Graphs & Wisdom of Crowds
  // =========================================================================
  {
    id: "ch8", num: "08", part: "p3", tagColor: "violet",
    sourceBadge: { hu: "III. Rész • #14 Smart Farmers, #13 Portfolio Graph & #16 Crowds", en: "Part III • #14 Smart Farmers, #13 Portfolio Graph & #16 Crowds", zh: "第三部分 • #14 智慧农场、#13 图论组合与 #16 群体智慧", de: "Teil III • #14 Smart Farmers, #13 Portfolio-Graph & #16 Crowds" },
    shortTitle: { hu: "Smart Farmers, Graph & Crowds", en: "Smart Farmers, Graph & Crowds", zh: "智慧农场、图论与群体智慧", de: "Smart Farmers, Graph & Crowds" },
    title: {
      hu: "08. Konvex agrár-optimalizálás, gráfelméleti portfóliók és a tömeg bölcsessége",
      en: "08. Agricultural Convex Optimization, Portfolio Graphs & Wisdom of Crowds",
      zh: "08. 农业凸优化、图论资产配置与群体智慧集成模型",
      de: "08. Agrar-Konvexoptimierung, Portfolio-Graphen & Weisheit der Vielen"
    },
    lead: {
      hu: "Három haladó quantamental kutatási projekt: malajziai növénytermesztés kvadratikus programozással (Smart Farmers), Markowitz vs. korrelációs gráf (Portfolio Optimization) és Dawid–Skene / Platt–Burges elemzői konszenzus (Wisdom of Crowds).",
      en: "Three advanced quantamental studies: quadratic programming of Malaysian crop allocation (Smart Farmers), Markowitz mean-variance vs. correlation graphs (Portfolio Optimization), and Dawid–Skene / Platt–Burges analyst consensus debiasing (Wisdom of Crowds).",
      zh: "三大进阶量化基本面研究：基于二次规划预测马来西亚农作物种植（智慧农场）、马科维茨均值方差 vs 相关性图论分散化（组合优化），以及 Dawid–Skene 与 Platt–Burges 卖方分析师偏差校正（群体智慧）。",
      de: "Drei fortgeschrittene Quantamental-Projekte: Quadratische Programmierung für Agrarflächen (Smart Farmers), Markowitz vs. Korrelationsgraphen (Portfolio-Optimierung) sowie Dawid-Skene / Platt-Burges Analysten-Ensembles."
    },
    sections: [
      {
        id: "ch8-s1", num: "8.1",
        title: {
          hu: "Smart Farmers — korlátozott OLS keresletbecslés és kvadratikus programozás",
          en: "Smart Farmers — Constrained OLS Demand & Quadratic Programming",
          zh: "智慧农场项目 — 约束最小二乘需求估计与二次规划种植决策",
          de: "Smart Farmers — Eingeschränkte OLS-Nachfrage & Quadratische Programmierung"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A <strong>Smart Farmers Project</strong> alternatív reálgazdasági adatokból (Malajzia 6 kulcsnövénye: olajpálma, kaucsuk, kakaó, kókusz, káposzta, mangó) próbál előnyhöz jutni az agrár-határidős piacokon. A modell <em>Homo Economicus</em> gazdálkodókat tételez fel, akik a rendelkezésre álló termőföld (<code>∑ a_i ≤ A_total</code>) és biológiai hozamkorlátok mellett maximalizálják a profitjukat, figyelembe véve a saját kínálatuk árcsökkentő hatását (lineáris inverz keresleti görbe: <code>P_i(Q_i) = α_i − β_i Q_i</code>, ahol <code>β_i ≥ 0</code> korlátozott OLS-sel becsülve).</p><p>Mivel a bevétel <code>P_i(Q_i)·Q_i = α_i Q_i − β_i Q_i²</code> konkáv kvadratikus függvény, a gazdálkodók optimális ültetési terve egy <strong>konvex kvadratikus programozási (QP)</strong> feladat! Empirikusan a modell kiválóan előrejelezte a <em>termelési volumeneket</em> (különösen az olajpálmánál), míg az exportorientált gumipiac árait a nemzetközi kereslet és a <strong>ricardói komparatív előny</strong> erősebben mozgatta.</p>",
              en: "<p>The <strong>Smart Farmers Project</strong> extracts alpha from real-economy agricultural fundamentals across 6 Malaysian crops (oil palm, rubber, cocoa, coconut, cabbage, mango). Assuming <em>Homo Economicus</em> farmers maximize profit subject to total arable land (<code>∑ a_i ≤ A_total</code>) and crop yield biology, while internalizing downward-sloping inverse demand (<code>P_i(Q_i) = α_i − β_i Q_i</code>, with <code>β_i ≥ 0</code> estimated via constrained OLS).</p><p>Because revenue <code>P_i(Q_i)·Q_i = α_i Q_i − β_i Q_i²</code> is concave quadratic, optimal planting becomes a <strong>Convex Quadratic Programming (QP)</strong> problem! Empirically, the model accurately forecast crop <em>production</em> (especially oil palm), whereas export-heavy rubber prices required international demand and <strong>Ricardian comparative advantage</strong>.</p>",
              zh: "<p><strong>智慧农场项目（Smart Farmers）</strong>从马来西亚 6 种核心作物（油棕、橡胶、可可、椰子、卷心菜、芒果）的实体农业数据中挖掘商品期货先机。模型假设理性农民在耕地总面积约束（<code>∑ a_i ≤ A_total</code>）与作物单产特性下最大化利润，并纳入供过于求压低价格的反需求函数（<code>P_i(Q_i) = α_i − β_i Q_i</code>，由约束 OLS 保证 <code>β_i ≥ 0</code>）。</p><p>由于收益函数 <code>α_i Q_i − β_i Q_i²</code> 呈凹二次型，农民的最优种植规划恰好构成一个<strong>凸二次规划（QP）</strong>问题！实证表明模型对油棕等作物的<em>产量预测</em>极为精准，而橡胶价格则深受国际出口需求与<strong>李嘉图比较优势</strong>影响。</p>",
              de: "<p>Das <strong>Smart-Farmers-Projekt</strong> modelliert 6 malaysische Agrargüter (Ölpalme, Kautschuk, Kakao, Kokos, Kohl, Mango). Rationale Landwirte maximieren ihren Gewinn unter Flächen- (<code>∑ a_i ≤ A_total</code>) und Ertragsrestriktionen bei fallender inverser Nachfragekurve (<code>P_i(Q_i) = α_i − β_i Q_i</code>, geschätzt per eingeschränkter OLS mit <code>β_i ≥ 0</code>).</p><p>Da der Erlös <code>α_i Q_i − β_i Q_i²</code> konkav quadratisch ist, entsteht ein <strong>konvexes Quadratisches Programm (QP)</strong>. Empirisch traf das Modell die <em>Produktionsmengen</em> (besonders Ölpalme) hervorragend, während globale Preise vom <strong>Ricardianischen komparativen Vorteil</strong> abhängen.</p>"
            }
          },
          {
            type: "formula",
            formula: "Smart Farmers QP:    max_{a ≥ 0} ∑_i [ (α_i − β_i y_i a_i)·(y_i a_i) − c_i a_i ]   s.t.  ∑_i a_i ≤ A_max\nMarkowitz MPT:       min_w  wᵀΣw   s.t.  wᵀμ ≥ R_target,  ∑ w_i = 1   |   Graph Dist: d_{ij} = √(2(1 − ρ_{ij}))\nDawid–Skene EM:      P(y_i = k | {r_{ij}}) ∝ π_k ∏_j θ_{j, k, r_{ij}}",
            caption: {
              hu: "A három quantamental pillér matematikája: konvex mezőgazdasági QP, Markowitz kovariancia vs. korrelációs távolsággráf, és a Dawid–Skene EM konszenzusmodell.",
              en: "The three quantamental engines: convex agricultural QP, Markowitz variance vs. Mantegna correlation-graph distance, and Dawid–Skene EM consensus aggregation.",
              zh: "三大基本面量化引擎公式：农业凸二次规划、马科维茨方差与 Mantegna 相关距离图、Dawid–Skene EM 群体智慧聚合。",
              de: "Die drei Quantamental-Formeln: Konvexes Agrar-QP, Markowitz-Varianz vs. Korrelationsgraph-Distanz und Dawid-Skene-EM-Konsens."
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 230" width="100%" style="max-width:760px;" xmlns="http://www.w3.org/2000/svg">
              <rect x="14" y="14" width="232" height="202" rx="12" fill="rgba(52,211,153,0.07)" stroke="#34d399" stroke-width="1.5"/>
              <text x="130" y="37" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">1. Smart Farmers QP</text>
              <polygon points="44,174 44,74 188,174" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="1.8"/>
              <ellipse cx="118" cy="112" rx="44" ry="28" fill="none" stroke="#fbbf24" stroke-dasharray="3,2"/>
              <ellipse cx="118" cy="112" rx="22" ry="14" fill="none" stroke="#fbbf24"/>
              <circle cx="104" cy="116" r="5" fill="#fb7185"/>
              <text x="130" y="198" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10">∑ aᵢ ≤ A_max • Optimal a*</text>

              <rect x="264" y="14" width="232" height="202" rx="12" fill="rgba(56,189,248,0.07)" stroke="#38bdf8" stroke-width="1.5"/>
              <text x="380" y="37" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">2. Portfolio Graph (MST)</text>
              <line x1="380" y1="84" x2="316" y2="128" stroke="#38bdf8" stroke-width="2"/>
              <line x1="380" y1="84" x2="444" y2="128" stroke="#38bdf8" stroke-width="2"/>
              <line x1="316" y1="128" x2="300" y2="168" stroke="#2dd4bf" stroke-width="1.8"/>
              <line x1="444" y1="128" x2="458" y2="168" stroke="#2dd4bf" stroke-width="1.8"/>
              <circle cx="380" cy="84" r="11" fill="#fbbf24"/><text x="380" y="88" text-anchor="middle" fill="#041017" font-size="9.5" font-weight="700">HUB</text>
              <circle cx="316" cy="128" r="9" fill="#38bdf8"/><circle cx="444" cy="128" r="9" fill="#38bdf8"/>
              <circle cx="300" cy="168" r="8" fill="#34d399"/><circle cx="458" cy="168" r="8" fill="#34d399"/>
              <text x="380" y="198" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10">Pick peripheral leaves (low ρ)</text>

              <rect x="514" y="14" width="232" height="202" rx="12" fill="rgba(167,139,250,0.07)" stroke="#a78bfa" stroke-width="1.5"/>
              <text x="630" y="37" text-anchor="middle" fill="#a78bfa" font-size="12" font-weight="700">3. Wisdom of Crowds (EM)</text>
              <rect x="536" y="62" width="60" height="24" rx="6" fill="rgba(251,113,133,0.22)" stroke="#fb7185"/><text x="566" y="78" text-anchor="middle" fill="#fb7185" font-size="9.5">Bank A</text>
              <rect x="536" y="98" width="60" height="24" rx="6" fill="rgba(56,189,248,0.22)" stroke="#38bdf8"/><text x="566" y="114" text-anchor="middle" fill="#38bdf8" font-size="9.5">Bank B</text>
              <rect x="536" y="134" width="60" height="24" rx="6" fill="rgba(52,211,153,0.22)" stroke="#34d399"/><text x="566" y="150" text-anchor="middle" fill="#34d399" font-size="9.5">Bank C</text>
              <line x1="596" y1="74" x2="648" y2="110" stroke="#94a3b8" stroke-width="1.4"/>
              <line x1="596" y1="110" x2="648" y2="110" stroke="#38bdf8" stroke-width="2"/>
              <line x1="596" y1="146" x2="648" y2="110" stroke="#34d399" stroke-width="2.4"/>
              <circle cx="678" cy="110" r="28" fill="rgba(167,139,250,0.2)" stroke="#a78bfa" stroke-width="2"/>
              <text x="678" y="108" text-anchor="middle" fill="#a78bfa" font-size="10" font-weight="700">Debiased</text>
              <text x="678" y="121" text-anchor="middle" fill="#a78bfa" font-size="10" font-weight="700">Signal</text>
              <text x="630" y="198" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10">Dawid–Skene &amp; Platt–Burges</text>
            </svg>`,
            caption: {
              hu: "Balra: a Smart Farmers konvex területallokációs szimplex-feladata. Középen: minimális feszítőfa (MST) portfólió-diverzifikációhoz. Jobbra: Dawid–Skene elemzői megbízhatósági súlyozás.",
              en: "Left: Smart Farmers convex land-allocation QP. Center: Minimum Spanning Tree (MST) graph diversification favoring peripheral low-correlation assets. Right: Dawid–Skene ensemble debiasing of sell-side analysts.",
              zh: "左图：智慧农场耕地约束凸二次规划；中图：基于最小生成树（MST）选取边缘低相关资产构建组合；右图：Dawid–Skene 对卖方分析师偏差进行加权校正。",
              de: "Links: Konvexes Smart-Farmers-QP. Mitte: Minimum-Spanning-Tree (MST) zur Diversifikation über Randknoten. Rechts: Dawid-Skene-Debiasing von Analystenschätzungen."
            }
          }
        ]
      },
      {
        id: "ch8-s2", num: "8.2",
        title: {
          hu: "Gráfelméleti portfóliók & Wisdom of Crowds (Dawid–Skene / Platt–Burges)",
          en: "Graph-Theory Portfolio Diversification & Wisdom of Crowds Ensembles",
          zh: "图论资产配置与群体智慧（Dawid–Skene / Platt–Burges）",
          de: "Graphentheoretische Portfolios & Wisdom of Crowds"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A <strong>Portfolio Optimization Project</strong> Harry Markowitz 1952-es átlag-variancia optimalizálását veti össze a gráfelméleti diverzifikációval: a korrelációs mátrixból <code>d_{ij} = √(2(1 − ρ_{ij}))</code> metrikus távolsággráfot és <em>Minimum Spanning Tree (MST)</em> / független halmaz struktúrát épít, elkerülve a kovarianciamátrix inverziójából eredő becslési zajt mintán kívül (out-of-sample).</p><p>A <strong>Wisdom of Crowds Project</strong> pedig a befektetési banki elemzők kognitív torzításait szűri ki: a <strong>Dawid–Skene</strong> (EM-algoritmussal becsült elemzői konfúziós mátrix) és a <strong>Platt–Burges</strong> algoritmus felülsúlyozza a következetesen pontos elemzőket és kiszűri az idiomatikus zajt, feltárva a kollektív konszenzus rejtett belső értékét.</p>",
              en: "<p>The <strong>Portfolio Optimization Project</strong> pits Harry Markowitz's 1952 mean-variance optimizer against graph-theoretic diversification: transforming correlations into metric distances <code>d_{ij} = √(2(1 − ρ_{ij}))</code> and selecting peripheral assets in a Minimum Spanning Tree (MST) or independent set to reduce out-of-sample covariance estimation error.</p><p>Meanwhile, the <strong>Wisdom of Crowds Project</strong> tackles sell-side analyst bias via ensemble learning: the <strong>Dawid–Skene</strong> model (estimating each analyst's latent confusion matrix via EM) and the <strong>Platt–Burges</strong> model down-weight noisy forecasters to extract debiased intrinsic value consensus.</p>",
              zh: "<p><strong>组合优化项目</strong>对比了 Markowitz 1952 年均值-方差模型与图论分散化方法：通过 <code>d_{ij} = √(2(1 − ρ_{ij}))</code> 将相关矩阵转化为度量图与最小生成树（MST），优先配置边缘低相关节点以缓解协方差矩阵求逆在样本外的估计误差放大。</p><p><strong>群体智慧项目</strong>则针对投行卖方分析师的认知偏差，运用 <strong>Dawid–Skene</strong>（EM 估计每位分析师的混淆矩阵）与 <strong>Platt–Burges</strong> 集成学习模型降低噪声分析师权重，提取更稳健的内在价值共识。</p>",
              de: "<p>Das <strong>Portfolio-Optimization-Projekt</strong> vergleicht Markowitz (1952) mit graphentheoretischer Diversifikation über die Distanzmetrik <code>d_{ij} = √(2(1 − ρ_{ij}))</code> und Minimum Spanning Trees (MST) zur Reduktion von Out-of-Sample-Schätzfehlern.</p><p>Das <strong>Wisdom-of-Crowds-Projekt</strong> nutzt Ensemble-Verfahren (<strong>Dawid-Skene</strong> per EM-Algorithmus und <strong>Platt-Burges</strong>), um systematische Verzerrungen einzelner Bankanalysten herauszufiltern.</p>"
            }
          },
          { type: "simulator", simId: "smartPortfolioLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 09: Stochastic Modeling & Overfitting Critique — Monte Carlo Project
  // =========================================================================
  {
    id: "ch9", num: "09", part: "p4", tagColor: "rose",
    sourceBadge: { hu: "IV. Rész • #11 Monte Carlo Project", en: "Part IV • #11 Monte Carlo Project", zh: "第四部分 • #11 蒙特卡洛批判项目", de: "Teil IV • #11 Monte-Carlo-Projekt" },
    shortTitle: { hu: "Monte Carlo & Overfitting Kritika", en: "Monte Carlo & Overfitting Critique", zh: "蒙特卡洛模拟与过拟合批判", de: "Monte Carlo & Overfitting-Kritik" },
    title: {
      hu: "09. Sztochasztikus árfolyam-modellezés és kártyavár-kritika: Monte Carlo Project",
      en: "09. Stochastic Price Modeling & The House-of-Cards Critique: Monte Carlo Project",
      zh: "09. 随机价格过程与纸牌屋批判：蒙特卡洛模拟项目",
      de: "09. Stochastische Kursmodellierung & Kartenhaus-Kritik: Monte-Carlo-Projekt"
    },
    lead: {
      hu: "Geometriai Brown-mozgás (GBM) és Itô-lemma — és a repó híres empirikus cáfolata arról, miért „kártyavár” a Monte Carlo irány-előrejelzés (best-fit path túlillesztés), illetve mire való a Monte Carlo a valódi kvant pénzügyben.",
      en: "Geometric Brownian Motion (GBM) and Itô's Lemma — alongside the repository's celebrated empirical refutation ('house of cards') exposing why best-fit simulated path selection fails out-of-sample, and where Monte Carlo truly shines.",
      zh: "深入几何布朗运动（GBM）与伊藤引理，结合仓库著名的“纸牌屋”实证批判：剖析挑选历史最拟合模拟路径为何必然导致样本外惨败，以及蒙特卡洛在期权定价与 VaR 风控中的真正用武之地。",
      de: "Geometrische Brownsche Bewegung (GBM) & Itô-Lemma — plus die empirische Widerlegung ('Kartenhaus'), warum Best-Fit-Pfadselektion out-of-sample versagt und wofür Monte Carlo wirklich dient."
    },
    sections: [
      {
        id: "ch9-s1", num: "9.1",
        title: {
          hu: "Geometriai Brown-mozgás és a „legjobb illeszkedésű pálya” csapdája",
          en: "Geometric Brownian Motion & The Best-Fit Path Overfitting Trap",
          zh: "几何布朗运动与“历史最拟合路径”过拟合陷阱",
          de: "Geometrische Brownsche Bewegung & die Best-Fit-Overfitting-Falle"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>Számtalan népszerű blog állítja: <em>„Mivel a részvényár Wiener-folyamatként viselkedik, futtassunk 1000 Monte Carlo szimulációt, és jósoljuk meg a jövőbeli árfolyamot!”</em> A <code>Monte Carlo project/Monte Carlo backtest.py</code> kíméletlen empirikus tesztnek veti alá ezt a mítoszt (GE és NVDA részvényeken, 100-tól 1000-ig növelt pályaszámmal).</p><p>Az algoritmus <code>N</code> darab Geometriai Brown-mozgás pályát generál a tanuló + teszt időszakra, kiválasztja azt a szimulált pályát, amely a <strong>tanuló időszakban a legkisebb négyzetes eltéréssel</strong> illeszkedett a múltbeli árakhoz, majd megnézi, eltalálja-e a teszt időszak irányát. Az eredmény megsemmisítő: az előrejelzési pontosság a pénzfeldobás (<strong>~50%</strong>) körül ingadozik, és a szimulációk számának növelése sem segít! Miért? Mert a Wiener-folyamat <strong>független növekményű (Markov)</strong>: a múltbeli véletlen zajhoz való illeszkedés nulla információt hordoz a jövőbeli <code>dW_t</code> zajról!</p>",
              en: "<p>Countless data-science blogs claim: <em>'Stock prices follow a Wiener process, so run 1,000 Monte Carlo simulations to forecast future price direction!'</em> <code>Monte Carlo project/Monte Carlo backtest.py</code> puts this hype under empirical fire on GE and NVDA across 100 to 1,000 simulations.</p><p>The script simulates <code>N</code> Geometric Brownian Motion paths over train+test horizons, picks the simulated path with minimum squared error on the training segment, and tests whether its continuation predicts future direction. The verdict is devastating: directional accuracy hovers around a <strong>~50% coin flip</strong> regardless of <code>N</code>. Because Brownian increments <code>dW_t</code> are strictly independent (Markov), matching historical noise carries zero predictive power for tomorrow's draw!</p>",
              zh: "<p>许多流行博客鼓吹：“股价服从维纳过程，所以跑 1000 次蒙特卡洛就能预测未来股价方向！” <code>Monte Carlo project/Monte Carlo backtest.py</code> 在 GE 与 NVDA 数据上（100 至 1000 条路径）对该说法进行了无情实证检验。</p><p>脚本在训练集上挑选均方误差最小的“最拟合模拟路径”，并检验其延续段能否预测样本外涨跌方向。结果一针见血：无论增加多少模拟次数，方向准确率始终徘徊在<strong>抛硬币（约 50%）</strong>水平！原因在于布朗运动具有<strong>独立增量（马尔可夫性）</strong>：拟合历史随机噪声对未来的 <code>dW_t</code> 毫无预测力！</p>",
              de: "<p>Viele Blogs behaupten: <em>„Aktien folgen einem Wiener-Prozess — also prognostizieren wir Kurse mit 1.000 Monte-Carlo-Pfaden!“</em> <code>Monte Carlo backtest.py</code> testet dies empirisch an GE und NVDA: Der Pfad mit dem kleinsten historischen Trainingsfehler erreicht out-of-sample nur <strong>~50 % Trefferquote</strong> (Münzwurf) — egal wie groß <code>N</code> ist, weil Brownsche Zuwächse <code>dW_t</code> stochastisch unabhängig sind!</p>"
            }
          },
          {
            type: "formula",
            formula: "dS_t = μ S_t dt + σ S_t dW_t   ⇒   S_{t+Δt} = S_t · exp( (μ − ½σ²)Δt + σ√Δt · Z_t ),   Z_t ~ N(0, 1)",
            caption: {
              hu: "Geometriai Brown-mozgás pontos diszkrét megoldása (Itô-korrekció: −½σ²). A valódi alkalmazási terület: egzotikus opciók árazása, VaR/CVaR stresszteszt és portfólió-szcenárió eloszlások — NEM irány-előrejelzés!",
              en: "Exact discrete solution of Geometric Brownian Motion (with Itô convexity drift −½σ²). True quant uses: pricing path-dependent options, VaR/CVaR risk distributions — NEVER directional price forecasting!",
              zh: "几何布朗运动的精确离散解（含伊藤修正项 −½σ²）。蒙特卡洛的真正舞台是路径依赖衍生品定价与 VaR/CVaR 风险分布估计，而非预测涨跌方向！",
              de: "Exakte diskrete Lösung der GBM (inkl. Itô-Driftkorrektur −½σ²). Echter Einsatz: Bewertung pfadabhängiger Optionen und VaR/CVaR-Risikomodelle — NICHT Richtungsprognose!"
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 235" width="100%" style="max-width:760px;" xmlns="http://www.w3.org/2000/svg">
              <rect x="14" y="14" width="732" height="207" rx="12" fill="rgba(251,113,133,0.06)" stroke="#fb7185" stroke-width="1.5"/>
              <text x="380" y="37" text-anchor="middle" fill="#fb7185" font-size="13" font-weight="700">Monte Carlo Overfitting Trap vs. True Uncertainty Cone</text>
              <line x1="392" y1="50" x2="392" y2="196" stroke="#fbbf24" stroke-dasharray="5,3" stroke-width="1.8"/>
              <text x="210" y="57" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">In-Sample Training Window</text>
              <text x="565" y="57" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Out-of-Sample Test Horizon</text>
              <!-- Cone of uncertainty -->
              <polygon points="392,118 712,60 712,186" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.45)" stroke-dasharray="3,2"/>
              <!-- Faint MC paths -->
              <path d="M56,154 L140,136 L220,148 L310,122 L392,118 L480,104 L590,82 L712,72" fill="none" stroke="rgba(148,163,184,0.35)" stroke-width="1.2"/>
              <path d="M56,154 L140,164 L220,140 L310,132 L392,118 L480,134 L590,158 L712,174" fill="none" stroke="rgba(148,163,184,0.35)" stroke-width="1.2"/>
              <!-- Actual Price -->
              <path d="M56,154 L140,142 L220,134 L310,128 L392,118 L478,136 L584,154 L712,166" fill="none" stroke="#e2e8f0" stroke-width="2.6"/>
              <!-- Overfitted Best-Fit MC Path -->
              <path d="M56,154 L140,144 L220,132 L310,126 L392,118 L482,94 L592,76 L712,68" fill="none" stroke="#fb7185" stroke-width="2.2" stroke-dasharray="6,3"/>
              <text x="698" y="64" text-anchor="end" fill="#fb7185" font-size="10.5" font-weight="700">Best-Fit MC Path (Overfit!)</text>
              <text x="698" y="180" text-anchor="end" fill="#e2e8f0" font-size="10.5" font-weight="700">Actual Realized Price</text>
              <text x="380" y="210" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10.5">Matching historical random noise does NOT predict independent future dWₜ increments (≈ 50% accuracy)</text>
            </svg>`,
            caption: {
              hu: "A tanuló ablakban tökéletesen illeszkedő Monte Carlo pálya (piros szaggatott) a teszt időszakban teljesen elválhat a valódi árfolyamtól, mert a Wiener-növekmények függetlenek.",
              en: "The best-fit Monte Carlo path (dashed red) hugs training prices tightly yet diverges randomly out-of-sample; only the full probability cone is statistically valid.",
              zh: "在训练集上高度吻合的蒙特卡洛路径（红虚线）进入样本外后会随机发散；真正有统计意义的是右侧整个概率分布锥，而非单条路径。",
              de: "Der im Training bestpassende Monte-Carlo-Pfad (rot gestrichelt) divergiert out-of-sample zufällig; statistisch sinnvoll ist nur der gesamte Wahrscheinlichkeitskegel."
            }
          },
          { type: "simulator", simId: "monteCarloLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 10: Volatility Event Trading — Options Straddle
  // =========================================================================
  {
    id: "ch10", num: "10", part: "p4", tagColor: "sky",
    sourceBadge: { hu: "IV. Rész • #12 Options Straddle", en: "Part IV • #12 Options Straddle", zh: "第四部分 • #12 期权跨式组合", de: "Teil IV • #12 Options-Straddle" },
    shortTitle: { hu: "Options Straddle & Görögök", en: "Options Straddle & Greeks", zh: "跨式期权策略与希腊字母", de: "Options-Straddle & Griechen" },
    title: {
      hu: "10. Eseményvezérelt volatilitás-kereskedés: Options Straddle és a Görögök",
      en: "10. Event-Driven Volatility Trading: Options Straddle & The Greeks",
      zh: "10. 事件驱动波动率交易：跨式期权组合（Straddle）与希腊字母",
      de: "10. Event-getriebenes Volatilitäts-Trading: Options-Straddle & Griechen"
    },
    lead: {
      hu: "Hogyan profitáljunk a nagy kilengésből iránytipp nélkül? Long vs. Short Straddle V-alakú kifizetési görbe, fedezeti pontok, Delta/Gamma/Vega/Theta dinamika és quantamental kötési ár választás.",
      en: "Profiting from explosive volatility without guessing direction: Long vs. Short Straddle V-shaped payoffs, breakeven bandwidth, Delta/Gamma/Vega/Theta dynamics, and quantamental strike selection.",
      zh: "不赌涨跌方向也能从剧烈波动中获利？系统讲解买入/卖出跨式期权的 V 形损益、盈亏平衡点、Delta/Gamma/Vega/Theta 动态以及结合宏观情景的执行价优选。",
      de: "Von starken Kurssprüngen profitieren ohne Richtungswette: Long- vs. Short-Straddle-Auszahlung, Break-even-Punkte, Delta/Gamma/Vega/Theta und quantamentale Strike-Wahl."
    },
    sections: [
      {
        id: "ch10-s1", num: "10.1",
        title: {
          hu: "Long & Short Straddle kifizetés, Görögök és kötési ár választás",
          en: "Long & Short Straddle Payoff, Option Greeks & Optimal Strike Selection",
          zh: "跨式组合损益结构、希腊字母剖析与最优执行价选择",
          de: "Long- & Short-Straddle-Payoff, Griechen & optimale Strike-Wahl"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A <strong>Long Straddle</strong> egy azonos kötési árú (<code>K</code>) és azonos lejáratú (<code>T</code>) vételi (Call) és eladási (Put) opció egyidejű megvásárlása — ideális esetben közel azonos opciós áron (<code>C₀ ≈ P₀</code>, azaz ATM közelében). Eseményvezérelt helyzetekben (gyorsjelentések, népszavazások, jegybanki döntések) alkalmazzák, amikor nagy árfolyam-robbanás várható, de az irány bizonytalan.</p><p>A legnagyobb tévhit, hogy a Long Straddle kockázata az árfolyam esése: valójában a veszteség forrása az <strong>elmaradó volatilitás (stagnáló árfolyam)</strong> és az időérték kopása (<strong>negatív Theta</strong>, <code>Θ &lt; 0</code>) vagy az esemény utáni <em>IV crush</em> (<code>ν &gt; 0</code>). Oldalazó piacokon a tükörkép, a <strong>Short Straddle</strong> aratja le a prémiumot — viszont korlátlan farokkockázat mellett! Az <code>Options Straddle backtest.py</code> a Call–Put árkonvergencia és makro-szcenáriók kombinációjával minimalizálja a veszteségsáv szélességét.</p>",
              en: "<p>A <strong>Long Straddle</strong> buys both a Call and a Put at the same strike price (<code>K</code>) and expiration (<code>T</code>), ideally where Call and Put premiums converge (near ATM, <code>C₀ ≈ P₀</code>). It is the quintessential event-driven trade (earnings, referendums, central bank decisions) when huge dispersion is expected without directional certainty.</p><p>Crucially, downside price crashes do <em>not</em> hurt a Long Straddle — its true enemies are <strong>price stagnation</strong>, relentless time decay (<strong>negative Theta</strong> <code>Θ &lt; 0</code>), and post-event <strong>implied volatility crush</strong> (positive Vega <code>ν &gt; 0</code>). Conversely, a <strong>Short Straddle</strong> harvests time decay in range-bound regimes at the cost of unbounded tail risk. <code>Options Straddle backtest.py</code> selects strikes where Call–Put disparity converges, illustrating why Greeks plus fundamental macro scenarios outperform Greeks alone.</p>",
              zh: "<p><strong>买入跨式组合（Long Straddle）</strong>是在同一执行价 <code>K</code>、同一到期日 <code>T</code> 同时买入看涨期权（Call）与看跌期权（Put），理想状态下二者权利金接近（平值 ATM 附近）。它常用于财报发布、公投或央行决议等重大事件窗口，赌波动率爆发而不赌涨跌方向。</p><p>买入跨式的最大风险并非暴跌，而是<strong>价格停滞不动</strong>叠加时间价值损耗（<strong>负 Theta</strong> <code>Θ &lt; 0</code>）以及事件落地后的<strong>隐含波动率骤降（IV Crush）</strong>。震荡市中对应的 <strong>Short Straddle</strong> 赚取时间流逝，却承担极端尾部风险。<code>Options Straddle backtest.py</code> 通过寻找看涨/看跌价差收敛执行价，强调“量化希腊字母 + 宏观基本面情景”才是完备方案。</p>",
              de: "<p>Ein <strong>Long Straddle</strong> kauft Call und Put mit identischem Strike (<code>K</code>) und Verfall (<code>T</code>), idealerweise nahe ATM (<code>C₀ ≈ P₀</code>). Er profitiert bei Events (Quartalszahlen, Notenbanken) von großen Sprüngen in <em>beide</em> Richtungen.</p><p>Der wahre Feind des Long Straddle ist nicht ein Crash, sondern <strong>Stagnation</strong>, Zeitwertverlust (<strong>negatives Theta</strong> <code>Θ &lt; 0</code>) und <strong>IV-Crush</strong> (positives Vega). Der <strong>Short Straddle</strong> verdient in Seitwärtsphasen, trägt aber unbegrenztes Tail-Risiko.</p>"
            }
          },
          {
            type: "formula",
            formula: "Payoff_Long(S_T) = |S_T − K| − (C₀ + P₀)     |     Breakevens:  K − (C₀ + P₀)  and  K + (C₀ + P₀)\nMax Loss (Long)  = −(C₀ + P₀)  at S_T = K     |     ATM Greeks: Δ ≈ 0,  Γ > 0,  ν > 0,  Θ < 0",
            caption: {
              hu: "Long Straddle kifizetés lejáratkor: a profit akkor pozitív, ha az alaptermék elmozdulása meghaladja a kifizetett összprémiumot (C₀ + P₀).",
              en: "Long Straddle expiration payoff: profitable whenever realized move |S_T − K| exceeds total premium paid (C₀ + P₀).",
              zh: "买入跨式到期损益公式：只要到期价格偏离执行价的幅度 |S_T − K| 超过总权利金 (C₀ + P₀) 即实现盈利。",
              de: "Long-Straddle-Auszahlung bei Verfall: Gewinn entsteht, sobald |S_T − K| die gezahlte Gesamtprämie (C₀ + P₀) übersteigt."
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 235" width="100%" style="max-width:760px;" xmlns="http://www.w3.org/2000/svg">
              <rect x="14" y="14" width="356" height="207" rx="12" fill="rgba(52,211,153,0.07)" stroke="#34d399" stroke-width="1.5"/>
              <text x="192" y="37" text-anchor="middle" fill="#34d399" font-size="12.6" font-weight="700">Long Straddle (Long Vol • +Γ, +ν, −Θ)</text>
              <line x1="36" y1="126" x2="348" y2="126" stroke="currentColor" opacity="0.35"/>
              <line x1="192" y1="54" x2="192" y2="196" stroke="#fbbf24" stroke-dasharray="4,3"/>
              <polyline points="48,54 134,126 192,174 250,126 336,54" fill="none" stroke="#34d399" stroke-width="2.8"/>
              <path d="M56,64 Q192,162 328,64" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="5,3"/>
              <circle cx="134" cy="126" r="4.5" fill="#fbbf24"/><circle cx="250" cy="126" r="4.5" fill="#fbbf24"/>
              <text x="192" y="191" text-anchor="middle" fill="#fb7185" font-size="10.2" font-weight="700">Max Loss = −(C₀+P₀) at K</text>
              <text x="116" y="142" text-anchor="middle" fill="#fbbf24" font-size="9.5">BE₁</text>
              <text x="268" y="142" text-anchor="middle" fill="#fbbf24" font-size="9.5">BE₂</text>
              <text x="192" y="210" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">Dashed blue: T &gt; 0 mark-to-market curve</text>

              <rect x="390" y="14" width="356" height="207" rx="12" fill="rgba(251,113,133,0.07)" stroke="#fb7185" stroke-width="1.5"/>
              <text x="568" y="37" text-anchor="middle" fill="#fb7185" font-size="12.6" font-weight="700">Short Straddle (Short Vol • −Γ, −ν, +Θ)</text>
              <line x1="414" y1="126" x2="726" y2="126" stroke="currentColor" opacity="0.35"/>
              <line x1="568" y1="54" x2="568" y2="196" stroke="#fbbf24" stroke-dasharray="4,3"/>
              <polyline points="424,196 510,126 568,78 626,126 712,196" fill="none" stroke="#fb7185" stroke-width="2.8"/>
              <text x="568" y="68" text-anchor="middle" fill="#34d399" font-size="10.2" font-weight="700">Max Profit = +(C₀+P₀)</text>
              <text x="678" y="182" text-anchor="middle" fill="#fb7185" font-size="10" font-weight="700">Unlimited Risk!</text>
              <text x="568" y="210" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">Profits in choppy sideways markets • Tail risk</text>
            </svg>`,
            caption: {
              hu: "Balra: Long Straddle (korlátos max. veszteség, korlátlan felfelé és nagy lefelé nyereség, pozitív Gamma/Vega). Jobbra: Short Straddle (korlátos nyereség, korlátlan kockázat).",
              en: "Left: Long Straddle (bounded loss at strike K, convex upside/downside payoff). Right: Short Straddle (capped premium income with unbounded upside tail risk).",
              zh: "左图：买入跨式（最大亏损有限、双向凸性收益）；右图：卖出跨式（最大收益为所收权利金，上行风险理论无限）。",
              de: "Links: Long Straddle (begrenzter Verlust bei K, konvexer Gewinn bei Sprüngen). Rechts: Short Straddle (begrenzter Gewinn, unbegrenztes Risiko)."
            }
          },
          { type: "simulator", simId: "optionsStraddleLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 11: Model-Free Implied Volatility — CBOE VIX Calculator
  // =========================================================================
  {
    id: "ch11", num: "11", part: "p4", tagColor: "gold",
    sourceBadge: { hu: "IV. Rész • #15 VIX Calculator", en: "Part IV • #15 VIX Calculator", zh: "第四部分 • #15 无模型 VIX 计算器", de: "Teil IV • #15 VIX-Rechner" },
    shortTitle: { hu: "VIX Kalkulátor & Variancia-Swap", en: "VIX Calculator & Variance Swap", zh: "VIX 指数与方差互换复制", de: "VIX-Rechner & Varianz-Swap" },
    title: {
      hu: "11. Modellmentes implikált volatilitás: a CBOE VIX kalkulátor matematikája",
      en: "11. Model-Free Implied Volatility: The CBOE VIX Calculator",
      zh: "11. 无模型隐含波动率：CBOE VIX 恐慌指数的数学推导与跨资产扩展",
      de: "11. Modellfreie implizite Volatilität: Der CBOE-VIX-Rechner"
    },
    lead: {
      hu: "Hogyan alakítunk folytonos log-kontraktus variancia-swapot diszkrét opciós sorozattá Taylor-sorral és Riemann-összeggel? Put–Call paritásos forward ár, 1/K² súlyozás, kétszeres zéró-kizárás és nyersanyag-VIX (Henry Hub földgáz).",
      en: "Converting a continuous variance-swap log contract into a discrete OTM option strip via Taylor expansion and Riemann sums: Put–Call parity forward F, 1/K² weighting, two-consecutive-zero cutoff, and generalizing VIX to commodity options (Henry Hub).",
      zh: "如何通过泰勒展开与黎曼和将连续方差互换转化为离散虚值期权组合？详解看涨看跌平价远期价 F、1/K² 权重、连续双零报价截断，以及将 VIX 推广至亨利港天然气等大宗商品期权。",
      de: "Vom stetigen Varianz-Swap per Taylor-Entwicklung und Riemann-Summe zur diskreten OTM-Optionsreihe: Put-Call-Paritäts-Forward F, 1/K²-Gewichtung, Doppel-Null-Abbruch und Rohstoff-VIX (Henry Hub)."
    },
    sections: [
      {
        id: "ch11-s1", num: "11.1",
        title: {
          hu: "A variancia-swap replikációtól a CBOE VIX diszkrét képletéig",
          en: "From Variance-Swap Replication to the Discrete CBOE VIX Formula",
          zh: "从方差互换静态复制到 CBOE VIX 离散公式",
          de: "Von der Varianz-Swap-Replikation zur diskreten CBOE-VIX-Formel"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A <strong>VIX</strong> (a „félelem indexe”) nem Black–Scholes implikált volatilitás, hanem <strong>modellmentes</strong> várható 30 napos volatilitás: közvetlenül az S&amp;P 500 (vagy a <code>VIX Calculator.py</code> általánosításában bármely nyersanyag, pl. Henry Hub földgáz) pénzen kívüli (OTM) Call és Put opciós láncából számolja ki a várható integrált varianciát!</p><p>A <code>VIX Calculator.py</code> pontosan a hivatalos CBOE fehér könyv 5 lépését hajtja végre: (1) <strong>Lejáratidő</strong> percpontos kiszámítása a közeli (<code>T₁</code>) és következő (<code>T₂</code>) lejáratra; (2) <strong>Forward ár</strong> <code>F = K* + e^{rT}(C − P)</code> a legkisebb <code>|C − P|</code> eltérésű kötési árnál; (3) <strong>OTM szűrés</strong> <code>K₀</code> alatt csak Put, felette csak Call, és megállás két egymást követő nulla árjegyzésnél; (4) <strong>Riemann-összeg</strong> <code>ΔK_i / K_i²</code> súlyozással mindkét lejáratra; (5) <strong>Idő-interpoláció</strong> konstans 30 napos (vagy tetszőleges <code>N</code> napos) horizontra.</p>",
              en: "<p>The <strong>VIX</strong> ('fear gauge') does <em>not</em> rely on Black–Scholes. It is a <strong>model-free</strong> measure of expected 30-day volatility derived directly from replicating a continuous log-contract variance swap across a discrete strip of out-of-the-money (OTM) Put and Call options — generalized in <code>VIX Calculator.py</code> to any optionable commodity such as Henry Hub natural gas!</p><p><code>VIX Calculator.py</code> executes all 5 official CBOE White Paper steps: (1) exact minute-resolution time to expiration <code>T₁, T₂</code>; (2) Put–Call parity forward price <code>F = K* + e^{rT}(C − P)</code> at the strike minimizing <code>|C − P|</code>; (3) OTM strip selection below/above <code>K₀</code> terminating upon two consecutive zero-settle/bid quotes; (4) discrete Riemann sum weighted by <code>ΔK_i / K_i²</code>; and (5) linear variance interpolation to a constant 30-day (or custom horizon) window.</p>",
              zh: "<p><strong>VIX 恐慌指数</strong>并不依赖布莱克-舒尔斯（Black–Scholes）模型，而是<strong>无模型隐含波动率</strong>：利用泰勒展开与黎曼和，通过一篮子不同执行价的虚值（OTM）看跌与看涨期权静态复制连续方差互换！<code>VIX Calculator.py</code> 将这一官方算法推广到了亨利港天然气等任意商品期权与任意预测期限。</p><p>完整计算包含 5 个严格步骤：(1) 分钟级精度计算近月（<code>T₁</code>）与次月（<code>T₂</code>）剩余期限；(2) 利用最小 <code>|C − P|</code> 处的看涨看跌平价反推远期价 <code>F</code>；(3) 以 <code>K₀</code> 为界选取虚值期权，遇到连续两个零报价即截断；(4) 按 <code>ΔK_i / K_i²</code> 权重做黎曼求和计算各期方差 <code>σ₁², σ₂²</code>；(5) 线性插值至固定 30 天期限并开方乘以 100。</p>",
              de: "<p>Der <strong>VIX</strong> („Angstbarometer“) benötigt kein Black-Scholes-Modell: Er misst <strong>modellfreie</strong> erwartete 30-Tage-Volatilität durch diskrete Replikation eines Varianz-Swaps über OTM-Puts und -Calls — in <code>VIX Calculator.py</code> verallgemeinert auf beliebige Rohstoffoptionen (z. B. Henry Hub Erdgas).</p><p>Die 5 offiziellen CBOE-Schritte: (1) Minutengenaue Laufzeiten <code>T₁, T₂</code>; (2) Forward-Preis <code>F</code> per Put-Call-Parität bei minimalem <code>|C − P|</code>; (3) OTM-Auswahl ab <code>K₀</code> mit Abbruch nach zwei aufeinanderfolgenden Null-Quotes; (4) Riemann-Summe mit <code>ΔK_i / K_i²</code>-Gewicht; (5) Zeitinterpolation auf 30 Tage.</p>"
            }
          },
          {
            type: "formula",
            formula: "F = K* + e^{rT}(C(K*) − P(K*)),    K₀ = max{K_i : K_i ≤ F}\nσ² = (2 / T) ∑_i (ΔK_i / K_i²) · e^{rT} · Q(K_i)  −  (1 / T) · (F / K₀ − 1)²\nVIX = 100 · √( [ T₁ σ₁² · (N_{T₂} − N₃₀)/(N_{T₂} − N_{T₁}) + T₂ σ₂² · (N₃₀ − N_{T₁})/(N_{T₂} − N_{T₁}) ] · (N₃₆₅ / N₃₀) )",
            caption: {
              hu: "A hivatalos CBOE VIX képlet: a 1/K² súlyozás miatt az alacsony kötési árú OTM Put opciók (bal oldali összeomlás-biztosítás) sokkal nagyobb súllyal esnek latba — ezért ugrik meg a VIX piaci pánikban!",
              en: "Official CBOE VIX formula: because of 1/K² weighting, low-strike OTM Puts (crash insurance) dominate the sum — explaining why VIX spikes asymmetrically during market panics.",
              zh: "CBOE VIX 官方离散公式：由于 1/K² 权重，低执行价深度虚值看跌期权（崩盘保险）权重显著更高，这正是市场恐慌时 VIX 飙升的数学根源。",
              de: "Offizielle CBOE-VIX-Formel: Durch die 1/K²-Gewichtung dominieren tiefe OTM-Puts (Crash-Versicherung) die Summe — daher schießt der VIX bei Panik nach oben."
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 235" width="100%" style="max-width:760px;" xmlns="http://www.w3.org/2000/svg">
              <rect x="14" y="14" width="444" height="207" rx="12" fill="rgba(251,191,36,0.07)" stroke="#fbbf24" stroke-width="1.5"/>
              <text x="236" y="37" text-anchor="middle" fill="#fbbf24" font-size="12.6" font-weight="700">1/K²-Weighted OTM Option Strip (Variance Swap)</text>
              <line x1="40" y1="176" x2="432" y2="176" stroke="currentColor" opacity="0.38"/>
              <line x1="242" y1="54" x2="242" y2="188" stroke="#fbbf24" stroke-dasharray="4,3" stroke-width="1.8"/>
              <text x="242" y="199" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">K₀ ≤ F (ATM Midpoint)</text>
              <!-- OTM Puts (left, heavier 1/K^2 weight) -->
              <rect x="56" y="138" width="24" height="38" rx="3" fill="rgba(251,113,133,0.45)" stroke="#fb7185"/>
              <rect x="92" y="114" width="24" height="62" rx="3" fill="rgba(251,113,133,0.60)" stroke="#fb7185"/>
              <rect x="128" y="92" width="24" height="84" rx="3" fill="rgba(251,113,133,0.75)" stroke="#fb7185"/>
              <rect x="164" y="76" width="24" height="100" rx="3" fill="rgba(251,113,133,0.88)" stroke="#fb7185"/>
              <rect x="200" y="64" width="24" height="112" rx="3" fill="rgba(251,113,133,0.95)" stroke="#fb7185"/>
              <!-- ATM K0 -->
              <rect x="230" y="60" width="24" height="116" rx="3" fill="rgba(251,191,36,0.85)" stroke="#fbbf24"/>
              <!-- OTM Calls (right) -->
              <rect x="260" y="74" width="24" height="102" rx="3" fill="rgba(52,211,153,0.85)" stroke="#34d399"/>
              <rect x="296" y="98" width="24" height="78" rx="3" fill="rgba(52,211,153,0.72)" stroke="#34d399"/>
              <rect x="332" y="122" width="24" height="54" rx="3" fill="rgba(52,211,153,0.58)" stroke="#34d399"/>
              <rect x="368" y="144" width="24" height="32" rx="3" fill="rgba(52,211,153,0.42)" stroke="#34d399"/>
              <text x="132" y="57" text-anchor="middle" fill="#fb7185" font-size="10.5" font-weight="700">OTM Puts (K &lt; K₀)</text>
              <text x="336" y="57" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">OTM Calls (K &gt; K₀)</text>

              <rect x="474" y="14" width="272" height="207" rx="12" fill="rgba(45,212,191,0.07)" stroke="#2dd4bf" stroke-width="1.5"/>
              <text x="610" y="37" text-anchor="middle" fill="#2dd4bf" font-size="12.6" font-weight="700">30-Day Variance Interpolation</text>
              <line x1="498" y1="126" x2="722" y2="126" stroke="#94a3b8" stroke-width="2"/>
              <circle cx="524" cy="126" r="7" fill="#38bdf8"/><text x="524" y="108" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">T₁ (Near)</text>
              <circle cx="604" cy="126" r="8" fill="#fbbf24"/><text x="604" y="102" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">30 Days</text>
              <circle cx="696" cy="126" r="7" fill="#a78bfa"/><text x="696" y="108" text-anchor="middle" fill="#a78bfa" font-size="10.5" font-weight="700">T₂ (Next)</text>
              <text x="610" y="160" text-anchor="middle" fill="currentColor" opacity="0.82" font-size="11">w₁ = (N₂ − N₃₀)/(N₂ − N₁)</text>
              <text x="610" y="180" text-anchor="middle" fill="currentColor" opacity="0.82" font-size="11">w₂ = (N₃₀ − N₁)/(N₂ − N₁)</text>
              <text x="610" y="204" text-anchor="middle" fill="#2dd4bf" font-size="11.5" font-weight="700">VIX = 100 · √(Var₃₀ · 365/30)</text>
            </svg>`,
            caption: {
              hu: "Balra: a 1/K²-tel súlyozott OTM Put és Call opciós sáv (a zéró-szűrés után). Jobbra: a közeli (T₁) és következő (T₂) lejáratok varianciájának lineáris interpolációja pontosan 30 napra.",
              en: "Left: 1/K²-weighted OTM Put and Call strip centered at K₀ ≤ F. Right: linear interpolation of near-term (T₁) and next-term (T₂) total variances to a constant 30-day VIX.",
              zh: "左图：以 K₀ ≤ F 为中心、按 1/K² 加权的虚值看跌与看涨期权贡献柱；右图：近月 T₁ 与次月 T₂ 总方差线性插值得到恒定 30 天 VIX。",
              de: "Links: 1/K²-gewichtete OTM-Put- und Call-Beiträge um K₀ ≤ F. Rechts: Lineare Interpolation der Gesamtvarianz zwischen T₁ und T₂ auf exakt 30 Tage."
            }
          },
          {
            type: "code",
            title: { hu: "VIX Calculator.py — Modellmentes variancia-integrál", en: "VIX Calculator.py — Model-Free Variance Integral", zh: "VIX Calculator.py — 无模型方差离散积分", de: "VIX Calculator.py — Modellfreies Varianzintegral" },
            lang: "python",
            code: `def cboe_variance(strikes, q_mid, F, K0, T, r):
    dk = np.zeros_like(strikes, dtype=float)
    dk[0] = strikes[1] - strikes[0]
    dk[-1] = strikes[-1] - strikes[-2]
    dk[1:-1] = 0.5 * (strikes[2:] - strikes[:-2])
    contrib = (dk / (strikes ** 2)) * np.exp(r * T) * q_mid
    return (2.0 / T) * np.sum(contrib) - (1.0 / T) * ((F / K0 - 1.0) ** 2)`
          },
          { type: "simulator", simId: "vixCalculatorLab" }
        ]
      }
    ]
  }
);
