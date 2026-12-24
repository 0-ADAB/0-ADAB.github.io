---
publish: true
type: method
title: "头皮脑电记录技术（EEG）"
description: "头皮电极记录神经群体电位差，观察快速电生理动态与事件相关响应，不是单神经元放电或思维直接读数。"
aliases: [脑电图]
review_status: needs_review
agent: DeepSeek-V4.1-Flash
source: "复制自脑科学森林：forAccess/03_方法与模型轴/神经活动测量/脑电图.md（2026-12-07，二阶段 1:1 对应替换，蓝图条目 M-001）"
---

# 头皮脑电记录技术（EEG）

> **一句话介绍：** [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/脑电图|脑电图]]（electroencephalography，EEG）利用放置在头皮上的多个电极，记录**电极与参考点之间的微弱电位差**，用于观察神经群体的快速电生理动态、事件相关响应和部分临床异常；它不是单神经元放电、某一脑区“活跃程度”或思维内容的直接读数。(Buzsáki et al., 2012, Nat Rev Neurosci; Cohen, 2017, Trends Neurosci)

## 快速理解

在 BCI 系统里，头皮 EEG 是部署成本最低、最容易重复测量的输入环节，代价是空间信息经颅骨低通后大幅损失、信噪比高度依赖用户状态与佩戴质量。想象很多神经元在皮层中形成许多方向不同、随时间变化的微小电流源。只有当足够多的跨膜电流在合适的几何排列和时间尺度上形成可叠加的场，信号才可能穿过脑脊液、颅骨和头皮，成为电极可记录的电位差。**头皮电极看到的是多个来源混合后的空间投影**，而不是电极正下方某个神经元的独立活动。(Buzsáki et al., 2012, Nat Rev Neurosci; Cohen, 2017, Trends Neurosci)

对 BCI 用户而言，EEG 的优势是**非侵入、容易重复测量、时间采样快、可覆盖较长的清醒与睡眠过程**，因此成为非侵入系统最常用的输入模态。它可以检测刺激后的电位变化（ERP）、感觉和运动任务相关的节律变化，以及临床上有价值的癫痫样放电等。人类 EEG 的历史可追溯到 Berger 的头皮电信号报告，但现代研究不能用当年的早期解释代替今天的生物物理和统计模型。(Berger, 1929, Arch Psychiatr Nervenkr; Picton et al., 2000, Psychophysiology; Peltola et al., 2023, Epilepsia)

**把 EEG 结果用于 BCI 解码与评价时，最应记住四件事：**

1. **用于 BCI 通道选择与源假设时，「电极上有信号」不等于「电极下方就是神经源」。** 组织体积传导和参考电极会改变头皮空间分布；源定位是有先验约束的逆问题。(Michel & Brunet, 2019, Front Neurol; Brodbeck et al., 2011, Brain)
2. **用于 BCI 状态监测与被动范式时，「某频带功率上升」不等于「该心理能力上升」。** 节律峰、非周期背景、波形谐波、眼动及肌电都可能影响功率，尤其不能把某个频段一对一地映射为情绪、注意或意识。(Donoghue et al., 2020, Nat Neurosci; Cole & Voytek, 2017, Trends Cogn Sci; Whitham et al., 2007, Clin Neurophysiol)
3. **构建 BCI 连接特征时，「通道之间同步」不等于「脑区之间直接传递信息」。** 一个来源可以投影到多个电极；共同输入、重参考和体积传导能产生虚假的连接指标。(Nolte et al., 2004, Clin Neurophysiol; Vinck et al., 2011, Neuroimage; Bastos & Schoffelen, 2016, Front Syst Neurosci)
4. **把 EEG 用于任何含临床判读的 BCI 场景时，「一次 EEG 正常」不等于「没有癫痫」。** EEG 只观察了特定记录时间窗；异常放电的出现率与人群、发作类型、记录长度及是否包含睡眠有关。(Bouma et al., 2016, Eur J Neurol; Hernandez-Ronquillo et al., 2023, Neurol Clin Pract)

### 常见观察量与研究问题

| EEG 观察量 | 研究者常问的问题 | 必须附带的解释限定 |
| --- | --- | --- |
| 原始电位及其头皮分布 | 何时出现瞬态变化？各电极的电压如何分布？ | 参考、传感器位置与体积传导 |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位\|事件相关电位]]（ERP） | 在事件后是否出现可重复的电位变化？ | 试次对齐、基线、滤波、相位锁定与重叠 |
| 频谱功率、瞬时相位与时频图 | 活动的频率组织和时间演变如何？ | 周期峰/非周期背景、窗长及波形形状 |
| 事件相关去同步/同步（ERD/ERS） | 任务附近某段频率功率如何改变？ | 与 ERP 属于不同的统计量；不直接表示神经元减少或增加 |
| 源定位（EEG source imaging） | 哪些候选脑内源在模型下更可能解释头皮信号？ | 头模型、导联空间采样、先验及解的非唯一性 |
| 相干、相位滞后、跨频关系 | 多信号之间是否存在统计时间关系？ | 共同驱动、传导、混合与统计偏差 |
| 临床波形与事件 | 是否记录到符合操作性标准的癫痫样放电或异常节律？ | 需要临床历史、分型和医生判读，不能“看图自诊” |

相关观测定义与边界见 (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Picton et al., 2000, Psychophysiology; Michel & Brunet, 2019, Front Neurol; Kane et al., 2017, Clin Neurophysiol Pract)。

## 原理与操作流程

头皮脑电是 BCI 系统里最廉价的换能环节，代价是空间信息在颅骨处被低通滤波压到厘米量级。它记录的是锥体细胞同步突触后电位经容积传导后在头皮形成的电位差，因此采集链路上每一环（参考、阻抗、滤波、同步）都直接转成解码端的信噪比与延迟约束。(Buzsáki et al., 2012, Nat Rev Neurosci; Keil et al., 2014, Psychophysiology)

### 1. 直接测量量与可能的神经来源

**直接测量：** 在 BCI 的输入链路上，EEG 放大器记录活动电极与选定参考之间的电压差，常呈现为随时间变化的波形，因此参考选择会直接改变送入解码器的特征分布。记录值可概括为 `V_channel(t) = V_active(t) − V_reference(t)`；因此“参考电极是零电位、没有神经活动”的默认假设通常不成立。接地与参考也不是同一概念。任意重参考是一种对现有通道的线性变换，不能凭空产生新的生理信息。(Buzsáki et al., 2012, Nat Rev Neurosci; Keil et al., 2014, Psychophysiology)

**生物物理来源：** BCI 设计必须接受一个约束：可解码的只是特定几何与同步条件下形成的那部分场。在许多头皮 EEG 情境中，空间取向较有序、活动时间上相对协调的皮层神经元群体的跨膜电流是重要来源，树突突触后电流常占重要地位。动作电位相关电流、其他膜电流与非神经生理来源也可影响测量；并非所有神经元活动都能在头皮生成可分辨信号。(Buzsáki et al., 2012, Nat Rev Neurosci; Cohen, 2017, Trends Neurosci)

**体积传导和方向敏感性：** 决定 BCI 电极布局与导联选择时，必须把体积传导当作固定的物理约束：电流的取向、头部组织的电导特性、传感器位置及源之间的相消决定了头皮电位图。深部、相对封闭或取向不利的神经源可能对头皮 EEG 贡献很小。表面电位图上“最大振幅在哪儿”不能直接充当脑内来源坐标。(Michel & Brunet, 2019, Front Neurol; Buzsáki et al., 2012, Nat Rev Neurosci)

### 2. 电极系统与采集配置

电极系统是 BCI 硬件侧最直接影响可用性的环节：佩戴时间、阻抗稳定性和导联数量共同决定系统能否在非实验室环境中重复使用。

- **传感器布置：** 人类头皮 EEG 研究常依照 10–20 或更加密集的扩展系统布置传感器。电极数量、真实三维位置和头围/脑形态影响跨人比较及源定位；临床与研究系统的目标并不完全一致。(Seeck et al., 2017, Clin Neurophysiol)
- **电极—皮肤界面：** 湿电极、干电极等方案各有噪声和佩戴权衡，这是 BCI 产品化时最先被用户感知的约束；接触质量、阻抗、线缆移动、汗液及放大器输入阻抗共同影响信号。阻抗不是脱离设备与环境而唯一决定质量的数值。(Kappenman & Luck, 2010, Psychophysiology)
- **记录链：** 在线闭环对记录链的要求高于离线分析：记录传感器标识、实际电极坐标、参考/地线、放大器及硬件滤波、采样率、事件触发延迟、刺激/视频同步、受试者状态和环境条件。必须保证预期频带的防混叠和数字化采样要求。(Keil et al., 2014, Psychophysiology; Peltola et al., 2023, Epilepsia)
- **研究方案与临床规范应区别使用：** 沿用任一协议搭建 BCI 之前，须确认它服务于研究还是临床目标：认知 ERP 研究可参考专门的报告准则；临床常规/睡眠 EEG 需优先依据实际机构与适用学会标准。不能把研究用高密度设备、临床标准导联与卧床持续监测直接视为同一种协议。(Picton et al., 2000, Psychophysiology; Peltola et al., 2023, Epilepsia)

### 3. 从原始记录到可解释结果的建议工作流

这套流程在 BCI 里对应「采集—预处理—特征—评价」链路的搭建顺序；离线分析可以反复回看，在线闭环只有一次机会，因此下面每一步在实时系统里都必须提前固化参数。

1. **明确目标和主要对比。** 预先确定是 ERP、节律、睡眠分期、临床放电识别、源定位、连接估计还是 BCI 解码；为主要结局定义电极/脑区、时间窗、频段、统计比较和排除标准。(Keil et al., 2014, Psychophysiology)
2. **采集连续原始信号。** 尽量保留原始宽带数据与完整事件记录；检查硬件饱和、丢包、触发漂移、坏电极及参考设置。(Peltola et al., 2023, Epilepsia; Kappenman & Luck, 2010, Psychophysiology)
3. **标记并核查伪迹。** 结合原始波形、眼电（EOG）、视频或肌电（EMG）区分眼动、眨眼、肌肉、心电、接触不稳、出汗和环境噪声；标注每一类排除或校正。(Jung et al., 2000, Psychophysiology; Whitham et al., 2007, Clin Neurophysiol)
4. **预处理与重参考。** 检查异常通道、适当插值和重参考；记录滤波器类型、阶数、截止/过渡带、相位响应，以及重采样前的抗混叠。可采用标准化处理管线，但不能以“软件默认值”取代参数审查。(Bigdely-Shamlo et al., 2015, Front Neuroinform; Widmann et al., 2015, J Neurosci Methods)
5. **可选的盲源分离。** ICA 可以辅助识别眼动、肌电及心电相关组件；自动组件分类提供候选标签而非真值，必须检查空间拓扑、时序、频谱及被移除数据是否包含脑信号。(Jung et al., 2000, Psychophysiology; Pion-Tonachini et al., 2019, Neuroimage)
6. **构建与问题匹配的指标。**
   - **ERP**：分段、对齐、基线校正、平均或单试次模型；需注意时间重叠及被试内不同试次数。(Picton et al., 2000, Psychophysiology)
   - **时频/节律**：使用合适的时频窗口；区分诱发/非相位锁定功率与时域 ERP，并检验周期峰与非周期背景。(Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Donoghue et al., 2020, Nat Neurosci)
   - **源估计**：确定头部前向模型、导联位置、先验约束及逆解方法，并报告不确定性；有条件时采用个体 MRI 与真实电极坐标。(Michel & Brunet, 2019, Front Neurol; Brodbeck et al., 2011, Brain)
   - **连接**：优先检验混合、参考、样本长度和共同来源的影响，必要时报告多种指标；仅靠连接强度不声明因果。(Nolte et al., 2004, Clin Neurophysiol; Vinck et al., 2011, Neuroimage)
7. **统计检验与泛化。** 正确识别独立受试者、试次和电极的层级；针对时间×频率×电极的大量比较进行控制。置换簇检验通常用于整体效应控制，不应把簇内每一点都解释为独立显著，更不能把首次显著采样点自动报告为神经机制的精确起点。(Maris & Oostenveld, 2007, J Neurosci Methods)
8. **保存可复现产物。** 共享可允许的数据、完整导联和事件元数据、剔除清单、软件版本、参数、分析代码及探索性与确认性分析区分。EEG-BIDS 可提供组织数据的共同结构；EEGLAB、FieldTrip、MNE-Python 是可选工具而非彼此结果天然等价的保证。(Pernet et al., 2019, Sci Data; Delorme & Makeig, 2004, J Neurosci Methods; Oostenveld et al., 2011, Comput Intell Neurosci; Gramfort et al., 2013, Front Neurosci)

### 4. 频段标签只能作为操作性定义

频段边界在 BCI 里是特征定义问题而不是生理分类问题：同一标签在不同解码器里必须重新用个体数据标定，否则跨被试迁移会失效。以下是**常见的成人研究近似命名示例**，而非跨年龄、疾病、脑区和设备统一不变的国际诊断阈值；正式研究必须在方法中报告实际频段边界和个体峰频。

| 频段 | 常用示例频率（Hz） | 应谨慎理解为 |
| --- | ---: | --- |
| delta（δ） | 约 0.5–4 | 较慢波动；强烈依赖睡眠、年龄及状态 |
| theta（θ） | 约 4–8 | 任务和状态相关的低频组织，不专属记忆 |
| alpha（α） | 约 8–13 | 清醒感觉/注意状态有关，峰频存在个体差异 |
| beta（β） | 约 13–30 | 可与运动及其他任务有关，非单一“专注指标” |
| gamma（γ） | 常见约 30–80 及以上的不同子区间 | 高频成分可能混入面部/颞肌 EMG，且存在窄带与宽带差异 |

（频带和含义的非唯一性参考 Cohen, 2017, Trends Neurosci; Klimesch, 2012, Trends Cogn Sci; Cole & Voytek, 2017, Trends Cogn Sci; Whitham et al., 2007, Clin Neurophysiol。）

## 能回答什么，不能回答什么？

这一节对应 BCI 的需求分析阶段：下面左侧的问题可以直接转成设计决策，右侧的过度推断则会在系统评价里变成无法兑现的性能承诺。

### 较直接或在明确条件下能回答的问题

- **“外界刺激或内部事件之后，电位的时间进程如何？”** ERP 的波幅、极性、潜伏期和头皮分布有价值，但比较不同条件时必须控制刺激物理差异、反应时间、重叠与基线。(Picton et al., 2000, Psychophysiology; Makeig et al., 2002, Science)
- **“哪些频率特征与行为/状态共同变化？”** 可量化 alpha、mu、beta 等的任务相关功率或相位变化，并根据个体和实验设计检验与感知/运动的关系。(Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Klimesch, 2012, Trends Cogn Sci)
- **“是否观察到异常节律或癫痫样放电？”** 在受过训练的临床判读与合适记录条件下可提供诊断、分型和风险信息；检出率取决于记录时长和患者特征。(Kane et al., 2017, Clin Neurophysiol Pract; Tatum et al., 2018, Clin Neurophysiol)
- **“睡眠阶段和部分相关节律怎样变化？”** EEG 是多导睡眠测量的重要组成，但完整临床分期一般还需眼电、肌电以及其他信息。(Silber et al., 2007, J Clin Sleep Med; Peltola et al., 2023, Epilepsia)
- **“是否可以从 EEG 特征预测某个任务标签或驱动交互？”** 在限定实验协议下可训练 BCI 模型，但必须在独立会话/受试者中验证性能与校准漂移。(Wolpaw et al., 2002, Clin Neurophysiol; Lotte et al., 2018, J Neural Eng)

### 不能单凭头皮 EEG 确认的问题

| 常见过度推断 | 为什么不成立 | 需要补充什么 |
| --- | --- | --- |
| “Fz 电极变化 = 额叶某一精确脑区被激活” | 电极信号是多源的空间混合；逆问题非唯一 | 个体头模型、精确电极位置、源估计及跨模态验证 |
| “alpha 高 = 专注/放松一定更强” | 不同任务中 alpha 的产生、抑制和功能联系不同 | 任务对照、基线、行为指标和状态约束 |
| “gamma 增加 = 特定神经环路在通信” | EMG、宽带偏移、非正弦波形与源混合均可影响高频功率 | EMG/眼动检查、频谱参数化、局部记录或干预 |
| “两电极相干 = 两个脑区在传输信息” | 体积传导、共同参考及第三来源可造成虚假联系 | 源层分析、滞后敏感指标、替代模型和干预 |
| “ERP 成分变化 = 某一个心理过程被直接读取” | 同一波形成分可受多种感知、任务、注意和行为因素影响 | 正交任务操纵、竞争性解释和独立重复 |
| “没有观察到放电 = 没有癫痫” | 间歇性异常可能不在记录窗出现 | 病史、视频 EEG、重复/睡眠/动态 EEG 等按适应证选择 |
| “EEG 解码准确 = 找到了神经信息的因果编码机制” | 预测模型可能利用混杂、数据泄漏或高度相关的代理信号 | 合适的交叉验证、外部数据及干预验证 |

这些边界决定了 BCI 解码器能宣称什么、不能宣称什么；它们由源定位、频谱、连接和临床研究共同支持，而非由某一项研究单独确立。(Michel & Brunet, 2019, Front Neurol; Donoghue et al., 2020, Nat Neurosci; Haufe et al., 2014, Neuroimage; Bouma et al., 2016, Eur J Neurol)

### 三组需要并列保留的竞争性解释

这三组分歧在 BCI 里不是纯理论争论：选哪一种解释，决定了特征该取时域波形、源估计还是频谱参数，也决定了性能能否跨被试保持。

**1. ERP 究竟是新产生的诱发响应，还是持续节律的相位调整？** 经典 ERP 研究展示了刺激锁定电位；Makeig 等的分析则提示部分视觉 ERP 可以由正在进行的 EEG 过程相位调整形成。具体数据中可能不止一个来源机制，不能把两者写成必然的非此即彼。(Picton et al., 2000, Psychophysiology; Makeig et al., 2002, Science)

**2. 源定位能否“解决 EEG 空间分辨率差”？** 对 BCI 而言，源定位改善的是特征可解释性而非可用带宽：高密度电极与个体 MRI 头模型能够改善部分定位任务的表现，但改善来自额外测量和模型约束，并不能使逆解唯一。以癫痫手术队列为例，研究样本及结果验证方式不能不加筛选地外推到健康受试者或其他病理。(Michel & Brunet, 2019, Front Neurol; Brodbeck et al., 2011, Brain)

**3. 显著的功率变化是否必然意味着新产生的神经振荡？** 频谱背景斜率的改变或非正弦波形谐波即可产生看似新的频带差异。判断“有节律活动”时，应同时检查真实窄带峰、时域波形和非周期成分。(Donoghue et al., 2020, Nat Neurosci; Cole & Voytek, 2017, Trends Cogn Sci)

## 空间、时间尺度与适用对象

这一组尺度直接决定 BCI 的范式可行性与信息传输率上限：时间侧决定单次判决需要多长窗口，空间侧决定能分出多少个可独立控制的目标。

### 时间分辨率与观测范围

- 在健康被试、离线实验室记录、任务类型不限的条件下，EEG 的记录可以在**毫秒量级**表征电位变化；但最终时间分辨率还取决于采样率、模拟/数字滤波、时间窗、刺激同步误差和被观测过程本身，在线闭环下还要叠加处理与传输延迟。时间采样快不等于可以精确追溯活动源的起始时刻。(Picton et al., 2000, Psychophysiology; Widmann et al., 2015, J Neurosci Methods)
- 单次试次 EEG 常具有较低信噪比，这直接限制了 BCI 单试次判决的可靠性；ERP 平均有助于提取事件相关成分，也可能掩盖单试次变异或把不同潜伏期的响应模糊成较宽的成分。(Picton et al., 2000, Psychophysiology; Makeig et al., 2002, Science)
- 频率分辨率与短暂事件定位存在折衷；对过短数据窗不能声称可精确测得缓慢节律的稳定相位。ERP 与事件相关频带功率分析也需要分别报告。(Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Keil et al., 2014, Psychophysiology)

### 空间分辨率与逆问题

- 做 BCI 电极布局设计时，须记住**电极数量不等于独立脑源数**，电极的物理间距也不直接等于实际脑源空间分辨率；颅骨和其他组织会改变信号分布。(Buzsáki et al., 2012, Nat Rev Neurosci; Michel & Brunet, 2019, Front Neurol)
- 若把源估计结果用作解码特征，须同时承担其模型依赖：脑源重建依赖电极真实位置、头部电导/几何模型、候选源空间及先验规则。Brodbeck 等在癫痫外科患者的前瞻性研究表明，密集导联和个体 MRI 与模板模型/稀疏导联的结果不能等量齐观。(Brodbeck et al., 2011, Brain)
- 连接估计即使转入源空间，也可能受到源泄漏与多个共同来源影响；依靠单一传感器层“同步图谱”很难证明直接结构连接或因果传输，因此不宜直接作为 BCI 控制量的依据。(Nolte et al., 2004, Clin Neurophysiol; Bastos & Schoffelen, 2016, Front Syst Neurosci)

### 常见使用场景

下表按「任务与用户群」组织，可直接用于判断某类 BCI 任务在 EEG 上是否具备基本可行性。

| 场景 | 为什么适合 EEG | 主要限制 |
| --- | --- | --- |
| 健康受试者的感觉与认知实验 | 对刺激和反应具有较高时间敏感性，可多次重复 | ERP 任务混杂、伪迹与成分解释 |
| 儿童、成人和老年人的非侵入观察 | 易于根据研究条件安排测量和纵向随访 | 年龄、合作程度、发育和个体差异 |
| 睡眠实验与多导睡眠监测 | 连续监测睡眠中的慢波、纺锤样节律等 | 临床睡眠分期不能仅靠任意单一 EEG 通道 |
| 癫痫门诊常规/睡眠 EEG | 识别部分癫痫样事件并辅助分型 | 一次阴性记录敏感性有限 |
| 动态 EEG、长程视频 EEG | 增加记录窗口、记录自然发生的事件 | 伪迹、事件罕见性、成本与依从性 |
| ICU 持续 EEG | 观察特定重症脑电背景与电发作 | 波形术语、疾病背景及干预决策需专业整合 |
| BCI、神经反馈或可穿戴实验 | 非侵入、可实时提取信号并迭代交互 | 运动环境中的噪声、模型漂移与外部效度 |

（以上场景依据 Peltola et al., 2023, Epilepsia; Silber et al., 2007, J Clin Sleep Med; Hirsch et al., 2021, J Clin Neurophysiol; Lotte et al., 2018, J Neural Eng 等文献概括。）

## 质量控制与典型伪迹

在 BCI 系统里，伪迹处理不只是数据清洗问题：在线闭环下没有人工复核的时间窗，凡是不能实时检测的伪迹都会直接变成误触发或控制抖动，代价按误动作计。

### 采集与预处理伪迹清单

下表按「伪迹来源—解码端误判—控制手段」组织，可直接作为在线系统的监控清单。

| 伪迹或设计问题 | 常见误判 | 关键控制与报告要点 |
| --- | --- | --- |
| 眼球运动、眨眼、眼周肌活动 | 额区慢波/事件电位、伪低频连接 | 同步 EOG、视频、ICA 分量复核和条件平衡 |
| 颞肌、咬肌、颈部及头皮 EMG | 假 beta/gamma/high-gamma 功率及任务效应 | 静态/动作条件控制、肌电记录、原始高频谱检查 |
| 电极接触不良、出汗和线缆晃动 | 极大慢漂移、突发尖峰、假刺激响应 | 阻抗和接触质量日志、坏导联处理、行为/移动标记 |
| 参考电极含脑活动或噪声 | 跨导联假同步、拓扑改变 | 报告原始参考与每次重参考；灵敏度分析 |
| 工频、照明/充电器和电源干扰 | 伪窄带峰或其谐波 | 原始频谱与设备布线检查，谨慎陷波及记录设置 |
| 不恰当高通/低通或零相位滤波 | 假波峰、事件前“预响应”、虚假潜伏期 | 显示滤波前后波形，报告完整传递特性 |
| 不合适下采样和边缘处理 | 频率混叠、时频窗边缘畸变 | 抗混叠滤波、合理分段/填充与边缘检查 |
| ICA/自动伪迹拒绝过度 | 删除真实脑响应、引入组间不同删失 | 留存每次分量剔除决定，检查分量、数据保留率 |
| 周期/非周期未分离、波形非正弦 | 将背景或谐波变化误作独立振荡 | 检查窄带峰、非周期参数、时域波形与模拟对照 |
| 条件或人群样本量不均衡 | 假阳性、统计把电极/试次当独立受试者 | 报告独立单位、试次数、信噪比、剔除率和置信区间 |
| BCI 训练集/测试集泄漏 | 交叉验证表现虚高 | 按受试者、会话和任务条件分离，独立外部验证 |

伪迹及处理依据：(Jung et al., 2000, Psychophysiology; Kappenman & Luck, 2010, Psychophysiology; Whitham et al., 2007, Clin Neurophysiol; Widmann et al., 2015, J Neurosci Methods; Tanner et al., 2015, Psychophysiology; Pion-Tonachini et al., 2019, Neuroimage; Donoghue et al., 2020, Nat Neurosci)。

### 特别容易被忽视的四种分析误差

这四种误差的共同点是：离线分析里只是数字偏差，在线 BCI 里会变成用户可感知的错误动作或性能骤降。

**滤波引入不存在的时间顺序。** 若把成分先后当作控制时序的依据，滤波造成的假时序会直接污染判决：Tanner 等在语言 ERP 研究中展示，不合适的高通滤波可在真实效应之前形成伪峰。以“某成分比另一个更早”讨论加工顺序时，必须先验证滤波器没有制造该时间差。(Tanner et al., 2015, Psychophysiology; Widmann et al., 2015, J Neurosci Methods)

**ICA 标签并非物理源的真实证明。** 在 BCI 预处理管线中，误删分量的代价是持续丢失控制信号：传统 ICA 和 ICLabel 均可提升伪迹处理效率，但分量可包含混合来源，误删会影响真实脑信号。要求保存剔除决策、检查场型与频谱，不建议把自动判别作为无审核步骤。(Jung et al., 2000, Psychophysiology; Pion-Tonachini et al., 2019, Neuroimage)

**连接指标不能“解决所有混合问题”。** 若打算用连接特征驱动控制，须先排除替代解释：虚部相干及加权相位滞后指标可以降低一类零时滞体积传导偏差，但也可能降低真实零相位连接的检出，无法自动消除共同驱动及其他混杂。(Nolte et al., 2004, Clin Neurophysiol; Vinck et al., 2011, Neuroimage; Bastos & Schoffelen, 2016, Front Syst Neurosci)

**机器学习准确率不是神经机制图。** 这一条对 BCI 评价口径最为关键：BCI 的跨会话漂移、训练测试泄漏以及分类权重解释均需要独立评估，分类器的权重热点不应直接描绘为“执行某功能的脑区”。(Haufe et al., 2014, Neuroimage; Lotte et al., 2018, J Neural Eng)

### 可重复性与透明度最低检查项

这七项在 BCI 里同时是跨会话复现与监管文档的最低要求。

1. **对象：** 年龄范围、任务、状态、临床适应证、独立样本数量、试次和电极数量应明确分层记录，而不是以“数据点总数”替代样本量。(Keil et al., 2014, Psychophysiology)
2. **采集：** 电极布局、具体导联坐标、参考点、阻抗/接触策略、硬件、同步误差和原始采样信息可被复核。(Seeck et al., 2017, Clin Neurophysiol; Kappenman & Luck, 2010, Psychophysiology)
3. **分析：** 明确滤波、坏导联、插值、ICA、分段、基线、功率估计和源定位参数，保存探索性更改。(Bigdely-Shamlo et al., 2015, Front Neuroinform; Widmann et al., 2015, J Neurosci Methods)
4. **统计：** 控制多重比较；对大范围时空簇显著效应报告实际检验水平，避免对簇内时空位置作过度精准定位。(Maris & Oostenveld, 2007, J Neurosci Methods)
5. **共享与复算：** 使用 EEG-BIDS 或等价的可读结构保存事件、电极、通道、说明与脚本；报告分析软件和版本。(Pernet et al., 2019, Sci Data; Delorme & Makeig, 2004, J Neurosci Methods; Oostenveld et al., 2011, Comput Intell Neurosci; Gramfort et al., 2013, Front Neurosci)
6. **外推：** 不把某一 ERP、频带或模型在一个受试者群体中的重复性宣称为所有年龄、疾病状态、设备和真实环境都成立。(Cohen, 2017, Trends Neurosci; Keil et al., 2014, Psychophysiology)
7. **临床与神经反馈：** 将规范性建议、临床诊断准确性、先导干预、对照组及盲法结果分开报告；对于神经反馈特别注意假反馈对照和预注册。(Peltola et al., 2023, Epilepsia; Ros et al., 2020, Brain)

**总判断：** 就 BCI 设计而言，可以继承的是采集方法与大量波形现象本身，不能继承的是跨层级的解释：头皮 EEG 测量脑电活动这一基本方法及大量波形现象有坚实历史与跨领域积累；但“特定频带普适指向某心理过程”“单一 EEG 图谱精确找出脑内原因”“连接指标证明直接因果信息流”等跨层级解释没有因此自动成立。(Buzsáki et al., 2012, Nat Rev Neurosci; Cohen, 2017, Trends Neurosci)

## 代表性实验或应用

以下证据按「被试类型—记录条件—任务」分层列出，用于判断哪些结果可以直接支撑 BCI 设计决策、哪些只能作为背景知识。

### A. 历史建立、事件相关电位与认知研究

- **早期人类头皮记录。** Berger 系列报告开创了人类 EEG 的研究路径；其意义是证明头皮可记录脑相关电活动，不能简单继承其时代对功能的全部推测。(Berger, 1929, Arch Psychiatr Nervenkr)
- **N400 与语义不一致。** Kutas 与 Hillyard 在阅读句子的经典实验中发现语义不恰当结尾与事件相关电位变化相关，建立了语言认知 ERP 的里程碑。结论是特定任务下的电生理效应，不表示 N400 只由一个语言脑区产生。(Kutas & Hillyard, 1980, Science)
- **ERP 的不同来源模型。** Makeig 等分析视觉诱发反应，显示部分平均后的事件电位可由正在进行的脑电过程相位调整贡献；可与传统的诱发叠加观点并列作为待识别机制。(Makeig et al., 2002, Science)
- **P300 家族。** Polich 的综合模型讨论 P3a/P3b 与新异性检测、注意和记忆更新的关系；不能凭 P300 的波幅变化独立诊断某种认知能力。(Polich, 2007, Clin Neurophysiol)
- **听觉失匹配负波（MMN）。** Näätänen 等总结听觉刺激改变相关的 MMN 证据，说明 EEG 能研究听觉变化检测过程，同时需要控制适应和声学差异。(Näätänen et al., 2007, Clin Neurophysiol)

### B. 皮层节律、睡眠与状态研究

- **感觉—运动 ERD/ERS。** Pfurtscheller 与 Lopes da Silva 将任务/运动相关频带功率变化和 ERP 作为不同指标描述，为现代时频分析奠定操作框架。(Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)
- **Alpha 与注意选择。** Klimesch 综合人类 alpha 研究提出抑制与节律时间组织的机制模型；不同任务中 alpha 的方向、位置与功能必须结合行为验证。(Klimesch, 2012, Trends Cogn Sci)
- **丘脑—皮层睡眠振荡。** Steriade 等汇总细胞、环路、睡眠状态与脑电节律的跨尺度证据；要把特定人类头皮波形与细胞机制一一对应，仍需更多约束。(Steriade et al., 1993, Science)
- **睡眠分期与记忆。** Silber 等讨论成人睡眠分期的可操作方法，Rasch 与 Born 汇总睡眠、节律与记忆研究；“睡眠某波形与记忆相关”不能单凭观察改写成因果定律。(Silber et al., 2007, J Clin Sleep Med; Rasch & Born, 2013, Physiol Rev)

### C. 临床癫痫诊断、监测和源定位

- **一次常规 EEG 的检出限制。** Bouma 等系统综述指出首次非诱发发作后，常规 EEG 的诊断性能受成人/儿童样本和具体检出定义影响；阴性并非排除性证据。(Bouma et al., 2016, Eur J Neurol)
- **首次发作后的风险评估。** AAN–AES 指南将癫痫样 EEG 异常与既往脑损伤、影像发现等合并用于复发风险判断；不能把单条 EEG 波形转成处方。(Krumholz et al., 2015, Neurology; Tatum et al., 2018, Clin Neurophysiol)
- **不同检查时长的价值。** Hernandez-Ronquillo 等在首次单次非诱发发作的前瞻性队列中比较首次/再次常规 EEG 与动态 EEG，较长程动态记录更可能检出某些事件。该研究的检出优势不能直接转成全部临床人群的统一监测策略。(Hernandez-Ronquillo et al., 2023, Neurol Clin Pract)
- **危重症持续 EEG 的标准语言。** ACNS 术语为周期/节律模式和电图事件提供共同报告语言；不同波形是否需要治疗要结合病人背景及临床判断。(Hirsch et al., 2021, J Clin Neurophysiol)
- **高密度 EEG 术前源定位。** Brodbeck 等在接受手术的癫痫患者队列中对比源估计与手术结局，验证了特定条件下的临床潜力，同时体现个体头模型与电极覆盖对定位的影响。(Brodbeck et al., 2011, Brain)
- **发作分类与 EEG 观察需要分开。** ILAE 2025 年更新的是临床癫痫发作分类，而非 EEG 采集标准；不能把“仅在电图上观察到的事件”直接与该分类的临床发作对象混同。(Beniczky et al., 2025, Epilepsia)

### D. 脑机接口、预测与神经反馈

- **EEG 用于 BCI 交互。** Wolpaw 等梳理 EEG 驱动交流/控制的技术基础；Lotte 等整理机器学习分类器，并指出训练数据、个体校准和环境变化对性能的影响。可预测的运动想象标签不等于“读取个人任意想法”。(Wolpaw et al., 2002, Clin Neurophysiol; Lotte et al., 2018, J Neural Eng)
- **神经反馈的对照问题。** Ros 等提出 CRED-nf 实验报告清单，强调假反馈、合理对照、盲法、预注册及特异性机制检验；共识规范不是其临床疗效已被证明的结论。(Ros et al., 2020, Brain)

## 与其他方法的关系

模态选择是 BCI 设计的第一道决策，下表按「EEG 与谁互补、能否互换」组织，用于判断何时值得为另一种模态付出额外成本。

| 相邻方法 | 与 EEG 的互补作用 | 不可简单等同的原因 |
| --- | --- | --- |
| **[[TBF-BS/ZH/03_方法与模型轴/神经活动测量/局部场电位\|局部场电位]]（LFP）** | 以颅内局部电场与头皮大尺度投影相互约束，可检验部分节律来源 | LFP 与头皮 EEG 的电极几何、信号混合和覆盖深度不同 |
| **Neuropixels 电极 / 单元放电** | 比较群体放电时间、跨层电场与 EEG 频段特征 | EEG 不能替代 spike sorting、细胞类型鉴定或单元计数 |
| **皮层脑电图（ECoG）/ 立体脑电（sEEG）** | 临床适应证下提供更贴近皮层或深部的电生理证据 | 侵入式记录有选择偏差，不能直接换算为头皮电极波幅 |
| **[[TBF-BS/ZH/03_方法与模型轴/神经活动测量/脑磁图\|脑磁图]]（MEG）** | 与 EEG 互补观察快速电磁场，结合模型可约束源位置 | 两者对源方向、导电组织及传感器几何的敏感性不同 |
| **[[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/功能磁共振成像（fMRI）\|功能磁共振成像（fMRI）]]** | 血氧动力学与 EEG 的快速电活动形成互补测量 | BOLD 是慢速神经血管耦合代理指标，不能视为电流/放电 |
| **结构磁共振（MRI）** | 提供个体头部组织几何与候选源空间，提高部分源估计约束 | MRI 不提供头皮 EEG 的瞬时电活动 |
| **眼动/EOG、面肌/EMG、视频** | 识别眼动肌电伪迹并标记行为状态 | 是质量控制或多模态补充，不是脑源读数 |
| **多导睡眠监测（PSG）** | EEG 与 EOG、EMG、呼吸等共同用于睡眠分析 | 仅凭 EEG 通常不能完成完整睡眠障碍评价 |
| **电刺激、TMS、药理及任务干预** | 通过操纵过程测试 EEG—功能联系的候选因果机制 | EEG 观察的相关性不等于必要性或充分性证明 |

上述关系是跨方法的研究设计归纳，参考 (Buzsáki et al., 2012, Nat Rev Neurosci; Michel & Brunet, 2019, Front Neurol; Steriade et al., 1993, Science; Silber et al., 2007, J Clin Sleep Med)。

**较稳妥的跨方法研究链：** 若要把某条 EEG 结论用于 BCI 设计，可循同一条链逐级加固：在预先界定的任务/临床问题中，先用 EEG 定义可重复的事件或频谱差异，再以眼动/肌电、源模型、行为和独立重复剔除主要替代解释；有条件时使用 LFP、单位放电、ECoG/MEG 或合适的干预来检验电路机制。每增加一种方法只是增加了新约束，不能自动填平不同空间尺度间的全部推断缺口。(Cohen, 2017, Trends Neurosci; Michel & Brunet, 2019, Front Neurol)

## 与脑机接口的关系

头皮 EEG 是 BCI 系统的输入端换能环节，把皮层群体同步突触后电位转成头皮电位差交给解码器，本身不产生控制量。它给下游留下三条约束：空间上是多源混合投影、逆问题非唯一，可独立控制的目标数受限，源估计只能作带模型假设的特征 (Michel & Brunet, 2019, Front Neurol)；时间上毫秒级采样不等于毫秒级可判决，单试次信噪比与窗长限制信息传输率上限；在线闭环下参考、阻抗与伪迹没有人工复核窗口。可外推的是采集规范与伪迹机制；不可外推的是健康被试、离线条件下的准确率与源定位精度，跨会话漂移会改写这些数字 (Wolpaw et al., 2002, Clin Neurophysiol; Lotte et al., 2018, J Neural Eng)。

## 相关节点

| 相关节点 | 知识关联 |
| --- | --- |
| [[TBF-BCI/ZH/知识节点/神经信号/神经电活动的记录尺度/细胞外局部场电位（LFP）\|细胞外局部场电位（LFP）]] | 共同生物物理基础；颅内与头皮的空间采样差别 |
| [[TBF-BCI/ZH/知识节点/器件与硬件/植入与血管内器件/Neuropixels 神经探针\|Neuropixels 神经探针]] | 联合比较 LFP、spike 与头皮信号 |
| [[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/功能磁共振成像（fMRI）\|功能磁共振成像（fMRI）]] | 电生理与 BOLD 神经血管代理量的边界 |
| [[TBF-BCI/ZH/知识节点/方法与技术/特征提取与表征/事件相关电位幅值与潜伏期特征\|事件相关电位幅值与潜伏期特征]] | EEG 下常用但具有独立方法细节 |
| [[TBF-BCI/ZH/知识节点/方法与技术/特征提取与表征/M-052 谱估计与时频表征（FFT-Welch STFT 小波 频带功率）\|M-052 谱估计与时频表征（FFT-Welch STFT 小波 频带功率）]] | 频带功率、相位和非周期背景 |
| [[功率谱密度（PSD）\|功率谱密度（PSD）]] | 频带功率的估计口径与参数依赖 |
| [[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/脑电源定位\|脑电源定位]] | 逆问题、前向头模型、电极坐标 |
| [[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/脑磁图记录（MEG）\|脑磁图记录（MEG）]] | 非侵入式快速电磁测量 |
| [[TBF-BCI/ZH/知识节点/概念与原理/信号与统计基础/相干性\|相干性]] | 相关、相位及混合源推断 |
| [[TBF-BCI/ZH/知识节点/方法与技术/特征提取与表征/相位与功能连接特征\|相位与功能连接特征]] | 单独界定关联、方向与因果 |
| [[TBF-BCI/ZH/知识节点/方法与技术/预处理与伪迹处理/独立成分分析去伪迹（ICA）\|独立成分分析去伪迹（ICA）]] | EEG 伪迹处理与分解 |
| 癫痫样放电 / 睡眠纺锤波 | 常见观察表型，不与采集方法混为同物 |
| [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/脑机接口（BCI）\|脑机接口（BCI）]] | EEG 信号的控制和转化用途 |
| [[TBF-BCI/ZH/知识节点/概念与原理/控制与交互基础/神经反馈\|神经反馈]] | 基于 EEG 的自我调节训练与对照要求 |
| [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/脑机接口的信号模态分类\|脑机接口的信号模态分类]] | EEG 在非侵入模态中的位置 |
| [[TBF-BS/ZH/04_证据与推理轴/证据质量/可重复性\|可重复性]] | EEG 研究的规范、统计及跨样本验证 |

> 本节其余候选词在本库尚未建页，保留纯文本。

## 关键文献与资料

正文采用 `(作者 et al., 年份, 期刊简称)` 的格式；两位作者保留两位姓氏，例如 `(Michel & Brunet, 2019, Front Neurol)`。下表区分**原始研究、临床前瞻性研究、[[TBF-BS/ZH/04_证据与推理轴/研究设计/系统评价|系统评价]]、规范指南、理论综述和算法工具**，并明确每篇资料的证据支持范围。除特别注明外，DOI 是文献的永久入口，并不意味文章全文均可免费访问。

### A. 生物物理、源定位与记录规范

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Berger, 1929, Arch Psychiatr Nervenkr) | Berger H (1929). Über das Elektrenkephalogramm des Menschen. | Arch Psychiatr Nervenkr 87:527–570 | [DOI](https://doi.org/10.1007/BF01797193) | 历史原始报告 | 人类头皮 EEG 的早期经典报告；不代表现代信号源模型已经确立。 |
| (Buzsáki et al., 2012, Nat Rev Neurosci) | Buzsáki G, Anastassiou CA, Koch C (2012). The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | [DOI](https://doi.org/10.1038/nrn3241) | 跨尺度生物物理综述 | 解释跨膜电流、同步和几何对 EEG 的影响；不能凭此唯一分解每条通道的信号源。 |
| (Cohen, 2017, Trends Neurosci) | Cohen MX (2017). Where Does EEG Come From and What Does It Mean? | Trends Neurosci 40:208–218 | [DOI](https://doi.org/10.1016/j.tins.2017.02.004) | 机制与解释性评论 | 强调 EEG 特征与微电路机制仍有距离；属研究者的综合判断而非单项实验证明。 |
| (Seeck et al., 2017, Clin Neurophysiol) | Seeck M, Koessler L, Bast T, et al. (2017). The standardized EEG electrode array of the IFCN. | Clin Neurophysiol 128:2070–2077 | [DOI](https://doi.org/10.1016/j.clinph.2017.06.254) | IFCN 技术标准 | 提供电极阵列标准化依据；标准并不保证个体源定位精度。 |
| (Peltola et al., 2023, Epilepsia) | Peltola ME, Leitinger M, Halford JJ, et al. (2023). Routine and sleep EEG: Minimum recording standards of the International Federation of Clinical Neurophysiology and the International League Against Epilepsy. | Epilepsia 64:602–618 | [DOI](https://doi.org/10.1111/epi.17448) | IFCN–ILAE 指南 | 给出常规和睡眠 EEG 最低记录建议；是适用范围内的规范性建议而非疾病诊断证明。 |
| (Kane et al., 2017, Clin Neurophysiol Pract) | Kane N, Acharya J, Beniczky S, et al. (2017). A revised glossary of terms most commonly used by clinical electroencephalographers and updated proposal for the report format of the EEG findings. Revision 2017. | Clin Neurophysiol Pract 2:170–185 | [DOI](https://doi.org/10.1016/j.cnp.2017.07.002) | 临床术语与报告规范 | 降低 EEG 波形描述歧义；标准化术语不等于任一波形具有确定病因。 |
| (Keil et al., 2014, Psychophysiology) | Keil A, Debener S, Gratton G, et al. (2014). Committee report: Publication guidelines and recommendations for studies using electroencephalography and magnetoencephalography. | Psychophysiology 51:1–21 | [DOI](https://doi.org/10.1111/psyp.12147) | 学会委员会报告 | 规定采集、分析、报告透明性；其建议需要结合具体设计。 |
| (Picton et al., 2000, Psychophysiology) | Picton TW, Bentin S, Berg P, et al. (2000). Guidelines for using human event-related potentials to study cognition: recording standards and publication criteria. | Psychophysiology 37:127–152 | [DOI](https://doi.org/10.1111/1469-8986.3720127) | ERP 委员会指南 | ERP 记录及报告标准；不同成分仍需具体实验操作化定义。 |
| (Kappenman & Luck, 2010, Psychophysiology) | Kappenman ES, Luck SJ (2010). The effects of electrode impedance on data quality and statistical significance in ERP recordings. | Psychophysiology 47:888–904 | [DOI](https://doi.org/10.1111/j.1469-8986.2010.01009.x) | 原始实验 | 说明阻抗与噪声的关系取决于采集条件和放大器；不能设跨设备一刀切阻抗阈值。 |
| (Michel & Brunet, 2019, Front Neurol) | Michel CM, Brunet D (2019). EEG Source Imaging: A Practical Review of the Analysis Steps. | Front Neurol 10:325 | [DOI](https://doi.org/10.3389/fneur.2019.00325) | 源定位方法综述 | 阐述头模型、传感器几何和逆解步骤；脑源估计依赖假设而非直接显影。 |
| (Brodbeck et al., 2011, Brain) | Brodbeck V, Spinelli L, Lascano AM, et al. (2011). Electroencephalographic source imaging: a prospective study of 152 operated epileptic patients. | Brain 134:2887–2897 | [DOI](https://doi.org/10.1093/brain/awr243) | 前瞻性临床验证 | 提供源定位的术前证据；结果依赖高密度电极、个体头模型及特定外科患者样本。 |

### B. 预处理、频谱、统计、连接与复现工具

| 正文引用 | 作者、年份与论文题名 | 期刊信息 | DOI / 永久链接 | 资料性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (Delorme & Makeig, 2004, J Neurosci Methods) | Delorme A, Makeig S (2004). EEGLAB: an open source toolbox for analysis of single-trial EEG dynamics including independent component analysis. | J Neurosci Methods 134:9–21 | [DOI](https://doi.org/10.1016/j.jneumeth.2003.10.009) | 软件与分析方法 | EEGLAB 提供单试次、ICA 等处理工具；软件输出不自动证明组件是真实神经元源。 |
| (Jung et al., 2000, Psychophysiology) | Jung TP, Makeig S, Humphries C, et al. (2000). Removing electroencephalographic artifacts by blind source separation. | Psychophysiology 37:163–178 | [DOI](https://doi.org/10.1111/1469-8986.3720163) | 原始方法评估 | 展示 ICA 去眼动等伪迹的潜力；过度移除可能删除脑信号。 |
| (Bigdely-Shamlo et al., 2015, Front Neuroinform) | Bigdely-Shamlo N, Mullen T, Kothe C, et al. (2015). The PREP pipeline: standardized preprocessing for large-scale EEG analysis. | Front Neuroinform 9:16 | [DOI](https://doi.org/10.3389/fninf.2015.00016) | 流程与标准化方法 | 提出可复用预处理流程；适用性取决于电极布局与实验条件。 |
| (Pion-Tonachini et al., 2019, Neuroimage) | Pion-Tonachini L, Kreutz-Delgado K, Makeig S (2019). ICLabel: An automated electroencephalographic independent component classifier, dataset, and website. | Neuroimage 198:181–197 | [DOI](https://doi.org/10.1016/j.neuroimage.2019.05.026) | 数据集与分类工具 | 为 ICA 分量贴标签；分类标签是预测结果，需要人工复核。 |
| (Widmann et al., 2015, J Neurosci Methods) | Widmann A, Schröger E, Maess B (2015). Digital filter design for electrophysiological data – a practical approach. | J Neurosci Methods 250:34–46 | [DOI](https://doi.org/10.1016/j.jneumeth.2014.08.002) | 数字滤波方法 | 解释滤波器畸变、相位和过渡带；不同研究不能照搬单一参数。 |
| (Tanner et al., 2015, Psychophysiology) | Tanner D, Morgan-Short K, Luck SJ (2015). How inappropriate high-pass filters can produce artifactual effects and incorrect conclusions in ERP studies of language and cognition. | Psychophysiology 52:997–1009 | [DOI](https://doi.org/10.1111/psyp.12437) | 实验与滤波敏感性分析 | 证明部分过强高通滤波会引入虚假 ERP 波形；结论依赖信号与滤波设置。 |
| (Donoghue et al., 2020, Nat Neurosci) | Donoghue T, Haller M, Peterson EJ, et al. (2020). Parameterizing neural power spectra into periodic and aperiodic components. | Nat Neurosci 23:1655–1665 | [DOI](https://doi.org/10.1038/s41593-020-00744-x) | 方法研究 | 周期峰与非周期背景需区分；拟合正确性依赖信号及模型假设。 |
| (Cole & Voytek, 2017, Trends Cogn Sci) | Cole SR, Voytek B (2017). Brain Oscillations and the Importance of Waveform Shape. | Trends Cogn Sci 21:137–149 | [DOI](https://doi.org/10.1016/j.tics.2016.12.008) | 分析方法综述 | 非正弦波形可带来谐波及伪耦合；不能将每个频谱峰当作独立振荡器。 |
| (Maris & Oostenveld, 2007, J Neurosci Methods) | Maris E, Oostenveld R (2007). Nonparametric statistical testing of EEG- and MEG-data. | J Neurosci Methods 164:177–190 | [DOI](https://doi.org/10.1016/j.jneumeth.2007.03.024) | 统计方法论文 | 说明基于置换的簇水平检验；簇显著不等于每个采样点都独立显著。 |
| (Nolte et al., 2004, Clin Neurophysiol) | Nolte G, Bai O, Wheaton L, et al. (2004). Identifying true brain interaction from EEG data using the imaginary part of coherency. | Clin Neurophysiol 115:2292–2307 | [DOI](https://doi.org/10.1016/j.clinph.2004.04.029) | 连接估计方法 | 抑制一类零时滞混合造成的假连接；可能同时舍弃真实近零时滞关系。 |
| (Vinck et al., 2011, Neuroimage) | Vinck M, Oostenveld R, van Wingerden M, et al. (2011). An improved index of phase-synchronization for electrophysiological data in the presence of volume-conduction, noise and sample-size bias. | Neuroimage 55:1548–1565 | [DOI](https://doi.org/10.1016/j.neuroimage.2011.01.055) | 连接分析方法 | 提出加权相位滞后类指标并分析偏差；不是因果连接检验。 |
| (Bastos & Schoffelen, 2016, Front Syst Neurosci) | Bastos AM, Schoffelen JM (2016). A Tutorial Review of Functional Connectivity Analysis Methods and Their Interpretational Pitfalls. | Front Syst Neurosci 9:175 | [DOI](https://doi.org/10.3389/fnsys.2015.00175) | 连接分析教程综述 | 揭示体积传导、共同驱动和参考混合陷阱；同步不能直接视作信息流。 |
| (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol) | Pfurtscheller G, Lopes da Silva FH (1999). Event-related EEG/MEG synchronization and desynchronization: basic principles. | Clin Neurophysiol 110:1842–1857 | [DOI](https://doi.org/10.1016/S1388-2457\(99\)00141-8) | 事件相关频谱综述 | 区分 ERP 与事件相关去同步/同步（ERD/ERS）；两类测量并非同义。 |
| (Gramfort et al., 2013, Front Neurosci) | Gramfort A, Luessi M, Larson E, et al. (2013). MEG and EEG data analysis with MNE-Python. | Front Neurosci 7:267 | [DOI](https://doi.org/10.3389/fnins.2013.00267) | 开放软件与方法 | 提供 EEG/MEG 数据处理和源估计工具；需要报告版本和参数。 |
| (Oostenveld et al., 2011, Comput Intell Neurosci) | Oostenveld R, Fries P, Maris E, Schoffelen JM (2011). FieldTrip: Open Source Software for Advanced Analysis of MEG, EEG, and Invasive Electrophysiological Data. | Comput Intell Neurosci 2011:156869 | [DOI](https://doi.org/10.1155/2011/156869) | 开放软件与方法 | 提供时频、源与统计工具；不同管线可能产生不同估计。 |
| (Pernet et al., 2019, Sci Data) | Pernet CR, Appelhoff S, Gorgolewski KJ, et al. (2019). EEG-BIDS, an extension to the brain imaging data structure for electroencephalography. | Sci Data 6:103 | [DOI](https://doi.org/10.1038/s41597-019-0104-8) | 数据组织标准 | 规定 EEG 共享元数据与命名；BIDS 合规不等于原始数据质量合格。 |
| (Haufe et al., 2014, Neuroimage) | Haufe S, Meinecke F, Görgen K, et al. (2014). On the interpretation of weight vectors of linear models in multivariate neuroimaging. | Neuroimage 87:96–110 | [DOI](https://doi.org/10.1016/j.neuroimage.2013.10.067) | 机器学习解释方法 | 不能把分类器权重直接解释为神经贡献；泛化性能与解释性应分开验证。 |
| (Whitham et al., 2007, Clin Neurophysiol) | Whitham EM, Pope KJ, Fitzgibbon SP, et al. (2007). Scalp electrical recording during paralysis: quantitative evidence that EEG frequencies above 20 Hz are contaminated by EMG. | Clin Neurophysiol 118:1877–1888 | [DOI](https://doi.org/10.1016/j.clinph.2007.04.027) | 生理伪迹控制实验 | 证实头皮高频 EEG 可受肌电影响；不能断言所有高频活动都是肌电。 |

### C. 认知 ERP、脑节律与睡眠

| 正文引用 | 作者、年份与论文题名 | 期刊信息 | DOI / 永久链接 | 资料性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (Kutas & Hillyard, 1980, Science) | Kutas M, Hillyard SA (1980). Reading senseless sentences: brain potentials reflect semantic incongruity. | Science 207:203–205 | [DOI](https://doi.org/10.1126/science.7350657) | 认知 ERP 原始实验 | 经典 N400 语义不一致效应；不等于 N400 唯一反映语义处理。 |
| (Makeig et al., 2002, Science) | Makeig S, Westerfield M, Jung TP, et al. (2002). Dynamic brain sources of visual evoked responses. | Science 295:690–694 | [DOI](https://doi.org/10.1126/science.1066168) | 原始 EEG 分析实验 | 支持部分 ERP 由持续活动相位调整形成；不能把全部 ERP 归于单一路线。 |
| (Polich, 2007, Clin Neurophysiol) | Polich J (2007). Updating P300: an integrative theory of P3a and P3b. | Clin Neurophysiol 118:2128–2148 | [DOI](https://doi.org/10.1016/j.clinph.2007.04.019) | P300 理论综述 | 区分 P3a/P3b 的关联与候选机制；不是单独的注意力或记忆测量仪。 |
| (Näätänen et al., 2007, Clin Neurophysiol) | Näätänen R, Paavilainen P, Rinne T, Alho K (2007). The mismatch negativity (MMN) in basic research of central auditory processing: a review. | Clin Neurophysiol 118:2544–2590 | [DOI](https://doi.org/10.1016/j.clinph.2007.04.026) | 听觉 ERP 综述 | 总结变化检测的 MMN 实验；需排查刺激适应和实验范式混杂。 |
| (Klimesch, 2012, Trends Cogn Sci) | Klimesch W (2012). α-band oscillations, attention, and controlled access to stored information. | Trends Cogn Sci 16:606–617 | [DOI](https://doi.org/10.1016/j.tics.2012.10.007) | 认知节律理论综述 | 阐述 alpha 与注意及抑制的理论联系；不能将 alpha 振幅直接等同认知能力。 |
| (Steriade et al., 1993, Science) | Steriade M, McCormick DA, Sejnowski TJ (1993). Thalamocortical oscillations in the sleeping and aroused brain. | Science 262:679–685 | [DOI](https://doi.org/10.1126/science.8235588) | 跨尺度机制综述 | 归纳丘脑—皮层睡眠节律机制；人类头皮 EEG 对细胞机制仍需跨方法证据。 |
| (Silber et al., 2007, J Clin Sleep Med) | Silber MH, Ancoli-Israel S, Bonnet MH, et al. (2007). The visual scoring of sleep in adults. | J Clin Sleep Med 3:121–131 | [DOI](https://doi.org/10.5664/jcsm.26814) | 睡眠分期方法综述 | 描述睡眠分期及多导睡眠结构；不能只凭任意一条 EEG 通道完成所有临床分期。 |
| (Rasch & Born, 2013, Physiol Rev) | Rasch B, Born J (2013). About sleep's role in memory. | Physiol Rev 93:681–766 | [DOI](https://doi.org/10.1152/physrev.00032.2012) | 睡眠与记忆综述 | 综合睡眠活动与记忆研究；相关的睡眠纺锤波不自动证明个体记忆改善。 |

### D. 临床癫痫、脑机接口与转化应用

| 正文引用 | 作者、年份与论文题名 | 期刊信息 | DOI / 永久链接 | 资料性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (Bouma et al., 2016, Eur J Neurol) | Bouma HK, Labos C, Gore GC, et al. (2016). The diagnostic accuracy of routine electroencephalography after a first unprovoked seizure. | Eur J Neurol 23:455–463 | [DOI](https://doi.org/10.1111/ene.12739) | 系统综述与荟萃分析 | 不同年龄组常规 EEG 诊断性能不同；正常结果不能排除癫痫。 |
| (Krumholz et al., 2015, Neurology) | Krumholz A, Wiebe S, Gronseth GS, et al. (2015). Evidence-based guideline: Management of an unprovoked first seizure in adults. | Neurology 84:1705–1713 | [DOI](https://doi.org/10.1212/WNL.0000000000001487) | AAN–AES 循证指南 | 癫痫样 EEG 异常是复发风险信息之一；不应替代病史、影像和个体风险决策。 |
| (Tatum et al., 2018, Clin Neurophysiol) | Tatum WO, Rubboli G, Kaplan PW, et al. (2018). Clinical utility of EEG in diagnosing and monitoring epilepsy in adults. | Clin Neurophysiol 129:1056–1082 | [DOI](https://doi.org/10.1016/j.clinph.2018.01.019) | 临床实践与证据综述 | 讨论成人癫痫诊断和监测中的 EEG 适用范围；判断依赖临床语境。 |
| (Hirsch et al., 2021, J Clin Neurophysiol) | Hirsch LJ, Fong MWK, Leitinger M, et al. (2021). American Clinical Neurophysiology Society's Standardized Critical Care EEG Terminology: 2021 Version. | J Clin Neurophysiol 38:1–29 | [DOI](https://doi.org/10.1097/WNP.0000000000000806) | ACNS 危重症术语标准 | 标准化周期/节律和电发作的描述；术语分类本身不是治疗指令。 |
| (Hernandez-Ronquillo et al., 2023, Neurol Clin Pract) | Hernandez-Ronquillo L, Thorpe L, Feng C, et al. (2023). Diagnostic Accuracy of Ambulatory EEG vs Routine EEG in Patients With First Single Unprovoked Seizure. | Neurol Clin Pract 13:e200160 | [DOI](https://doi.org/10.1212/CPJ.0000000000200160) | 前瞻性检查对照 | 首发非诱发发作患者中动态 EEG 的检出敏感性更高；研究不支持所有人普遍做长程 EEG。 |
| (Beniczky et al., 2025, Epilepsia) | Beniczky S, Trinka E, Wirrell E, et al. (2025). Updated classification of epileptic seizures: Position paper of the International League Against Epilepsy. | Epilepsia 66:1804–1823 | [DOI](https://doi.org/10.1111/epi.18338) | ILAE 发作分类立场文件 | 规范临床发作分类，不是 EEG 采集指南，也不涵盖仅由 EEG 识别的电图事件。 |
| (Wolpaw et al., 2002, Clin Neurophysiol) | Wolpaw JR, Birbaumer N, McFarland DJ, et al. (2002). Brain-computer interfaces for communication and control. | Clin Neurophysiol 113:767–791 | [DOI](https://doi.org/10.1016/S1388-2457\(02\)00057-3) | BCI 基础综述 | 阐明 EEG 可用于交互控制；不是对任意思想或认知内容的直接读取。 |
| (Lotte et al., 2018, J Neural Eng) | Lotte F, Bougrain L, Cichocki A, et al. (2018). A review of classification algorithms for EEG-based brain–computer interfaces: a 10 year update. | J Neural Eng 15:031005 | [DOI](https://doi.org/10.1088/1741-2552/aab2f2) | BCI 算法综述 | 比较分类/解码方法；结果依赖实验协议、跨日漂移和外部验证。 |
| (Ros et al., 2020, Brain) | Ros T, Enriquez-Geppert S, Zotev V, et al. (2020). Consensus on the reporting and experimental design of clinical and cognitive-behavioural neurofeedback studies (CRED-nf checklist). | Brain 143:1674–1685 | [DOI](https://doi.org/10.1093/brain/awaa009) | 神经反馈实验设计共识 | 要求对照、[[TBF-BS/ZH/04_证据与推理轴/研究设计/预注册\|预注册]]、盲法及结局报告；指南不是神经反馈对所有疾病有效的证据。 |

### 文献选取与审核备注

- **来源边界：** 此表是面向一个方法节点的分层关键文献集，不是全领域系统综述或完整的最新研究汇编。以论文正式发表年份为准；DOI 可核验论文身份，但单篇结论仍受实验设计及人群限制。
- **规范性文件与实证证据分别使用：** 2017 年 IFCN 电极标准、2023 年 IFCN–ILAE 常规/睡眠 EEG 标准、2021 年 ACNS 危重症术语和 2025 年 ILAE 临床发作分类的对象并不相同，不能互相替代。

## 库内定位与来源

- 本页正文整页复制自脑科学森林（TBF）页：`forAccess/03_方法与模型轴/神经活动测量/脑电图.md`（2026-12-07，二阶段 1:1 对应替换，蓝图条目 `M-001`）。
- 判定与处置记录见：帮助文档/二阶段⟲重叠核对台账.md。
