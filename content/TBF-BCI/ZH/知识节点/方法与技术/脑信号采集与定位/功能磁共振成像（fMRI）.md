---
publish: true
type: method
title: "功能磁共振成像（fMRI）"
description: "基于 BOLD 对比的离线高空间分辨率成像，用于脑区定位与解码可行性标定，受血流动力学延迟限制难入在线闭环。"
aliases: [功能磁共振成像]
review_status: needs_review
agent: DeepSeek-V4.1-Flash
source: "复制自脑科学森林：forAccess/03_方法与模型轴/神经活动测量/功能磁共振成像.md（2026-12-07，二阶段 1:1 对应替换，蓝图条目 M-008）"
---

# 功能磁共振成像（fMRI）

> **一句话介绍：** 在 BCI 系统里，fMRI 属于离线的高空间分辨率成像通路——受采样尺度与血流动力学延迟限制，它难以进入毫秒级在线闭环，主要承担脑区定位、解码可行性与空间先验的标定。该技术通过重复采集脑部磁共振信号，主要利用血氧水平依赖（blood-oxygen-level-dependent，BOLD）对比，观察不同任务或静息状态下与神经活动相关的血流和血氧变化，而非直接记录单个神经元的放电。(Ogawa et al., 1990, PNAS; Kwong et al., 1992, PNAS; Logothetis et al., 2001, Nature)

## 快速理解

在 BCI 的模态选型表里，常规 BOLD-fMRI 对应的是**离线、高空间分辨率的标定与可行性验证环节，而不是实时控制通道**；它能支撑需要毫米级脑区定位或空间解码的任务设计，代价是秒级采样与数秒级血流动力学滞后。可以把常规 BOLD-fMRI 理解为一种**以血液反应观察脑功能的间接“动态地图”**：实验者在受试者完成视觉、运动、记忆、语言等任务，或在清醒静息时，连续获取全脑或部分脑区的图像；再分析各位置的信号怎样随时间变化。它在不植入电极的条件下，为人类大范围脑功能研究提供了重要工具。(Kwong et al., 1992, PNAS; Bandettini et al., 1992, Magn Reson Med)

**从 BCI 的评价视角看，这条核心因果链需分层理解：**

1. 神经群体活动及代谢需求发生变化；
2. 神经元、胶质细胞、血管细胞等共同参与神经血管耦合，改变局部血流、血容量和氧代谢；
3. 去氧血红蛋白比例改变磁场局部不均匀性，形成磁共振对比变化；
4. 采集程序把信号转换为体素（voxel）时间序列；
5. 研究者利用任务设计、统计模型和预处理假设推断脑功能相关模式。(Logothetis et al., 2001, Nature; Buxton et al., 2004, Neuroimage; Hillman, 2014, Annu Rev Neurosci)

**在 BCI 的范式选型中需对照的常见范式：**

- **任务态 fMRI（task-fMRI）**：在 BCI 设计里承担“目标脑区与可解码条件是否成立”的验证，比较目标任务与匹配的控制条件，定位与特定实验操纵相关的信号差异；比较对象不是抽象的“脑在工作／不工作”。(Friston et al., 1994, Hum Brain Mapp)
- **[[TBF-BS/ZH/02_研究对象与尺度轴/全脑状态与生理过程/静息态|静息态]] fMRI（rs-fMRI）**：为 BCI 提供无任务的空间先验与网络基线，分析没有明确外部任务时的自发信号协变；常用于构建功能连接矩阵及网络分区。(Biswal et al., 1995, Magn Reson Med; Yeo et al., 2011, J Neurophysiol)
- **自然情境 fMRI**：在设计评价中用于检验范式生态效度，使用电影等连续复杂刺激，比较不同被试或脑区的时间序列响应；其生态真实性提高，但刺激事件高度相关，机制解释仍需补充实验。(Hasson et al., 2004, Science)

## 原理与操作流程

在 BCI 的换能链路上，fMRI 的每一环都要折算成可用性代价：神经活动到 BOLD 的转换带来数秒滞后，体素化决定解码的空间粒度，统计建模则决定离线结论能否被当作在线设计依据。以下按环节拆开。

### 1. 测量对象与信号来源

在 BCI 的信号来源分类里，这一小节界定的是“解码器拿到的到底是什么量”：若把 BOLD 误当作放电读数，后续特征与阈值都会被系统性误设。

在 BCI 的解码链路上，这一条决定了输入特征的性质与可达精度上限。\*\*BOLD-fMRI 的直接观测对象是磁共振图像信号，而不是动作电位。\*_去氧血红蛋白具有磁敏感性；在常见梯度回波 EPI 序列中，局部氧合、血流及血容量改变会影响 T2_ 加权信号。任务期间的正向 BOLD 变化在许多场景下与血流增幅超过耗氧变化有关，但信号幅度与神经活动强度不存在跨脑区、跨个体通用的简单比例关系。(Ogawa et al., 1990, PNAS; Buxton et al., 2004, Neuroimage; Hillman, 2014, Annu Rev Neurosci)

对 BCI 的解码特征而言，这一条意味着不能用单神经元放电的物理模型去解释或外推成像读数。\*\*神经血管耦合不是单一细胞作用。\*\*神经元、[[TBF-BS/ZH/02_研究对象与尺度轴/细胞类型/星形胶质细胞|星形胶质细胞]]、周细胞、内皮细胞与血管平滑肌等可能在不同时间、脑区和实验条件下发挥作用；机制的相对权重仍有争议。(Hillman, 2014, Annu Rev Neurosci)

从 BCI 的可用信号看，这一条把 fMRI 定位为群体活动的间接读数，而不是脉冲级的控制指令来源。电生理与 fMRI 同步研究支持 BOLD 与局部群体活动、尤其局部场电位有重要联系，但不意味着它是单神经元脉冲频率的直接读数；在猴初级视觉皮层，某些负 BOLD 反应与局部神经活动下降相关，但也不能据此把所有负 BOLD 都等同于“神经抑制”。(Logothetis et al., 2001, Nature; Shmuel et al., 2006, Nat Neurosci)

在 BCI 的时序设计上，这一条是解码延迟与试次间隔约束的直接来源。实验中常使用**血流动力学反应函数（hemodynamic response function，HRF）**，将实验事件与较迟缓的 BOLD 时间响应联系起来。标准 HRF 是一种近似：不同脑区、个体、年龄和病理状态可能存在幅度或时延差异，进而影响事件相关分析结果。(Handwerker et al., 2004, Neuroimage; Lindquist et al., 2009, Neuroimage; Tsvetanov et al., 2021, Philos Trans R Soc B)

对 BCI 的模态选型而言，这一条说明“fMRI”不是单一信号源，不同序列给出不同性质的可解码量。除 BOLD 外，\*\*动脉自旋标记（ASL）\*\*可基于动脉血水磁标记估计脑血流；结合 BOLD、血流测量及生理校准的设计还可以在模型假设下估计氧代谢相关量。它们是互补测量，不能把“所有 fMRI”简化成“只有 BOLD”。(Detre et al., 1992, Magn Reson Med; Davis et al., 1998, PNAS)

### 2. 从问题到结果的常见研究流程

对 BCI 项目而言，这套流程对应“标定数据的生产规范”：每一步的取舍都会固化为后续解码器可用的信息量与可复用性，因此下面的七步既是研究流程，也是交付前的检查顺序。

1. **界定可检验问题与比较条件。** 明确主要假设、目标脑区／网络、行为指标、需要控制的感官、运动和任务难度差异；选择组块设计、事件相关设计或静息态设计。事件相关 fMRI 可以估计单试次类别的平均响应，但仍受 HRF 模型制约。(Dale & Buckner, 1997, Hum Brain Mapp; Lindquist et al., 2009, Neuroimage)
2. **设计受试者与 MRI 安全方案。** 按机构规定筛查植入器械、金属、耐受性和安全风险；记录年龄、用药、睡眠、任务表现、头动风险、扫描前状态等潜在混杂。病例或高龄比较还需要评估血管反应差异。(Liu, 2013, Neuroimage; Tsvetanov et al., 2021, Philos Trans R Soc B)
3. **采集结构与功能图像。** 通常采集 T1 加权结构像、T2\* 加权功能 EPI；根据条件采集用于磁敏感畸变校正的场图或反向相位编码图像，并尽可能记录呼吸与脉搏。记录 TR、TE、体素大小、切片顺序、相位编码方向、扫描仪与线圈、运行次数、时长及加速／多回波参数。(Chang & Glover, 2009, Neuroimage; Kundu et al., 2012, Neuroimage; Nichols et al., 2017, Nat Neurosci)
4. **预处理（preprocessing）。** 按序列特点进行头动估计与校正、畸变校正、结构／功能配准、脑组织提取、必要的时间校正、标准空间或皮层表面对齐，并说明是否平滑、去趋势、滤波和噪声回归。自动流程可以提高一致性，但不能替代逐例检查。(Esteban et al., 2019, Nat Methods)
5. **质量控制（QC）。** 检查全脑覆盖、EPI 信号缺失、配准误差、帧间位移（FD）、DVARS、时间信噪比、异常时间点及任务依从性；事先定义排除、删帧或稳健性处理规则，汇报各组头动与排除情况。(Power et al., 2012, Neuroimage; Nichols et al., 2017, Nat Neurosci)
6. **建立统计模型。** 任务态常将事件时间序列与 HRF 卷积，利用一般线性模型（GLM）估计条件效应及对比；静息态常分析相关性、独立成分或网络结构；多变量模式分析则把预设训练／测试流程用于解码。需控制时序自相关、多重比较、ROI 选择偏差和交叉验证信息泄漏。(Friston et al., 1994, Hum Brain Mapp; Kriegeskorte et al., 2009, Nat Neurosci; Eklund et al., 2016, PNAS)
7. **独立验证并报告。** 共享可行范围内的数据、任务脚本、分析代码、预处理版本、质量指标、效应量、阈值、置信区间和阴性发现；可采用 BIDS 组织数据，结合复测、跨队列和不同处理选择开展敏感性分析。(Gorgolewski et al., 2016, Sci Data; Nichols et al., 2017, Nat Neurosci; Poldrack et al., 2017, Nat Rev Neurosci)

### 3. 从结果到解释的四层证据

对 BCI 评价而言，这四层决定一条 fMRI 结论能被写进设计文档的哪一栏：信号层只够说明特征来源，功能层才谈得上解码依据，机制层才涉及调控或因果主张。

| 层次 | 直接得到或额外需要什么 | 应避免的跳跃 |
| --- | --- | --- |
| **信号层** | 体素 BOLD 时间序列和局部信号变化 | 将信号直接称为放电、兴奋或抑制 |
| **统计层** | 预先规定的任务对比、连接指标及其误差模型 | 将显著性等同于强效应、普遍效应 |
| **功能层** | 与行为、刺激条件、个体特征的重复关联 | 凭单个脑区激活反推某种心理状态 |
| **机制／因果层** | 进一步的电生理、刺激、病灶、纵向干预或可信机制模型 | 将功能连接解释成定向因果通路 |

这些层次的推断有效性分别受信号生理、实验设计和统计选择影响。(Poldrack, 2006, Trends Cogn Sci; Kriegeskorte et al., 2009, Nat Neurosci; Hillman, 2014, Annu Rev Neurosci)

## 能回答什么，不能回答什么？

这一节决定 fMRI 能在 BCI 项目里承担哪一类设计决策、以及哪些结论一旦被搬进解码器或控制回路就会越界；下表把常见的神经科学问题逐一映射到可支持的 BCI 用途与其失效边界。

| 研究问题 | fMRI 可以提供的证据 | 不足以直接推出什么 |
| --- | --- | --- |
| **某任务影响了哪些脑区？** | 在明确比较条件下，定位与任务操纵相关的 BOLD 差异。(Kwong et al., 1992, PNAS) | 某个脑区独自“负责”整个复杂功能，或对该行为具有必要性。 |
| **不同脑区是否一起波动？** | 测得 BOLD 时间序列的相关／协变，以及群体层面的网络图谱。(Biswal et al., 1995, Magn Reson Med; Yeo et al., 2011, J Neurophysiol) | 存在直接轴突连接、单向信息传输或真实的因果效应。 |
| **哪些信息可从脑活动模式区分？** | 经独立验证的模式分类、编码或预测；视觉对象研究提供经典例证。(Haxby et al., 2001, Science) | 无条件“读心”、单一脑区与单一心理表征的一一对应。 |
| **不同个体的网络是否一致？** | 通过重复、足够时长的个体化扫描评估网络拓扑及可重复的个体差异。(Gordon et al., 2017, Neuron; Finn et al., 2015, Nat Neurosci) | 一次短扫描就能稳定诊断个体的神经精神状态。 |
| **为什么患者组 BOLD 有差异？** | 提出关于任务反应、网络协变及血管状态变化的候选解释。(Liu, 2013, Neuroimage) | 若未排除血管、药物、行为、运动等混杂，就证明神经元活动发生特定变化。 |
| **术前哪里可能涉及语言功能？** | 在合适任务与质控条件下，为临床团队提供辅助功能定位。(Voets et al., 2025, Apert Neuro) | 把 fMRI 激活边界直接视为外科切除的绝对安全边界。 |

**在 BCI 的可行性论证里需盯住三个重点边界：**

在 BCI 的可行性论证里，这三条是判断“某条 fMRI 证据能否支撑解码或控制主张”的否决线。

- **相关≠因果。** 静息功能连接是信号统计依赖关系；共享输入、共同生理波动、预处理选择都可改变连接矩阵。(Murphy et al., 2009, Neuroimage; Saad et al., 2012, Brain Connect)
- **“反向推断”须有选择性证据。** 观察到区域 A 活动增加，不能仅凭其常在任务 B 中出现就证明受试者正在经历过程 B。(Poldrack, 2006, Trends Cogn Sci)
- **“未显著”不等于“没有功能”。** 统计功效不足、任务执行失败、血管反应受损、磁敏感伪迹或分析选择均可能造成假阴性；临床术前尤其应作谨慎解释。(Eklund et al., 2016, PNAS; Voets et al., 2025, Apert Neuro)

## 空间、时间尺度与适用对象

在 BCI 系统里，这一节直接决定范式上限：空间尺度约束电极式与成像式方案的可选脑区，时间尺度约束在线控制能否成立，适用对象则约束被试范围与校准成本；这些数字都不能脱离被试类型、记录条件（离线/在线/闭环）与任务类型单独引用。

### 空间和时间分辨率

- **空间尺度：** 就解码粒度而言，常规人类全脑 BOLD-fMRI 可采用毫米量级体素（健康成人被试、离线任务态采集、区组或事件相关设计下的典型报告值），实际尺寸取决于扫描场强、信噪比、序列和研究目的。单个体素容纳大量细胞、血管与组织成分；血管走向、部分容积效应及空间平滑使“体素位置”不等于神经信号的精确起点。(Ogawa et al., 1990, PNAS; Hillman, 2014, Annu Rev Neurosci)
- **采样尺度：** 功能图像按重复时间 TR 周期性采集，可达到秒级或更快的采样（健康成人、离线采集、任务态或静息态条件下），但**采样更快并不会消除较慢的神经血管响应**。BOLD 不适合直接分辨毫秒级脉冲先后顺序。(Buxton et al., 2004, Neuroimage; Handwerker et al., 2004, Neuroimage)
- **空间覆盖与灵敏度之间存在权衡：** 高分辨率、短 TR、全脑覆盖、抗畸变能力、信噪比及采集时长不能在任意设备上同时最大化；报告参数比给“fMRI 有固定分辨率”的数字更准确。(Nichols et al., 2017, Nat Neurosci)

### 适用对象与条件

**优势：** 从 BCI 的被试准入看，无需植入电极即可观察广范围脑区、深部结构及大尺度功能网络；适用于人类认知任务、自发活动研究、部分纵向设计和经过审慎验证的临床术前功能定位。(Yeo et al., 2011, J Neurophysiol; Voets et al., 2025, Apert Neuro)

**主要限制：** 对 BCI 而言这些限制直接转化为可招募被试范围与可用性成本：磁共振禁忌证、扫描环境噪声及空间约束、头动与任务依从性、信号丢失和几何畸变、血管差异、计算与采集成本，以及难以直接研究单细胞活动。对于严重病变、儿童、老年人或不能稳定执行任务的参与者，结果可靠性尤其依赖研究设计和生理质控。(Tsvetanov et al., 2021, Philos Trans R Soc B; Voets et al., 2025, Apert Neuro)

**时长与样本量必须针对问题设计：** 在 BCI 的标定成本核算里，个体功能网络的高精度定位通常受益于较多数据；脑—行为个体差异预测则还强烈依赖样本量与扫描时长的联合分配。任何单一的“最低分钟数／最少样本数”都不能跨任务、信号指标与模型直接套用。(Gordon et al., 2017, Neuron; Marek et al., 2022, Nature; Ooi et al., 2025, Nature; Sadil & Lindquist, 2026, Imaging Neurosci)

## 质量控制与典型伪迹

在 BCI 的评价口径下，这一节的伪迹清单不是实验室洁癖，而是离线标定结论能否迁移到在线解码的准入条件：头动与生理噪声决定校准是否失效，血管反应差异决定被试间模型能否共用，样本与信度问题则决定解码器性能估计是否可信。

### 常见问题、识别线索及处理原则

下表按“问题—影响与识别—核查及处理原则”列出在 fMRI 标定阶段会直接污染解码特征或组间比较的典型来源。

| 问题 | 影响与识别 | 核查及处理原则 |
| --- | --- | --- |
| **头动和组间运动差异** | 造成瞬时信号变化、长短程连接偏差；组间运动分布不等会混淆脑—行为关系。(Power et al., 2012, Neuroimage) | 报告 FD、DVARS、运动分布和删帧比例；比较多种处理选择；不能仅靠回归六个运动参数便宣称消除伪迹；ICA-AROMA 等独立成分策略也需在具体数据上验证。(Satterthwaite et al., 2013, Neuroimage; Pruim et al., 2015, Neuroimage) |
| **心跳、呼吸、CO₂ 波动** | 非神经来源波动可形成空间上相关的 BOLD 变化。(Chang & Glover, 2009, Neuroimage; Birn, 2012, Neuroimage) | 能采集时记录呼吸／心动；评估生理回归、场景特定控制和神经信号可能被一并去除的风险。 |
| **磁敏感畸变与信号脱落** | 额眶、颞底等区域易发生 EPI 几何扭曲或信号丢失；“没有激活”可能源于覆盖或采集问题。 | 查看原始 EPI、场图或反向相位编码校正效果、配准和感兴趣区覆盖；报告无法解释的区域。(Esteban et al., 2019, Nat Methods; Voets et al., 2025, Apert Neuro) |
| **神经血管耦合和血管反应差异** | 年龄、疾病或生理状态改变信号增益及 HRF，形成假性组差。(Liu, 2013, Neuroimage; Tsvetanov et al., 2021, Philos Trans R Soc B) | 考虑血管反应性（CVR）、ASL 或其他生理协变量；例如屏气范式的解释取决于实际执行。(Bright & Murphy, 2013, Neuroimage) |
| **全局信号回归（GSR）** | 改变相关矩阵及负相关模式，有时亦影响组间差异。(Murphy et al., 2009, Neuroimage; Saad et al., 2012, Brain Connect) | 显式报告 GSR／非 GSR 分析；根据问题评估敏感性，不预设一种选择总是正确。 |
| **HRF 设定偏差** | 不同脑区和人群的时延／幅度不同，固定 HRF 可能错估效应。(Handwerker et al., 2004, Neuroimage) | 视设计选择 HRF 扩展、导数或更灵活建模，并控制多重参数推断。(Lindquist et al., 2009, Neuroimage) |
| **多重比较／错误簇推断** | 大量体素统计增加假阳性风险；某些参数簇方法曾显示错误率膨胀。(Eklund et al., 2016, PNAS) | 报告阈值、校正范围和误差控制方式；适用时使用置换等方法，不把未校正图当确证。 |
| **ROI 循环分析和机器学习泄漏** | 同数据“先选显著区，再报告效应”可能高估结果。(Kriegeskorte et al., 2009, Nat Neurosci) | 预先定义或独立定位 ROI；训练、调参、特征选择须嵌套在交叉验证内，设外部测试集。 |
| **预处理与软件版本差异** | 配准、滤波、平滑与噪声处理选择可导致结果漂移。 | 保存 BIDS 元数据、脚本和软件版本；审阅每个受试者 QC 报告，评估替代管线。(Gorgolewski et al., 2016, Sci Data; Esteban et al., 2019, Nat Methods) |
| **样本过小／任务测量信度不足** | 研究结论可能难以复现；群体激活、个体排名与全脑预测对样本需求不同。(Turner et al., 2018, Commun Biol; Elliott et al., 2020, Psychol Sci) | 按预期效应、测量类型、扫描时长和验证策略进行设计；避免把 BWAS 的样本要求强加给一切实验。(Marek et al., 2022, Nature; Sadil & Lindquist, 2026, Imaging Neurosci) |

### 可重复性：区分四件不同的事

对 BCI 而言，可重复性决定了“在别人数据上成立的解码结论能否成为可交付的系统性能”，因此需要把四件常被混为一谈的事拆开分别评价。

1. **采集／测量信度**：同一个人的相同量测，跨会话是否稳定？例如常用任务 fMRI 个体差异指标的平均重测信度在综合研究中并不理想；这不代表群体任务平均激活毫无可重复性。(Elliott et al., 2020, Psychol Sci)
2. **统计结果可复现**：另一团队在相同数据与代码下是否得到同样结果？多团队平行分析揭示分析策略本身会产生显著异质性。(Botvinik-Nezer et al., 2020, Nature)
3. **独立样本可重复**：另一批样本能否稳定发现相近效应？小样本任务研究和全脑关联研究应分别评估功效与效应大小。(Turner et al., 2018, Commun Biol; Marek et al., 2022, Nature)
4. **跨条件可迁移**：能否迁移到新设备、年龄群、任务、群体或临床环境？充分扫描时长可提高某些个体网络和预测指标的稳定性，但不能自动解决域外泛化。(Gordon et al., 2017, Neuron; Ooi et al., 2025, Nature)

在 BCI 的样本量预算与可行性评估里，这一条限定了“多少被试才够支持个体级解码器”的可引用口径。**新近方法学的限定：** 2022 年大样本研究指出许多小效应脑—行为全脑关联需要大量参与者；2026 年针对任务 fMRI 多类分析的重抽样研究则指出，一些群体激活定位问题可在较小样本中保持一定可靠度，**但稳定的个体预测通常需要更大数据集**。两者问题不同，不构成直接矛盾，也都不能直接给出通用样本量门槛。(Marek et al., 2022, Nature; Sadil & Lindquist, 2026, Imaging Neurosci)

### 提交前最小 QC 清单

以下清单可作为 fMRI 标定数据交付 BCI 解码流程前的准入检查，逐项对应上文的伪迹与可重复性风险。

- [ ] 任务与对比、终点指标、预处理和多重比较方法已经报告
- [ ] 扫描序列、TR、TE、体素大小、时长、场图／反向编码和软件版本可追溯
- [ ] 原始 EPI 质量、信号缺失、配准误差、FD 和 DVARS 已逐例复查
- [ ] 各组头动与缺失数据经过描述，排除标准已交代
- [ ] 静息分析说明滤波、去噪、GSR、时间长度及敏感性结果
- [ ] ROI 不循环选择；交叉验证防止受试者／会话及特征选择泄漏
- [ ] 结果包含效应量、估计不确定性、阴性发现及模型局限
- [ ] 临床或个体化解释已经进行适用范围审查

## 代表性实验或应用

这一节按证据来源分层，供 BCI 设计者判断哪些结论来自健康被试的离线成像、哪些来自患者或猴实验，从而决定其可外推的边界。

### A. BOLD 与神经生理基础

- **去氧血红蛋白敏感对比的奠基研究：** 证明内源性血氧变化可提供 MRI 对比机制，不等于已建立全部神经机制。(Ogawa et al., 1990, PNAS)
- **人类早期任务成像：** 1992 年两个独立研究方向记录到与感觉／任务激活相关的动态血氧信号，为人类任务 fMRI 奠定基础。(Kwong et al., 1992, PNAS; Bandettini et al., 1992, Magn Reson Med)
- **神经活动—BOLD 跨方法对照：** 猴视觉皮层同时电生理和 fMRI 支持群体神经活动与 BOLD 的联系；后续研究在特定条件下检验了负 BOLD。(Logothetis et al., 2001, Nature; Shmuel et al., 2006, Nat Neurosci)

### B. 大尺度网络、表征与个体差异

- **静息功能连接发现与网络图谱：** 运动网络低频同步及后续大尺度网络分区显示 BOLD 可描绘功能相关结构；负相关及其预处理敏感性必须另行评估。(Biswal et al., 1995, Magn Reson Med; Fox et al., 2005, PNAS; Yeo et al., 2011, J Neurophysiol)
- **分布式表征和自然刺激：** 腹侧颞叶视觉类别的分布式响应模式与电影观看时的跨人同步，分别展示任务信息与自然情境研究能力；这些结果本身不证明特定内容的主观意识。(Haxby et al., 2001, Science; Hasson et al., 2004, Science)
- **个体化成像：** 密集扫描可重现个体网络特征，补足只看群体平均图谱的不足；多模态分区强调功能、结构和任务信息互补。(Finn et al., 2015, Nat Neurosci; Gordon et al., 2017, Neuron; Glasser et al., 2016, Nature; Gratton et al., 2018, Neuron)

### C. 方法学验证与临床辅助

- **统计推断检验：** 大量空模型检验发现某些簇推断流程存在假阳性控制问题；多团队分析还显示同一数据能产生不同的合理结果。(Eklund et al., 2016, PNAS; Botvinik-Nezer et al., 2020, Nature)
- **可靠性与研究设计：** 任务激活、个体重复测量、全脑脑—行为关联与预测的可靠度约束不同；较长扫描可帮助部分预测任务，但效益随研究目标变化。(Elliott et al., 2020, Psychol Sci; Marek et al., 2022, Nature; Ooi et al., 2025, Nature; Sadil & Lindquist, 2026, Imaging Neurosci)
- **临床术前语言定位：** 2025 年工作组指南建议关注任务可执行性、质量控制、报告透明性与临床结局评估；其性质是实践建议，不是证明 fMRI 能独立替代术中验证。(Voets et al., 2025, Apert Neuro)

## 与其他方法的关系

在 BCI 的模态选择与多模态组合里，fMRI 的定位是“空间先验与离线验证者”，通常与提供时间分辨率的电生理手段配对使用，而不是单独承担在线控制。

| 对照方法 | 与 fMRI 的互补关系 | 仍需注意的边界 |
| --- | --- | --- |
| **EEG／MEG** | 直接测量电活动或其磁场，可提供毫秒级动态；与 fMRI 的空间广覆盖互补。 | 源定位存在逆问题，不能把时空分辨率简单相加就消除各自限制。 |
| **侵入式电生理／ECoG／单元记录** | 能对神经放电或局部场电位进行更直接校准，适用于研究神经—血管耦合。(Logothetis et al., 2001, Nature) | 创伤性、覆盖范围与动物／患者实验的外推限制明显。 |
| **ASL 灌注 MRI 与校准 BOLD** | ASL 更直接地估计脑血流；多模态校准有助于区分灌注与氧代谢成分。(Detre et al., 1992, Magn Reson Med; Davis et al., 1998, PNAS) | 仍依赖灌注模型、生理校准及扫描信噪条件。 |
| **结构 MRI／弥散 MRI** | 提供组织形态、皮层与白质微结构的补充信息，多模态脑图谱可整合这些维度。(Glasser et al., 2016, Nature) | 结构与弥散连接估计不同于 fMRI 功能相关性，纤维束重建也不是直接的突触连接证据。 |
| **PET／代谢成像** | 可在特定示踪条件下提供受体、代谢或其他生物化学信息，帮助解释 BOLD 之外的维度。 | 不同示踪剂对应不同靶标，可能涉及电离辐射，不能与 BOLD 指标等同。 |
| **fNIRS** | 以光学方式监测部分浅表皮层血氧变化，便携、适合不同实验场景。 | 对深部脑结构覆盖有限，同样有系统性血流与头皮血流混杂。 |
| **TMS／电刺激／病灶研究** | 若设计恰当，可为某些功能的必要性或干预效应提供更接近因果的证据。 | 刺激传播、补偿效应与病灶选择偏差仍需控制；fMRI 相关性本身不能替代干预验证。 |

**方法选择原则：** 在 BCI 的模态取舍上，要研究“哪里、何时与任务或网络相关”，fMRI 很有价值；要研究毫秒级神经计算，优先补充电生理；要验证通路的必要性或方向性，应结合适当干预、病灶或多方法证据，而不是只靠 BOLD 相关矩阵。(Poldrack, 2006, Trends Cogn Sci; Nichols et al., 2017, Nat Neurosci)

## 与脑机接口的关系

在 BCI 系统中，fMRI 不参与换能与实时控制，只落在「模态评估—脑区定位—解码可行性验证」的离线环节：它回答某脑区能否被非侵入观测、某类状态能否从空间模式区分，为电极靶点、通道布置与特征选择提供空间先验。(Haxby et al., 2001, Science; Yeo et al., 2011, J Neurophysiol)

对下游的约束有三条：BOLD 依赖神经血管响应，采样再快也难分辨毫秒级先后，不能作闭环控制信号，只能做离线标定与事后评价；(Buxton et al., 2004, Neuroimage; Handwerker et al., 2004, Neuroimage) 个体化标定成本高，短扫描不足以支撑个体级解码器；(Gordon et al., 2017, Neuron; Ooi et al., 2025, Nature) 头动、生理噪声与 ROI 循环选择会系统性高估解码性能，跨被试复用模型前须独立验证。(Power et al., 2012, Neuroimage; Kriegeskorte et al., 2009, Nat Neurosci)

可外推者限于脑区—任务相关、分布式模式的可分类性与空间先验分布；不可外推者包括把离线准确率当作在线闭环性能、把功能连接当作定向因果通路、把群体图谱当作个体边界。(Poldrack, 2006, Trends Cogn Sci; Voets et al., 2025, Apert Neuro)

## 相关节点

- **测量机制：** [[TBF-BCI/ZH/知识节点/概念与原理/测量物理与材料/血氧水平依赖效应（BOLD）|血氧水平依赖效应（BOLD）]]、[[TBF-BCI/ZH/知识节点/神经信号/磁、血流与光学信号/BOLD fMRI 信号|BOLD fMRI 信号]]、[[TBF-BCI/ZH/知识节点/概念与原理/神经细胞与电生理/神经血管耦合|神经血管耦合]]、血流动力学反应函数（HRF）、脑血流（CBF）、动脉自旋标记（ASL）。
- **实验范式：** 任务态功能磁共振、静息态功能磁共振、事件相关设计、组块设计、自然刺激范式。
- **分析模型：** 一般线性模型（GLM）、功能连接、[[TBF-BCI/ZH/知识节点/方法与技术/预处理与伪迹处理/独立成分分析去伪迹（ICA）|独立成分分析去伪迹（ICA）]]、[[TBF-BCI/ZH/知识节点/方法与技术/特征提取与表征/主成分分析（PCA）|主成分分析（PCA）]]、[[TBF-BCI/ZH/知识节点/方法与技术/特征提取与表征/相位与功能连接特征|相位与功能连接特征]]、多变量模式分析（MVPA）、[[TBF-BCI/ZH/知识节点/概念与原理/信号与统计基础/统计假设检验与多重比较|统计假设检验与多重比较]]、脑网络图谱。
- **证据质量：** [[TBF-BS/ZH/04_证据与推理轴/证据质量/可重复性|可重复性]]、测量信度、反向推断、[[TBF-BS/ZH/04_证据与推理轴/推断类型/相关与因果|相关与因果]]、[[TBF-BS/ZH/04_证据与推理轴/证据质量/效应量与置信区间|效应量与置信区间]]、运动伪迹、全局信号回归（GSR）、[[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/研究证据等级与偏倚|研究证据等级与偏倚]]。
- **BCI 侧关联：** [[TBF-BCI/ZH/知识节点/概念与原理/测量物理与材料/空间分辨率与时间分辨率|空间分辨率与时间分辨率]]、[[TBF-BCI/ZH/知识节点/概念与原理/控制与交互基础/延迟与闭环带宽|延迟与闭环带宽]]、[[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/校准时间与训练负担|校准时间与训练负担]]、[[TBF-BCI/ZH/知识节点/方法与技术/校准、泛化与适应/个体化解码器校准|个体化解码器校准]]、[[TBF-BCI/ZH/知识节点/方法与技术/预处理与伪迹处理/血流信号短距通道回归与生理噪声校正|血流信号短距通道回归与生理噪声校正]]、[[TBF-BCI/ZH/知识节点/方法与技术/数据采集协议与同步/BIDS 神经数据组织规范与应用|BIDS 神经数据组织规范与应用]]。

> 本节其余候选词在本库尚未建页，保留纯文本。

## 关键文献与资料

**使用说明（对 BCI 引用同样适用）：** 正文一律使用“作者—年份—期刊简称”的作者年制引用；多篇以分号分隔。下表优先提供已核查的正式论文 DOI；Dale 与 Buckner（1997）的 DOI 含特殊符号，此处使用 PubMed 永久入口以避免 Obsidian Markdown 链接解析问题。**“资料性质”区分原始研究、方法开发、综述和指南；指南为规范建议，不能当作实验因果证据。**

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Ogawa et al., 1990, PNAS) | Ogawa S, Lee TM, Kay AR, Tank DW. Brain magnetic resonance imaging with contrast dependent on blood oxygenation. | PNAS, 87(24):9868–9872 | [DOI](https://doi.org/10.1073/pnas.87.24.9868) | 原始研究／动物实验 | 奠定内源性去氧血红蛋白磁敏感对比基础；不是对人类认知活动的直接定位。 |
| (Kwong et al., 1992, PNAS) | Kwong KK, et al. Dynamic magnetic resonance imaging of human brain activity during primary sensory stimulation. | PNAS, 89(12):5675–5679 | [DOI](https://doi.org/10.1073/pnas.89.12.5675) | 原始研究／人类任务实验 | 人类感觉刺激期间的动态功能成像先驱；不意味着直接记录神经电活动。 |
| (Bandettini et al., 1992, Magn Reson Med) | Bandettini PA, Wong EC, Hinks RS, Tikofsky RS, Hyde JS. Time course EPI of human brain function during task activation. | Magn Reson Med, 25(2):390–397 | [DOI](https://doi.org/10.1002/mrm.1910250220) | 原始研究／方法验证 | 验证任务相关 EPI 血氧信号变化与时间序列分析；参数和效应不可机械推广。 |
| (Logothetis et al., 2001, Nature) | Logothetis NK, Pauls J, Augath M, Trinath T, Oeltermann A. Neurophysiological investigation of the basis of the fMRI signal. | Nature, 412:150–157 | [DOI](https://doi.org/10.1038/35084005) | 原始研究／猴电生理＋fMRI | 显示 BOLD 与局部场电位等群体神经活动的关系；不等于普遍的一一对应转换。 |
| (Shmuel et al., 2006, Nat Neurosci) | Shmuel A, Augath M, Oeltermann A, Logothetis NK. Negative functional MRI response correlates with decreases in neuronal activity in monkey visual area V1. | Nat Neurosci, 9:569–577 | [DOI](https://doi.org/10.1038/nn1675) | 原始研究／跨方法记录 | 在特定猴 V1 实验中负 BOLD 对应局部神经活动下降；不能推定所有负 BOLD 都表示抑制。 |
| (Hillman, 2014, Annu Rev Neurosci) | Hillman EMC. Coupling mechanism and significance of the BOLD signal: a status report. | Annu Rev Neurosci, 37:161–181 | [DOI](https://doi.org/10.1146/annurev-neuro-071013-014111) | 综述／机制框架 | 总结神经血管耦合的多细胞机制及不确定性；综述不能替代所有实验体系的直接验证。 |
| (Buxton et al., 2004, Neuroimage) | Buxton RB, Uludağ K, Dubowitz DJ, Liu TT. Modeling the hemodynamic response to brain activation. | Neuroimage, 23(Suppl 1):S220–S233 | [DOI](https://doi.org/10.1016/j.neuroimage.2004.07.013) | 理论／方法综述 | 解释脑血流、血容量和氧代谢如何影响 BOLD 与 HRF；模型依赖假设。 |
| (Handwerker et al., 2004, Neuroimage) | Handwerker DA, Ollinger JM, D'Esposito M. Variation of BOLD hemodynamic responses across subjects and brain regions and their effects on statistical analyses. | Neuroimage, 21(4):1639–1651 | [DOI](https://doi.org/10.1016/j.neuroimage.2003.11.029) | 原始方法研究 | HRF 的个体／脑区差异会改变统计推断；不能默认固定 HRF 对所有条件适用。 |
| (Liu, 2013, Neuroimage) | Liu TT. Neurovascular factors in resting-state functional MRI. | Neuroimage, 80:339–348 | [DOI](https://doi.org/10.1016/j.neuroimage.2013.04.071) | 综述／推断边界 | 静息 BOLD 的血管变化可影响连接估计及患者差异；不能把所有变化归为神经连接。 |
| (Tsvetanov et al., 2021, Philos Trans R Soc B) | Tsvetanov KA, Henson RNA, Rowe JB. Separating vascular and neuronal effects of age on fMRI BOLD signals. | Philos Trans R Soc B, 376(1815):20190631 | [DOI](https://doi.org/10.1098/rstb.2019.0631) | 综述／年龄与血管混杂 | 衰老研究需识别神经与血管成分；不提出对所有数据有效的统一校正。 |
| (Bright & Murphy, 2013, Neuroimage) | Bright MG, Murphy K. Reliable quantification of BOLD fMRI cerebrovascular reactivity despite poor breath-hold performance. | Neuroimage, 83:559–568 | [DOI](https://doi.org/10.1016/j.neuroimage.2013.07.007) | 原始方法研究／CVR | 屏气与 CO₂ 相关方法可评估血管反应性；受操作和测量条件限制。 |
| (Davis et al., 1998, PNAS) | Davis TL, Kwong KK, Weisskoff RM, Rosen BR. Calibrated functional MRI: mapping the dynamics of oxidative metabolism. | PNAS, 95(4):1834–1839 | [DOI](https://doi.org/10.1073/pnas.95.4.1834) | 原始方法研究／校准 BOLD | 联合测量和模型有助于估计氧代谢改变；非普通 BOLD 单独直接测得。 |
| (Detre et al., 1992, Magn Reson Med) | Detre JA, Leigh JS, Williams DS, Koretsky AP. Perfusion imaging. | Magn Reson Med, 23(1):37–45 | [DOI](https://doi.org/10.1002/mrm.1910230106) | 原始方法研究／灌注成像 | 动脉自旋标记（ASL）类灌注测量的早期基础；测量对象与 BOLD 不同。 |
| (Chang & Glover, 2009, Neuroimage) | Chang C, Glover GH. Relationship between respiration, end-tidal CO2, and BOLD signals in resting-state fMRI. | Neuroimage, 47(4):1381–1393 | [DOI](https://doi.org/10.1016/j.neuroimage.2009.04.048) | 原始方法研究／生理噪声 | 呼吸与末潮 CO₂ 能解释部分 BOLD 变化；不能把这些变化一概解释成神经活动。 |
| (Birn, 2012, Neuroimage) | Birn RM. The role of physiological noise in resting-state functional connectivity. | Neuroimage, 62(2):864–870 | [DOI](https://doi.org/10.1016/j.neuroimage.2012.01.016) | 综述／生理噪声 | 系统梳理呼吸、心动等混杂；去噪必须考虑保留真实相关信号。 |
| (Friston et al., 1994, Hum Brain Mapp) | Friston KJ, Holmes AP, Worsley KJ, Poline JB, Frith CD, Frackowiak RSJ. Statistical parametric maps in functional imaging: a general linear approach. | Hum Brain Mapp, 2(4):189–210 | [DOI](https://doi.org/10.1002/hbm.460020402) | 方法理论／统计建模 | 广义线性模型与统计参数图方法基础；依赖设计矩阵、误差和推断假设。 |
| (Dale & Buckner, 1997, Hum Brain Mapp) | Dale AM, Buckner RL. Selective averaging of rapidly presented individual trials using fMRI. | Hum Brain Mapp, 5(5):329–340 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/20408237/) | 原始方法研究／事件相关设计 | 展示快速事件相关试次信号估计；不是毫秒级神经活动直接读取。 |
| (Lindquist et al., 2009, Neuroimage) | Lindquist MA, Loh JM, Atlas LY, Wager TD. Modeling the hemodynamic response function in fMRI: efficiency, bias and mis-modeling. | Neuroimage, 45(1 Suppl):S187–S198 | [DOI](https://doi.org/10.1016/j.neuroimage.2008.10.065) | 方法比较／HRF 建模 | 说明不同 HRF 估计方法在幅度与时序推断上的偏差和权衡。 |
| (Power et al., 2012, Neuroimage) | Power JD, Barnes KA, Snyder AZ, Schlaggar BL, Petersen SE. Spurious but systematic correlations in functional connectivity MRI networks arise from subject motion. | Neuroimage, 59(3):2142–2154 | [DOI](https://doi.org/10.1016/j.neuroimage.2011.10.018) | 原始方法研究／头动伪迹 | 微小头动也能系统性影响连接估计；后续仍需结合多种 QC。 |
| (Satterthwaite et al., 2013, Neuroimage) | Satterthwaite TD, et al. An improved framework for confound regression and filtering for control of motion artifact in the preprocessing of resting-state functional connectivity data. | Neuroimage, 64:240–256 | [DOI](https://doi.org/10.1016/j.neuroimage.2012.08.052) | 原始方法研究／混杂回归 | 联合考虑回归与滤波以处理头动；具体参数须匹配研究目标。 |
| (Kundu et al., 2012, Neuroimage) | Kundu P, Inati SJ, Evans JW, Luh WM, Bandettini PA. Differentiating BOLD and non-BOLD signals in fMRI time series using multi-echo EPI. | Neuroimage, 60(3):1759–1770 | [DOI](https://doi.org/10.1016/j.neuroimage.2011.12.028) | 原始方法研究／多回波 | 利用回波时间依赖性识别信号成分；不保证所有噪声被完全分离。 |
| (Pruim et al., 2015, Neuroimage) | Pruim RHR, Mennes M, van Rooij D, Llera A, Buitelaar JK, Beckmann CF. ICA-AROMA: a robust ICA-based strategy for removing motion artifacts from fMRI data. | Neuroimage, 112:267–277 | [DOI](https://doi.org/10.1016/j.neuroimage.2015.02.064) | 原始方法研究／ICA 去噪 | 提供运动伪迹去除策略；效果依数据质量、场景和后续分析而异。 |
| (Eklund et al., 2016, PNAS) | Eklund A, Nichols TE, Knutsson H. Cluster failure: why fMRI inferences for spatial extent have inflated false-positive rates. | PNAS, 113(28):7900–7905 | [DOI](https://doi.org/10.1073/pnas.1602413113) | 方法评估／空模型模拟 | 指出部分参数化簇范围推断的假阳性控制问题；并非所有统计检验都失效。 |
| (Kriegeskorte et al., 2009, Nat Neurosci) | Kriegeskorte N, Simmons WK, Bellgowan PSF, Baker CI. Circular analysis in systems neuroscience: the dangers of double dipping. | Nat Neurosci, 12:535–540 | [DOI](https://doi.org/10.1038/nn.2303) | 方法论／选择偏差 | 同一数据不独立地选择 ROI 再检验会造成循环推断；建议独立数据或严谨交叉验证。 |
| (Poldrack, 2006, Trends Cogn Sci) | Poldrack RA. Can cognitive processes be inferred from neuroimaging data? | Trends Cogn Sci, 10(2):59–63 | [DOI](https://doi.org/10.1016/j.tics.2005.12.004) | 方法论／反向推断 | 特定脑区激活不能自动证明单一心理过程；需考虑选择性与先验。 |
| (Nichols et al., 2017, Nat Neurosci) | Nichols TE, et al. Best practices in data analysis and sharing in neuroimaging using MRI. | Nat Neurosci, 20:299–303 | [DOI](https://doi.org/10.1038/nn.4500) | 专家共识／报告指南 | 提出设计、统计报告、可重复性与共享建议；不是某个操作保证结果真实的实验结论。 |
| (Gorgolewski et al., 2016, Sci Data) | Gorgolewski KJ, et al. The brain imaging data structure, a format for organizing and describing outputs of neuroimaging experiments. | Sci Data, 3:160044 | [DOI](https://doi.org/10.1038/sdata.2016.44) | 数据规范／BIDS | 规范化保存研究数据及元信息，便于共享与复现；不直接提升信号生物学效度。 |
| (Esteban et al., 2019, Nat Methods) | Esteban O, et al. fMRIPrep: a robust preprocessing pipeline for functional MRI. | Nat Methods, 16:111–116 | [DOI](https://doi.org/10.1038/s41592-018-0235-4) | 软件方法／预处理 | 提供透明标准化预处理及可视化 QC；不能取代人工检查与设计层面质量控制。 |
| (Poldrack et al., 2017, Nat Rev Neurosci) | Poldrack RA, et al. Scanning the horizon: towards transparent and reproducible neuroimaging research. | Nat Rev Neurosci, 18:115–126 | [DOI](https://doi.org/10.1038/nrn.2016.167) | 方法综述／开放科学 | 讨论透明报告、数据共享、统计可重复性；属领域建议而非单一验证实验。 |
| (Biswal et al., 1995, Magn Reson Med) | Biswal B, Yetkin FZ, Haughton VM, Hyde JS. Functional connectivity in the motor cortex of resting human brain using echo-planar MRI. | Magn Reson Med, 34(4):537–541 | [DOI](https://doi.org/10.1002/mrm.1910340409) | 原始研究／静息态发现 | 展示静息运动系统低频 BOLD 同步；相关性不证明直接轴突连接。 |
| (Fox et al., 2005, PNAS) | Fox MD, et al. The human brain is intrinsically organized into dynamic, anticorrelated functional networks. | PNAS, 102(27):9673–9678 | [DOI](https://doi.org/10.1073/pnas.0504136102) | 原始研究／功能网络 | 发现正负相关网络格局；反相关结论需结合全局信号处理讨论。 |
| (Murphy et al., 2009, Neuroimage) | Murphy K, Birn RM, Handwerker DA, Jones TB, Bandettini PA. The impact of global signal regression on resting state correlations: are anti-correlated networks introduced? | Neuroimage, 44(3):893–905 | [DOI](https://doi.org/10.1016/j.neuroimage.2008.09.036) | 原始方法研究／GSR | 显示全局信号回归可改变相关分布并引入负相关；不等于所有负相关无生物学意义。 |
| (Saad et al., 2012, Brain Connect) | Saad ZS, Gotts SJ, Murphy K, Chen G, Jo HJ, Martin A, Cox RW. Trouble at rest: how correlation patterns and group differences become distorted after global signal regression. | Brain Connect, 2(1):25–32 | [DOI](https://doi.org/10.1089/brain.2012.0080) | 方法学分析／GSR 局限 | 指出 GSR 可改变组间差异解释；需报告是否使用并做敏感性分析。 |
| (Yeo et al., 2011, J Neurophysiol) | Yeo BTT, et al. The organization of the human cerebral cortex estimated by intrinsic functional connectivity. | J Neurophysiol, 106(3):1125–1165 | [DOI](https://doi.org/10.1152/jn.00338.2011) | 原始研究／静息网络图谱 | 展示群体层面的皮层功能网络分区；图谱不是每个人固定不变的生物边界。 |
| (Gordon et al., 2017, Neuron) | Gordon EM, et al. Precision functional mapping of individual human brains. | Neuron, 95(4):791–807.e7 | [DOI](https://doi.org/10.1016/j.neuron.2017.07.011) | 原始研究／密集个体采样 | 高密度个体测量呈现群体平均掩盖的个体网络差异；有限人群设计需谨慎外推。 |
| (Glasser et al., 2016, Nature) | Glasser MF, et al. A multi-modal parcellation of human cerebral cortex. | Nature, 536:171–178 | [DOI](https://doi.org/10.1038/nature18933) | 原始研究／多模态脑图谱 | 结合结构、任务与功能连接建立皮层分区；不是仅凭 BOLD 得出的解剖真值。 |
| (Finn et al., 2015, Nat Neurosci) | Finn ES, et al. Functional connectome fingerprinting: identifying individuals using patterns of brain connectivity. | Nat Neurosci, 18:1664–1671 | [DOI](https://doi.org/10.1038/nn.4135) | 原始研究／个体分类 | 功能连接模式含可重复个体特征；身份识别不等于疾病诊断或因果解释。 |
| (Gratton et al., 2018, Neuron) | Gratton C, et al. Functional brain networks are dominated by stable group and individual factors, not cognitive or daily variation. | Neuron, 98(2):439–452.e5 | [DOI](https://doi.org/10.1016/j.neuron.2018.03.035) | 原始研究／状态与特质比较 | 高质量重复扫描可区分稳定与状态相关的网络变异；不能推广到所有任务和疾病。 |
| (Haxby et al., 2001, Science) | Haxby JV, Gobbini MI, Furey ML, Ishai A, Schouten JL, Pietrini P. Distributed and overlapping representations of faces and objects in ventral temporal cortex. | Science, 293(5539):2425–2430 | [DOI](https://doi.org/10.1126/science.1063736) | 原始研究／表征模式 | 分布式视觉类别信息可从 BOLD 空间模式辨别；不等于单体素唯一类别或读心。 |
| (Hasson et al., 2004, Science) | Hasson U, Nir Y, Levy I, Fuhrmann G, Malach R. Intersubject synchronization of cortical activity during natural vision. | Science, 303(5664):1634–1640 | [DOI](https://doi.org/10.1126/science.1089506) | 原始研究／自然情境 | 观看电影时存在跨被试信号同步；同步不直接揭示共享的具体主观体验。 |
| (Turner et al., 2018, Commun Biol) | Turner BO, Paul EJ, Miller MB, Barbey AK. Small sample sizes reduce the replicability of task-based fMRI studies. | Commun Biol, 1:62 | [DOI](https://doi.org/10.1038/s42003-018-0073-z) | 原始方法评估／样本量 | 小样本可降低任务激活图的可复现性；所需样本量仍因效应和问题而异。 |
| (Elliott et al., 2020, Psychol Sci) | Elliott ML, et al. What is the test-retest reliability of common task-functional MRI measures? New empirical evidence and a meta-analysis. | Psychol Sci, 31(7):792–806 | [DOI](https://doi.org/10.1177/0956797620916786) | 元分析＋重测／测量信度 | 常用任务激活指标的个体重测信度往往有限；不意味着群体实验全部不可信。 |
| (Botvinik-Nezer et al., 2020, Nature) | Botvinik-Nezer R, et al. Variability in the analysis of a single neuroimaging dataset by many teams. | Nature, 582:84–88 | [DOI](https://doi.org/10.1038/s41586-020-2314-9) | 多团队研究／分析自由度 | 同一数据的不同合理分析决策可能得到不同结果；需透明公开分析流程。 |
| (Marek et al., 2022, Nature) | Marek S, et al. Reproducible brain-wide association studies require thousands of individuals. | Nature, 603:654–660 | [DOI](https://doi.org/10.1038/s41586-022-04492-9) | 大样本重抽样／BWAS | 部分小效应脑—行为全脑关联需要超大样本；不能套用于所有任务激活定位。 |
| (Ooi et al., 2025, Nature) | Ooi LQR, et al. Longer scans boost prediction and cut costs in brain-wide association studies. | Nature, 644:731–740 | [DOI](https://doi.org/10.1038/s41586-025-09250-1) | 跨数据集建模／扫描时长 | 个体预测需共同优化样本量与扫描时长；成本最优点依目标、任务与费用假设。 |
| (Sadil & Lindquist, 2026, Imaging Neurosci) | Sadil P, Lindquist MA. From maps to models: a survey on the reliability of small studies of task-based fMRI. | Imaging Neurosci, 4:IMAG.a.1076 | [DOI](https://doi.org/10.1162/IMAG.a.1076) | 重抽样比较／方法评估 | 区分激活定位与稳定预测所需样本量；不是宣称任何 40 人实验必然可靠。 |
| (Voets et al., 2025, Apert Neuro) | Voets NL, et al. Consensus recommendations for clinical functional MRI applied to language mapping. | Apert Neuro, 5 | [DOI](https://doi.org/10.52294/001c.128149) | OHBM 工作组指南／临床应用 | 指导术前语言 fMRI 的任务选择、质控与报告；不能替代个体化临床验证或直接皮层刺激。 |

## 库内定位与来源

- 本页正文整页复制自脑科学森林（TBF）页：`forAccess/03_方法与模型轴/神经活动测量/功能磁共振成像.md`（2026-12-07，二阶段 1:1 对应替换，蓝图条目 `M-008`）。
- 判定与处置记录见：帮助文档/二阶段⟲重叠核对台账.md。
