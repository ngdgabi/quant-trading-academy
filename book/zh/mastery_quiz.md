# 精通测验 — 24 道量化诊断题

[HU](../hu/mastery_quiz.md) | [EN](../en/mastery_quiz.md) | **中文** | [DE](../de/mastery_quiz.md) | [TOC](README.md)

> 每章配套 2 道概念与计算题，提供即时判分与详尽解析。

### Q1 (CH0) — 从 −50% 的最大回撤完全恢复至前高，需要多少百分比的涨幅？

- A. +50%
- B. +75%
- C. +100%
- D. +150%

<details><summary>Solution</summary>

**C. +100%** — 资金从 100 跌至 50 后必须翻倍才能回到 100：0.5 / (1 − 0.5) = +100%。

</details>

### Q2 (CH0) — 索提诺比率（Sortino）与夏普比率（Sharpe）的核心区别是什么？

- A. 只衡量上行波动率
- B. 分母仅惩罚低于目标阈值的下行标准差
- C. 忽略无风险利率
- D. 仅适用于期权策略

<details><summary>Solution</summary>

**B. 分母仅惩罚低于目标阈值的下行标准差** — 索提诺比率只惩罚下行波动，避免把大幅盈利误判为风险。

</details>

### Q3 (CH1) — 比尔·威廉姆斯 AO 指标的 5 周期与 34 周期均线是基于哪个价格计算的？

- A. 收盘价 (Close)
- B. 开盘价 (Open)
- C. K 线中位价：(High + Low) / 2
- D. 成交量加权均价 (VWAP)

<details><summary>Solution</summary>

**C. K 线中位价：(High + Low) / 2** — AO 使用 (High + Low)/2 中位价，而 MACD 使用收盘价。

</details>

### Q4 (CH1) — AO 指标上“多头茶托（Bullish Saucer）”信号的定义是什么？

- A. AO < 0 且继续下行
- B. 零轴上方经历回落（AO[t-2] > AO[t-1] > 0）后出现反弹绿柱（AO[t] > AO[t-1]）
- C. AO 突破 70
- D. 短期均线下穿收盘价

<details><summary>Solution</summary>

**B. 零轴上方经历回落（AO[t-2] > AO[t-1] > 0）后出现反弹绿柱（AO[t] > AO[t-1]）** — 多头茶托在零轴上方捕捉短暂停顿后的动能再加速。

</details>

### Q5 (CH2) — 回测 Heikin-Ashi 策略时最危险的错误是什么？

- A. 历史数据过长
- B. 按合成的 HA_Close 价格撮合并计算盈亏，而非真实市场成交价
- C. 未包含成交量
- D. 使用对数坐标

<details><summary>Solution</summary>

**B. 按合成的 HA_Close 价格撮合并计算盈亏，而非真实市场成交价** — HA_Close 只是平滑均值，交易所并无此报价；必须用真实市场价计算成交与盈亏。

</details>

### Q6 (CH2) — 哪种 K 线在下跌趋势底部出现长上影线和小实体（看涨反转）？

- A. 流星线 (Shooting Star)
- B. 上吊线 (Hanging Man)
- C. 倒锤子线 (Inverted Hammer)
- D. 十字星 (Doji)

<details><summary>Solution</summary>

**C. 倒锤子线 (Inverted Hammer)** — 倒锤子线与流星线外形相似，但出现在下跌末端且常为阳线，预示看涨反转。

</details>

### Q7 (CH3) — 伦敦突破策略（标准格林威治时间）采用哪一个关键小时的高低点设定上下轨？

- A. GMT 00:00–00:59
- B. GMT 07:00–07:59
- C. GMT 12:00–12:59
- D. GMT 21:00–21:59

<details><summary>Solution</summary>

**B. GMT 07:00–07:59** — GMT 07:00–07:59 紧接伦敦 GMT 08:00 开盘，浓缩了整个亚太隔夜时段信息。

</details>

### Q8 (CH3) — 在 Dual Thrust 策略中，设置 k₁ < k₂（如 k₁ = 0.3, k₂ = 0.7）会产生什么偏向？

- A. 偏空设置
- B. 偏多设置 —— 上轨买入触发价更接近开盘价，更容易做多
- C. 全天禁止交易
- D. 更紧的固定止损

<details><summary>Solution</summary>

**B. 偏多设置 —— 上轨买入触发价更接近开盘价，更容易做多** — k₁ 越小，Open + k₁·Range 越靠近开盘价，多头触发门槛越低。

</details>

### Q9 (CH4) — 上涨趋势中价格跌破当前 Parabolic SAR 的瞬间会发生什么？

- A. AF 翻倍
- B. 趋势翻转为下跌，新 SAR 跳至前高极值点 (EP)，同时 AF 重置为 0.02
- C. SAR 归零
- D. SAR 保持冻结不变

<details><summary>Solution</summary>

**B. 趋势翻转为下跌，新 SAR 跳至前高极值点 (EP)，同时 AF 重置为 0.02** — 趋势翻转瞬间，新 SAR 重置为旧趋势的最高极值点 EP，同时 AF 重置为初始值 0.02。

</details>

### Q10 (CH4) — 上涨趋势中 Parabolic SAR 前两柱钳位规则的目的是什么？

- A. 确保次日 SAR 不高于前两日最低价，避免正常回撤时误触发翻转
- B. 让 SAR 始终高于收盘价
- C. 免去记录极值点 EP
- D. 将 AF 推升至 1.0

<details><summary>Solution</summary>

**A. 确保次日 SAR 不高于前两日最低价，避免正常回撤时误触发翻转** — 钳位约束保证加速上移的止损点不会穿透最近两根 K 线底部。

</details>

### Q11 (CH5) — 在布林带 W 底形态中，第二次探底的什么特征确认了抛压衰竭？

- A. 次低点大幅跌穿下轨
- B. 次低点稳守布林下轨上方（即便绝对价格接近甚至略低于第一低点）
- C. 上轨消失
- D. 标准差变为负数

<details><summary>Solution</summary>

**B. 次低点稳守布林下轨上方（即便绝对价格接近甚至略低于第一低点）** — 第一低点在下轨之外、第二低点回到下轨之内，说明相对下行动能明显衰减。

</details>

### Q12 (CH5) — 仓库第 10 个策略（RSI 形态识别）与第 9 个（布林带形态识别）的核心区别是什么？

- A. RSI 策略直接在 RSI 振荡器曲线上识别头肩形态，而非在原始价格曲线上识别
- B. RSI 不使用历史数据
- C. 布林带不使用标准差
- D. 两者完全相同

<details><summary>Solution</summary>

**A. RSI 策略直接在 RSI 振荡器曲线上识别头肩形态，而非在原始价格曲线上识别** — 在 [0, 100] 有界 RSI 空间中做形态识别，能直接捕捉动量结构的衰竭。

</details>

### Q13 (CH6) — Engle–Granger 两步协整检验的第二步是什么？

- A. K-Means 聚类
- B. 对第一步 OLS 回归得到的残差序列 ε_t 执行 ADF 单位根平稳性检验
- C. Black–Scholes 期权定价
- D. Heikin-Ashi 平滑

<details><summary>Solution</summary>

**B. 对第一步 OLS 回归得到的残差序列 ε_t 执行 ADF 单位根平稳性检验** — 只有当 OLS 残差价差通过 ADF 检验拒绝单位根原假设时，协整关系才成立。

</details>

### Q14 (CH6) — 在配对交易中，当标准化价差 z_t 突破 +2σ 上轨时，应如何建仓？

- A. 同时做多 Y 与 X
- B. 做空高估的 Y，同时按 β 比例做多低估的 X
- C. 做多 Y 并做空 X
- D. 等待 +10σ

<details><summary>Solution</summary>

**B. 做空高估的 Y，同时按 β 比例做多低估的 X** — z_t > +2σ 说明 Y 相对 X 被高估，应做空 Y、做多 β·X 等待价差回归均值。

</details>

### Q15 (CH7) — Oil Money 回测脚本使用哪项统计门控指标来防止在油价与汇率脱钩时交易？

- A. 滚动 OLS 回归拟合优度门控：R² > 0.70
- B. RSI > 80
- C. VIX < 10
- D. 仅在周五交易

<details><summary>Solution</summary>

**A. 滚动 OLS 回归拟合优度门控：R² > 0.70** — 仅当滚动 OLS 的 R² > 0.70 时才启用 ±2σ 信号，同时叠加 10 日持仓上限与止损。

</details>

### Q16 (CH7) — 为什么石油货币项目要在汇率与油价数据上使用 K-Means 聚类（配手肘法与轮廓系数）？

- A. 用于深度学习直接预测价格
- B. 识别并拆分不同的宏观结构性体制（如 2016 前后断点）
- C. 计算期权费
- D. 估计佣金

<details><summary>Solution</summary>

**B. 识别并拆分不同的宏观结构性体制（如 2016 前后断点）** — 全局单一回归会混淆不同宏观阶段，K-Means 清晰分开了制裁或政策转向前后的数据体制。

</details>

### Q17 (CH8) — 智慧农场项目通过哪类数学优化模型来刻画理性农民的作物种植面积分配？

- A. 耕地面积线性约束下的凸二次规划（QP）
- B. 旅行商问题
- C. 期权遗传算法
- D. 快速傅里叶变换

<details><summary>Solution</summary>

**A. 耕地面积线性约束下的凸二次规划（QP）** — 线性反需求函数使总收入呈凹二次型，在线性耕地约束下构成凸二次规划。

</details>

### Q18 (CH8) — 在图论组合优化项目中，如何将相关系数 ρ_{ij} 转换为满足三角不等式的图距离？

- A. d = 1 / ρ_{ij}
- B. d = √(2(1 − ρ_{ij}))
- C. d = ρ_{ij}²
- D. d = ln(ρ_{ij})

<details><summary>Solution</summary>

**B. d = √(2(1 − ρ_{ij}))** — Mantegna 距离 d = √(2(1 − ρ)) 满足非负性、对称性与三角不等式，可用于构建最小生成树。

</details>

### Q19 (CH9) — 几何布朗运动精确离散更新方程的漂移项中为什么必须包含 −½σ²？

- A. 源于伊藤引理中 (dW)² = dt 产生的二阶凸性修正
- B. 扣除券商手续费
- C. 闰年日历修正
- D. 公式印刷错误

<details><summary>Solution</summary>

**A. 源于伊藤引理中 (dW)² = dt 产生的二阶凸性修正** — 对 ln(S) 应用伊藤引理，二阶导数 −1/S² 必然导出 −½σ²dt 修正项。

</details>

### Q20 (CH9) — 蒙特卡洛研究项目关于预测股票未来涨跌方向的核心实证结论是什么？

- A. 超过 1000 条路径后胜率高于 90%
- B. 挑选历史最拟合路径在样本外仅约 50% 抛硬币胜率，纯属“纸牌屋”
- C. 仅对科技股有效
- D. 波动率越大预测越准

<details><summary>Solution</summary>

**B. 挑选历史最拟合路径在样本外仅约 50% 抛硬币胜率，纯属“纸牌屋”** — 独立增量决定了拟合历史噪声毫无未来预测力，蒙特卡洛应用于定价与风险分布。

</details>

### Q21 (CH10) — 买入执行价 K = 100 的跨式组合，Call = 6、Put = 5，到期价格落在哪一区间时盈利？

- A. 94 与 105 之间
- B. 低于 89 或高于 111
- C. 仅在 100 时
- D. 低于 95 或高于 106

<details><summary>Solution</summary>

**B. 低于 89 或高于 111** — 总权利金支出为 6 + 5 = 11，故盈亏平衡点为 89 与 111，超出该区间即盈利。

</details>

### Q22 (CH10) — 平值买入跨式组合（ATM Long Straddle）的 Gamma、Vega 与 Theta 符号分别是？

- A. Γ < 0, ν < 0, Θ > 0
- B. Γ > 0, ν > 0, Θ < 0
- C. Γ > 0, ν < 0, Θ > 0
- D. 全为零

<details><summary>Solution</summary>

**B. Γ > 0, ν > 0, Θ < 0** — 期权买方享有正 Gamma 与正 Vega，代价是每日承担负 Theta 时间衰减。

</details>

### Q23 (CH11) — 为什么 CBOE VIX 公式对各虚值期权赋予 ΔK_i / K_i² 权重？

- A. 因为复制方差互换的对数合约 (−ln K) 的二阶导数正好等于 1/K²
- B. 因为标普 500 包含 500 只股票
- C. 为了给高执行价看涨期权更高权重
- D. 纯属经验常数

<details><summary>Solution</summary>

**A. 因为复制方差互换的对数合约 (−ln K) 的二阶导数正好等于 1/K²** — 由静态复制定理，每档执行价权重为 f''(K)，对 −ln(K) 求二阶导即得 1/K²。

</details>

### Q24 (CH11) — VIX 计算器如何从期权链中反推出远期价格 F？

- A. 取成交量最大的看跌期权价格
- B. 在 |C(K*) − P(K*)| 最小的行权价 K* 处利用看涨看跌平价计算：F = K* + e^{rT}(C − P)
- C. 取 20 日均线
- D. 取上月收盘价

<details><summary>Solution</summary>

**B. 在 |C(K*) − P(K*)| 最小的行权价 K* 处利用看涨看跌平价计算：F = K* + e^{rT}(C − P)** — 在最接近平值的 K* 处，看涨看跌平价直接给出包含股息预期的隐含远期价 F。

</details>
