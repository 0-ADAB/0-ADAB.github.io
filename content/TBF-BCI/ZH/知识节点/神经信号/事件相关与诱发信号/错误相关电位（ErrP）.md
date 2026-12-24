---
publish: true
type: signal
title: 错误相关电位（ErrP）
description: 区分错误相关负波、正波、反馈及交互错误电位，说明错误监测、观测与分类边界及在线纠错和适应证据。
aliases:
- ErrP
- Error-related potential
- Error-related potentials
- 错误相关 ERP
review_status: needs_review
agent: GPT-6.2
---

# 错误相关电位（ErrP）

> **一句话定义：** 错误相关电位（error-related potential，ErrP）是个体执行错误动作、接收不符合预期的反馈或观察他人／机器发生错误时，从脑电中提取的与事件时间相关的电位变化；在 BCI 中通常指能够表征用户对系统输出评价的复合 ERP，而非固定极性、固定潜伏期的单一成分。(Gehring et al., 1993, Psychol Sci; Ferrez & Millán, 2008, IEEE Trans Biomed Eng; Chavarriaga et al., 2014, Front Neurosci)

## 快速理解

当用户发现自己按错键，或看到计算机执行了与目标不符的动作时，脑电中可能出现特定的短暂变化。对这些变化进行单试次识别，可以使计算机尝试撤销错误指令、请求确认或调整其决策策略。ErrP 是对错误监测与结果评价过程的间接电生理表征，不是客观错误的直接传感器；用户未察觉、系统反馈不明确或其他显著事件出现时，波形和识别结果都可能改变。(Chavarriaga et al., 2014, Front Neurosci; Wessel, 2012, Front Hum Neurosci)

## 信号来源与形成机制

### 行为监测与认知评价

错误监测（performance monitoring）涉及任务目标、预期行为、实际结果及后续调节。Gehring 等在选择反应任务中描述了错误后负向电位及其与纠错行为的联系，并发现强调准确与强调速度会影响响应。这意味着错误相关活动并非仅由外部事件的物理属性决定。(Gehring et al., 1993, Psychol Sci)

内侧额叶、前扣带皮层（anterior cingulate cortex，ACC）等结构被认为参与错误监测。基于强化学习的理论认为，中脑多巴胺系统传递结果相对预期的偏差信息，影响前扣带相关活动；这是对错误相关负波的理论模型，而非 EEG 直接测得的多巴胺变化。实际错误监测还涉及冲突、显著性、任务控制与结果预期等过程，不能从头皮负波唯一确定神经递质机制或某个核团的活动。(Holroyd & Coles, 2002, Psychol Rev; Chavarriaga et al., 2014, Front Neurosci)

### ErrP 的主要类型

| 类型 | 典型时间对齐 | 主要含义与区别 |
| --- | --- | --- |
| 错误相关负波（error-related negativity，ERN／Ne） | 自身错误反应时刻 | 快速负向响应，常见于额中央；与行动监测有关。 |
| 错误正波（error positivity，Pe） | 自身错误反应之后 | 较晚正向电位，常见于中央顶区；与主观错误察觉及评价相关。 |
| 反馈相关负波（feedback-related negativity，FRN） | 结果反馈出现时刻 | 对结果评价及预期偏差敏感；不必等待实际运动发生。 |
| 观察错误相关电位（observation ErrP） | 他人或代理动作中的错误事件 | 监测外部行为，依赖观察者对目标与结果的理解。 |
| 交互错误相关电位（interaction ErrP） | BCI 或其他系统输出／反馈 | 用户观察机器执行不符合意图的指令后出现的复合波形。 |
| 连续执行错误相关电位（execution ErrP） | 连续控制中异常开始或可察觉时刻 | 可由不符合操作者指令的连续轨迹、停止等诱发；对齐可能较不确定。 |

(Chavarriaga et al., 2014, Front Neurosci; Spüler & Niethammer, 2015, Front Hum Neurosci; Wessel, 2012, Front Hum Neurosci)

ErrP 是上述相关表征的广义名称。ERN、Pe 与 FRN 属于按范式及响应特点识别的 ERP 成分，不能将任何错误反馈后的负峰都命名为 ERN，也不能将所有晚期正向峰自动视为 Pe。

### 客观错误、感知错误与错误意识

设 $E$ 为系统客观错误标签，$A$ 为用户主观察觉或评价状态，$\mathbf X$ 为 EEG 特征。错误检测器实际从 $\mathbf X$ 估计标签或感知状态；$E$ 与 $A$ 可能不一致。例如机器执行错误但用户未发现时，客观标签为错却未必产生强 ErrP；无错误但发生意外、罕见或令人困惑的反馈时，仍可能出现与目标特征相似的 ERP。

Wessel 的综述指出，Pe 幅值与错误意识的关系相对一致，ERN 是否受错误意识调制则存在不一致结果。因此，未检出 ERN 不构成用户无意识、未理解或不具备判断能力的充分证据；单个 ErrP 分类结果也不能作为意识诊断。(Wessel, 2012, Front Hum Neurosci)

## 信号特征与表征

### 幅值、时间与空间

ErrP 的直接观测量为头皮电位差，常以 μV 表示。不同实验可能报告原始条件平均、错误减正确的差异波形、指定时段平均幅值或峰值。必须注明参考、基线、成分定义和事件对齐对象。

| 成分或范式 | 时间特征实例 | 限制 |
| --- | --- | --- |
| 自身错误 ERN | 反应后约 50–100 ms 的负峰 | 常见范式中的描述，不是反馈锁定响应的固定时刻。 |
| Pe | 错误反应之后约 200–500 ms 的正向变化 | 早晚成分及任务差异可能影响其与错误意识的关系。 |
| 交互 ErrP | Ferrez 与 Millán 研究中反馈后约 200 ms 正向、250 ms 负向、320 ms 正向及 450 ms 较宽负向变化 | 特定离散交互条件的成分时程，不作为所有 ErrP 的统一波形模板。 |

(Ferrez & Millán, 2008, IEEE Trans Biomed Eng; Spüler & Niethammer, 2015, Front Hum Neurosci; Wessel, 2012, Front Hum Neurosci; Xavier Fidêncio et al., 2022, Front Hum Neurosci)

额中央的 FCz、Cz 等位置常用于交互 ErrP 观测，Pe 可能表现为较后部拓扑。不同范式的最大响应位置并不统一。头皮分布是经体积传导与参考形成的传感器表征，不能直接鉴定 ACC 或其他脑区为唯一来源。

### 时域差异及特征提取

设 $v_{k,i}(t)$ 为通道 $k$ 的第 $i$ 次事件对齐电压，$B$ 为指定事件前参考窗，则

$$
x_{k,i}(t)=v_{k,i}(t)-\frac{1}{|B|}\int_Bv_{k,i}(u)du.
$$

在错误与正确条件下分别求平均 $\bar x_{k,E}$ 与 $\bar x_{k,C}$，差异波形为

$$
d_k(t)=\bar x_{k,E}(t)-\bar x_{k,C}(t).
$$

$d_k$ 与原始电压单位一致。此为条件比较表征，而不是每次错误中真实存在的独立生理成分。差异可能同时包含错误评价、刺激外观、罕见性及注意变化。若错误和正确反馈的颜色、形状或运动轨迹不同，需要额外控制以区分认知监测和物理刺激差异。

对指定时段 $W$ 可计算 $A_k=|W|^{-1}\int_W x_{k,i}(t)dt$，也可使用多通道时域样本、分段均值、空间滤波与谱特征。Spüler 与 Niethammer 在连续游戏反馈中发现，两类错误的波形及频谱不同，其分析主要涉及 δ（1–4 Hz）与 θ（5–7 Hz）活动。这是特定任务中的频谱结果，不意味着 ErrP 可通过固定低频功率直接定义。(Spüler & Niethammer, 2015, Front Hum Neurosci)

### 事件对齐与潜伏期

离散反馈的时间戳相对明确；连续控制的偏差可能逐渐积累，系统记录的异常起始时刻不一定等于用户察觉错误的时刻。若每个试次的真实认知反应相对系统事件存在不同延迟，平均波形可能减弱或展宽。由此不能把连续条件下的弱平均响应自动解释为不存在错误监测过程。

应分别记录系统指令时刻、执行异常开始、实际可见反馈时刻、用户察觉的辅助指标（若可测）、检测器输出和纠错执行时刻。这些时点的差异决定生理潜伏期、算法延迟和应用反馈延迟的解释。

## 观测条件与干扰因素

| 因素 | 对信号及识别的影响 |
| --- | --- |
| 错误概率和结果预期 | 改变错误显著性和响应，训练时人为高错误率不一定代表实际使用。 |
| 注意、疲劳、任务投入 | 影响真实错误监测活动；不是单纯记录噪声。 |
| 反馈形式及刺激差异 | 正误反馈的视觉、听觉或运动属性可能不同，产生其他 ERP。 |
| 用户真实动作及纠错反应 | 运动相关电位、肌电、眼电可能与错误条件共同出现。 |
| 事件时间戳、知觉延迟 | 导致对齐抖动及波形叠加；连续错误尤需注意。 |
| 滤波、参考及基线 | 改变低频响应、极性和潜伏期；非因果预处理可能造成离线性能高估。 |
| 类别比例及跨时段变化 | 错误类样本较少，分类阈值和概率校准可失效。 |
| 重复错误及机器学习 | 用户可能适应反馈、改变预期，训练分布与闭环部署分布不一致。 |

(Chavarriaga et al., 2014, Front Neurosci; Spüler & Niethammer, 2015, Front Hum Neurosci; Lopes-Dias et al., 2019, Sci Rep)

应报告任务、错误生成机制、客观标签及主观错误判断的取得方式、刺激比例、采样、参考、分析窗、试次剔除及独立测试划分。对于重复会话，测试数据必须独立于校准和阈值选择。系统随机注入错误可以控制客观错误时刻，但也可能使用户预期及错误频率与自然 BCI 操作不同。

## 与脑机接口的关系

### 作为辅助反馈输入，而非主要命令信号

ErrP 通常与产生原始指令的主 BCI 联合使用：主解码器选择目标，系统输出可观察的反馈，ErrP 解码器估计用户是否认为输出有误。后续可以采用撤销、重新选择、请求确认、拒识或更新策略等操作。ErrP 单独通常不提供正确候选的身份，检测到错误不意味着知道用户真正想选择哪个目标。(Chavarriaga et al., 2014, Front Neurosci)

这类机制可属于被动 BCI（passive BCI）或混合 BCI。用户不必主动学习产生特定波形，但仍需要理解任务并有足够的注意投入。被动描述信号获取方式，不意味着用户对交互没有主动参与。

### 二分类性能与实际纠错收益

定义 $TP,FP,TN,FN$ 分别为真阳性、假阳性、真阴性及假阴性计数，错误类为阳性：

$$
TPR=\frac{TP}{TP+FN},\quad TNR=\frac{TN}{TN+FP},
\quad BA=\frac{TPR+TNR}{2}.
$$

$BA$ 为平衡准确率（balanced accuracy）。若实际错误先验为 $\pi=P(E)$，同样的 TPR、TNR 可以对应不同的阳性预测值：

$$
PPV=\frac{\pi\,TPR}{\pi\,TPR+(1-\pi)(1-TNR)}.
$$

上述关系由条件概率定义得到，指标为无量纲比例。示例（非实验数据）：若错误率 10%、TPR 80%、TNR 90%，则 $PPV=0.08/(0.08+0.09)\approx47.1\%$。即使平衡准确率为 85%，被检测为错误的事件仍可能有超过半数为假阳性。

以一种简化的自动撤销规则为例：撤销正确指令的代价为 $C_{\mathrm{FP}}>0$，成功撤销错误相对于不处理的获益为 $B_{\mathrm{TP}}>0$。忽略确认时间、重新尝试及其他后果，单位选择的期望净获益为

$$
U=\pi\,TPR\,B_{\mathrm{TP}}-(1-\pi)(1-TNR)C_{\mathrm{FP}}.
$$

此为基于明确假设的决策分析示例，不是任何已发表系统的实测性能。实际部署需计入撤销是否可逆、纠错成功率、任务安全和时间成本。检测器准确率高并不能单独保证系统收益为正。

### 同步与异步在线检测

同步模式可以在已知反馈后截取固定时间窗；异步模式在连续 EEG 中滑动分析，并处理无错误状态。异步评价应说明检测窗口、事件匹配规则、允许的提前／滞后时间、重复检测合并和误触发统计。每个分析窗的假阳性率不等于每分钟误报数，因为相邻窗常重叠、检测结果相关。

Ferrez 与 Millán 2008 年的模拟 BCI 研究报告单试次正确反馈及错误反馈识别率分别为 83.5% 和 79.2%，分类器使用最长早于测试三个月的数据建立。该结果支持在其离散反馈任务中的跨时间识别，非连续异步误触发性能。(Ferrez & Millán, 2008, IEEE Trans Biomed Eng)

Lopes-Dias 等 2019 年在 15 名参与者用右手连续控制机械臂的任务中，在线异步检测平均 TPR 为 70%、TNR 为 86.8%；错误检测后可以恢复用户对机械臂的控制。此为真实在线纠错环节，但主控制来自手部操作，不是全部由神经信号驱动，且非瘫痪患者康复疗效研究。(Lopes-Dias et al., 2019, Sci Rep)

### 自适应与强化学习

ErrP 还可用作对代理动作的含噪评价信号，为自适应或强化学习（reinforcement learning，RL）提供反馈。若以检测到 ErrP 表示负反馈，需要考虑用户评价不一定等于客观奖励、检测噪声可能导致错误更新、不同动作的评价概率可能不同。应分别检验神经反馈分类、学习算法的行为改善及与无 ErrP 对照的增益；不能将理论上的奖励预测误差机制等同于直接取得一个真实 RL 奖励变量。(Holroyd & Coles, 2002, Psychol Rev; Xavier Fidêncio et al., 2022, Front Hum Neurosci)

Spüler 等在健康参与者及严重运动障碍者的 P300 BCI 中研究在线 ErrP 纠错，支持在特定应用中提升性能的可能性。这不保证所有 ErrP 系统能够提高净速度，更不证明错误检测已成为普适的自主安全机制。(Spüler et al., 2012, Clin Neurophysiol)

## 关键研究与证据

| 研究 | 对象及条件 | 主要结果与边界 |
| --- | --- | --- |
| (Gehring et al., 1993, Psychol Sci) | 人体选择反应及速度－准确性要求变化 | 经典 ERN 与行为监测证据，非机器交互试验。 |
| (Holroyd & Coles, 2002, Psychol Rev) | 错误监测及强化学习理论综合 | 提出多巴胺－前扣带模型，不是直接测量递质。 |
| (Ferrez & Millán, 2008, IEEE Trans Biomed Eng) | 模拟 BCI，离散正确／错误反馈，跨时间分类 | 两类识别率分别 83.5% 和 79.2%；非连续异步控制。 |
| (Wessel, 2012, Front Hum Neurosci) | ERN、Pe 与错误意识研究综述 | ERN 与意识关系不一致，Pe 相对较一致；不可作为个体意识诊断。 |
| (Spüler et al., 2012, Clin Neurophysiol) | 健康人及严重运动障碍人群的 P300 BCI | 在线错误反馈用于改善性能；具体增益依赖系统与任务。 |
| (Spüler & Niethammer, 2015, Front Hum Neurosci) | 连续视频游戏反馈，两种错误条件 | 错误类型可改变波形、时程和频谱。 |
| (Lopes-Dias et al., 2019, Sci Rep) | 15 人手动控制机器人，在线异步 ErrP | 平均 TPR 70%、TNR 86.8%；不是全神经控制或临床疗效验证。 |

## 适用限制与解释边界

- ErrP 是多成分、任务相关电位，不是通用客观错误传感器，也不能单独测量错误意识。
- ERN、FRN、Pe 与交互 ErrP 的时间基准和生理解释不同，不能直接共用固定模板。
- 错误差异可能来自结果显著性、物理反馈或伴随动作；需独立验证目标脑源。
- 错误类识别率不等于阳性预测值，离线窗分类不等于连续误报率，分类准确率不等于纠错净获益。
- BCI 辅助纠错、代理学习及患者功能获益是不同验证层次，未检出错误相关电位也不能推断患者缺乏意图或理解。

(Chavarriaga et al., 2014, Front Neurosci; Wessel, 2012, Front Hum Neurosci; Lopes-Dias et al., 2019, Sci Rep)

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| Gehring et al., 1993, Psychol Sci | Gehring、Goss、Coles、Meyer、Donchin（1993）. A Neural System for Error Detection and Compensation. | Psychol Sci 4:385–390 | https://doi.org/10.1111/j.1467-9280.1993.tb00586.x | 原始研究 | 出版商及学会摘要；错误监测、速度准确要求。 |
| Holroyd & Coles, 2002, Psychol Rev | Holroyd & Coles（2002）. The neural basis of human error processing: reinforcement learning, dopamine, and the error-related negativity. | Psychol Rev 109:679–709 | https://pubmed.ncbi.nlm.nih.gov/12374324/ | 理论研究 | PubMed 摘要；多巴胺与 ACC 错误监测模型，不作确定机制证据。 |
| Ferrez & Millán, 2008, IEEE Trans Biomed Eng | Ferrez & Millán（2008）. Error-related EEG potentials generated during simulated brain-computer interaction. | IEEE Trans Biomed Eng 55:923–929 | https://doi.org/10.1109/TBME.2007.908083 | 原始研究 | 实际访问 PubMed 摘要；分类率和时间跨度；波形时程经后续研究正文摘录核对。 |
| Chavarriaga et al., 2014, Front Neurosci | Chavarriaga、Sobolewski、Millán（2014）. Errare machinale est: the use of error-related potentials in brain-machine interfaces. | Front Neurosci 8:208 | https://doi.org/10.3389/fnins.2014.00208 | 综述 | 实际访问期刊正文有关神经机制、混合 BCI 及纠错应用章节。 |
| Wessel, 2012, Front Hum Neurosci | Wessel（2012）. Error awareness and the error-related negativity: evaluating the first decade of evidence. | Front Hum Neurosci 6:88 | https://doi.org/10.3389/fnhum.2012.00088 | 综述 | PubMed 摘要及期刊正文索引摘录；ERN 与 Pe 的错误意识证据差异。 |
| Spüler & Niethammer, 2015, Front Hum Neurosci | Spüler & Niethammer（2015）. Error-related potentials during continuous feedback: using EEG to detect errors of different type and severity. | Front Hum Neurosci 9:155 | https://doi.org/10.3389/fnhum.2015.00155 | 原始研究 | 期刊正文索引摘录；连续反馈、两类错误与频谱、ERN 及交互 ErrP 时程。 |
| Xavier Fidêncio et al., 2022, Front Hum Neurosci | Xavier Fidêncio 等（2022）. Error-Related Potentials in Reinforcement Learning-Based Brain-Machine Interfaces. | Front Hum Neurosci 16:806517 | https://doi.org/10.3389/fnhum.2022.806517 | 综述 | 实际访问期刊正文及范式比较表；Pe 时间、ErrP 类型及强化学习应用。 |
| Lopes-Dias et al., 2019, Sci Rep | Lopes-Dias、Sburlea、Müller-Putz（2019）. Online asynchronous decoding of error-related potentials during the continuous control of a robot. | Sci Rep 9 | https://doi.org/10.1038/s41598-019-54109-x | 原始研究 | 机构出版记录完整摘要、PubMed 与期刊索引；15 人、TPR/TNR 及恢复控制；全文入口受限。 |
| Spüler et al., 2012, Clin Neurophysiol | Spüler 等（2012）. Online use of error-related potentials in healthy users and people with severe motor impairment increases performance of a P300-BCI. | Clin Neurophysiol | https://pubmed.ncbi.nlm.nih.gov/22244309/ | 原始研究 | PubMed 书目及 Chavarriaga 综述的结果讨论；未取得原始全文，不补写性能数据。 |
