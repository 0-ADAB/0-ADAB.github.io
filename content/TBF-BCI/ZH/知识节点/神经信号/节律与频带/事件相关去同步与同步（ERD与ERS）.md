---
publish: true
type: signal
title: 事件相关去同步与同步（ERD与ERS）
description: 描述事件相关振荡功率变化的定义、基线及符号约定、时空特征和感觉运动节律脑机接口证据。
aliases:
- ERD
- ERS
- ERD/ERS
- 事件相关去同步化
- 事件相关同步化
- Event-related desynchronization
- Event-related synchronization
review_status: needs_review
agent: GPT-6.2
---

# 事件相关去同步与同步（ERD与ERS）

> **一句话定义：** 事件相关去同步（event-related desynchronization，ERD）与事件相关同步（event-related synchronization，ERS）是相对于指定参考时段，事件相关的脑电或脑磁振荡在特定频带内功率分别降低或升高的现象，也是可定量计算的派生信号特征，而非独立的原始物理信号。(Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)

## 快速理解

人在准备、执行或想象运动时，感觉运动区的某些节律功率常发生变化。以运动任务为例，中央区域的 μ 和 β 节律可能在运动前及运动中降低，运动结束后 β 功率可能暂时超过参考水平。ERD/ERS 描述的是特定频带功率相对于参考状态的变化；它们的方向、位置和时间取决于任务、频带、个体及记录条件。(Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Neuper et al., 2006, Prog Brain Res)

因此，ERD/ERS 在本节点中按 `signal` 模板作为神经信号的派生表征组织，不另行定义一种采集模态，也不把所有节律变化都限定于运动范式。

## 信号来源与形成机制

### 群体振荡与功率变化

头皮脑电图（electroencephalography，EEG）或脑磁图（magnetoencephalography，MEG）中的节律来源于神经群体电流及其时空组织。事件可以改变群体振荡的幅度、参与细胞数、时间同步性及源的空间配置，从而改变相应频带的观测功率。ERD 和 ERS 的术语起源与神经群体同步程度相关，但由宏观记录中功率变化不能唯一确定细胞间相位关系。(Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Buzsáki et al., 2012, Nat Rev Neurosci)

在感觉运动区，μ 和 β 频带的 ERD 常与运动准备、执行、想象及其他感觉运动处理相关。运动后 β 增强称为运动后 β 反弹（post-movement beta rebound，PMBR）。早期研究把某些 ERD/ERS 解释为网络活动增强或减弱的相关指标，但这些解释具有频带与任务条件，不意味着所有 ERD 都是兴奋、所有 ERS 都是抑制。(Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Neuper et al., 2006, Prog Brain Res; Pfurtscheller et al., 1996, Electroencephalogr Clin Neurophysiol)

### 与其他派生表征的区别

| 表征 | 主要计算对象 | 不能直接推出 |
| --- | --- | --- |
| ERD/ERS | 指定频带功率相对参考功率的变化 | 神经元放电率、细胞间同步的唯一机制 |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位\|事件相关电位]]（event-related potential，ERP）／诱发磁场 | 与事件时间锁定的平均电位／磁场 | 全部非相位锁定振荡 |
| 试次间相位一致性 | 同一时频位置不同试次的相位分布 | 振荡功率变化必然存在 |
| 相干性或相位同步指标 | 两个记录信号间的频率或相位关系 | 直接解剖连接及因果方向 |

ERD/ERS 可以含有非相位锁定活动，因此通常不能先平均原始波形、再把其频带功率当作总事件相关功率；跨试次平均波形可能抵消不同相位的振荡。(Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)

## 信号特征与表征

### 频带功率及归一化定义

记第 $i$ 个试次的带通后信号为 $x_i^{(B)}(t)$。采用平方并在时间窗 $W_t$ 内平均的一种功率估计为：

$$
P_i(t,B)=\frac{1}{|W_t|}\int_{W_t}\left[x_i^{(B)}(u)\right]^2du
$$

$B$ 为以 Hz 表示的频带，$|W_t|$ 为窗长（s），$P_i$ 具有原始幅值单位的平方，例如 EEG 的 μV² 或 MEG 磁强计的 fT²。也可采用功率谱密度（power spectral density，PSD）在指定频带积分，或由时频变换估计；必须说明变换的归一化和单位。(Pfurtscheller & Aranibar, 1977, Electroencephalogr Clin Neurophysiol; Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)

令 $P(t,B)$ 为各试次功率的指定聚合，$R(B)>0$ 为预定义参考期平均功率。常用有符号百分比变化为

$$
D(t,B)=100\frac{P(t,B)-R(B)}{R(B)}\%
$$

本节点采用 $D<0$ 表示 ERD，$D>0$ 表示 ERS。经典文献中亦常用 $100(R-P)/R$ 表示 ERD 百分比，此时去同步对应正值。比较数值必须明确分子顺序。也可定义分贝变化 $D_{\mathrm{dB}}=10\log_{10}(P/R)$；不能将 dB 与百分比直接混用。

举例（仅为计算示范，不是研究数据）：若参考功率为 10 μV²，任务期为 6 μV²，则 $D=-40\%$，即功率下降 40%；若任务期为 15 μV²，则 $D=+50\%$。当参考功率过小或不稳定时，百分比可能失真。(Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)

### 时间和频率特征

μ 节律常在约 8–13 Hz，β 常在约 13–30 Hz 的范围研究，实际频带边界及个体峰值并不统一。感觉运动 μ 节律与枕叶 α 节律可能处于相近频率范围，但应根据空间分布及功能响应区分。ERD/ERS 亦可出现在其他频带和感觉、认知任务中。(Neuper et al., 2006, Prog Brain Res; Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)

时间上常区分事件前、事件中与事件后响应。实际估计依赖分析窗、滤波及时间对齐。较长时间窗通常提升窄频功率估计的稳定性，却降低时间定位能力。运动想象开始提示、真实运动开始和结束并非同一事件；应明确对齐基准，不能混用其时程结论。

### 空间表征与试次聚合

手部运动相关节律常在对侧感觉运动区出现 ERD，也可能涉及同侧或双侧网络。足部、舌部和手部想象的模式并不相同。Pfurtscheller 等 2006 年观察到手部想象时手区 μ 节律减弱，而足或舌想象时多数受试者出现手区 μ 增强；说明单一脑区可能对不同任务表现不同方向的功率变化。(Pfurtscheller et al., 2006, NeuroImage)

应区分传感器功率拓扑和源空间估计。对于 EEG，参考电极和空间滤波会影响功率分布；头皮电极位置不能直接等同于皮层活动源。(Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Buzsáki et al., 2012, Nat Rev Neurosci)

先对各试次功率归一化后平均，与先平均功率再归一化一般不相同。应报告参考期、试次聚合、剔除标准及频率选择方式。组水平显著 ERD 不保证每个个体或每个试次都具备可分类特征。

## 观测条件与干扰因素

| 因素 | 影响及注意事项 |
| --- | --- |
| 眼动、眨眼和面颈肌电 | 可改变特定频带功率；尤其需防止运动相关肌电被分类器利用。 |
| 运动、接触或头位改变 | 可造成非神经电压或磁场变化。 |
| 警觉、视觉条件及注意 | 改变基线振荡及任务诱发响应。 |
| 参考时段 | 前一任务残留、运动后反弹或基线状态差异可改变 ERD/ERS 的方向或幅度。 |
| 滤波、时频窗和边缘效应 | 改变时间定位及频率泄漏；离线非因果处理可能使用事件后的数据。 |
| 电极参考、空间滤波、源混合 | 改变振荡功率及头皮分布，不保证更准确的源定位。 |
| 频带和通道的事后选择 | 若使用测试数据优化特征，可导致解码性能高估。 |

(Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Neuper et al., 2006, Prog Brain Res; Wolpaw & McFarland, 2004, PNAS)

对 BCI 验证，建议在设计阶段区分真实运动、运动想象和静息状态，并按任务需要记录肌电（EMG）与眼电（EOG）；报告训练集内的特征选择规则和独立测试条件。这些是针对已知混杂及数据划分风险的验证要求，不意味着所有研究均使用同一方案。

## 与脑机接口的关系

### 感觉运动节律控制

ERD/ERS 是感觉运动节律（sensorimotor rhythm，SMR）BCI 的常见可解释特征。系统可以在线提取左右中央区域的频带功率，将不同空间模式映射至离散选择，或将功率连续变化映射为光标运动。部分系统使用原始对数功率等特征，不必显式计算相对于基线的 ERD 百分比。因此，SMR BCI 与显式 ERD/ERS 分类不是完全相同的概念。(Wolpaw & McFarland, 2004, PNAS; Pfurtscheller et al., 2006, NeuroImage)

Pfurtscheller 等 2006 年发现，在四种运动想象任务的单试次分类中，至少部分任务诱发 ERS 与 ERD 相结合可改善类别区分。该结论依赖其任务和受试者，不是所有多分类 BCI 都应采用相同频带或特征组合。(Pfurtscheller et al., 2006, NeuroImage)

### 在线与异步使用

离线按提示对齐的平均响应属于生理表征；在线系统还需要在单试次或连续时间流中获得可靠特征。分析窗造成的延迟、状态切换、误触发、反馈学习及跨日变化均影响实际控制。同步范式中的分类准确率不自动代表异步系统的误触发率或使用体验。(Wolpaw & McFarland, 2004, PNAS)

## 关键研究与证据

| 研究 | 对象与条件 | 主要结果及边界 |
| --- | --- | --- |
| (Pfurtscheller & Aranibar, 1977, Electroencephalogr Clin Neurophysiol) | 头皮 EEG 频带功率测量 | 建立事件相关去同步的功率描述；不提供通用解码性能。 |
| (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol) | EEG／MEG 振荡及事件相关研究综述 | 系统区分 ERD/ERS 和诱发活动，描述生理与计算基础。 |
| (Pfurtscheller et al., 1996, Electroencephalogr Clin Neurophysiol) | 运动结束后的 β 功率变化研究 | 报告运动后 β 同步，并提出与运动区状态相关的解释；解释不能普遍外推至所有 ERS。 |
| (Pfurtscheller et al., 2006, NeuroImage) | 人体四类运动想象，单试次 EEG 分类 | 部分任务 ERS 有助于区分与 ERD 不同的空间模式。 |
| (Wolpaw & McFarland, 2004, PNAS) | 人体感觉运动节律训练，中央区 EEG | 演示非侵入二维光标控制，随训练及自适应权重改善；并非所有参与者或任务均具有相同性能。 |

## 适用限制与解释边界

- ERD/ERS 是依赖基线、频带及估计方法的派生功率量，不是神经元间同步程度的直接测量。
- ERD 不证明兴奋性细胞放电增加；ERS 不证明神经抑制或行为静止。
- 不同参考期、频带、任务与通道的百分比不能无条件比较；必须统一符号约定。
- 任务相关拓扑、统计显著性及单试次控制性能属于不同证据层次。
- 运动想象和其他任务可以出现相似节律变化；功率特征不能直接读出任意运动意图。

(Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Neuper et al., 2006, Prog Brain Res; Wolpaw & McFarland, 2004, PNAS)

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol | Pfurtscheller & Lopes da Silva（1999）. Event-related EEG/MEG synchronization and desynchronization: basic principles. | Clin Neurophysiol 110:1842–1857 | https://doi.org/10.1016/S1388-2457(99)00141-8 | 综述 | 定义、计算及生理边界；摘要及相关出版内容。 |
| Pfurtscheller & Aranibar, 1977, Electroencephalogr Clin Neurophysiol | Pfurtscheller & Aranibar（1977）. Event-related cortical desynchronization detected by power measurements of scalp EEG. | Electroencephalogr Clin Neurophysiol 42:817–826 | https://pubmed.ncbi.nlm.nih.gov/67933/ | 原始研究 | 头皮 EEG 功率法；题名、书目及摘要入口。 |
| Buzsáki et al., 2012, Nat Rev Neurosci | Buzsáki、Anastassiou、Koch（2012）. The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | https://doi.org/10.1038/nrn3241 | 综述 | 群体场电位来源及空间解释；公开正文相关摘录。 |
| Neuper et al., 2006, Prog Brain Res | Neuper、Wörtz、Pfurtscheller（2006）. ERD/ERS patterns reflecting sensorimotor activation and deactivation. | Prog Brain Res 159:211–222 | https://doi.org/10.1016/S0079-6123(06)59014-4 | 综述 | 感觉运动节律与条件依赖的解释；摘要及相关正文摘录。 |
| Pfurtscheller et al., 1996, Electroencephalogr Clin Neurophysiol | Pfurtscheller 等（1996）. Post-movement beta synchronization. A correlate of an idling motor area? | Electroencephalogr Clin Neurophysiol 98:281–293 | https://www.sciencedirect.com/science/article/pii/0013469495002588 | 原始研究 | 运动后 β 同步及作者解释；摘要。 |
| Pfurtscheller et al., 2006, NeuroImage | Pfurtscheller 等（2006）. Mu rhythm (de)synchronization and EEG single-trial classification of different motor imagery tasks. | NeuroImage | https://doi.org/10.1016/j.neuroimage.2005.12.003 | 原始研究 | 四类运动想象及 ERS 的分类价值；摘要。 |
| Wolpaw & McFarland, 2004, PNAS | Wolpaw & McFarland（2004）. Control of a two-dimensional movement signal by a noninvasive brain-computer interface in humans. | PNAS 101:17849–17854 | https://pmc.ncbi.nlm.nih.gov/articles/PMC535103/ | 原始研究 | 感觉运动节律二维控制、训练及自适应；公开正文相关摘录。 |
