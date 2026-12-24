---
publish: true
type: signal
title: BOLD fMRI 信号
description: 解释脱氧血红蛋白相关磁共振信号的形成、时空特征、神经血管耦合证据及实时脑机接口解释边界。
aliases:
- BOLD 信号
- 血氧水平依赖信号
- Blood oxygenation level-dependent signal
- BOLD fMRI
review_status: needs_review
agent: GPT-6.2
---

# BOLD fMRI 信号

> **一句话定义：** 血氧水平依赖功能磁共振成像（blood oxygenation level-dependent functional magnetic resonance imaging，BOLD fMRI）信号是利用脱氧血红蛋白引起的磁敏感性变化形成的磁共振图像信号，反映局部血氧、血流、血容量和氧代谢共同变化，而非直接记录神经元放电。(Ogawa et al., 1990, PNAS; Kim & Ogawa, 2012, J Cereb Blood Flow Metab)

## 快速理解

在许多任务诱发实验中，局部神经活动改变之后，供血增加超过耗氧增加，静脉血中脱氧血红蛋白相对减少，常规梯度回波图像的信号强度随之升高。连续采集图像可获得各体素的时间序列，并据此分析任务相关响应及区域间时间相关性。神经活动与图像变化之间存在秒级血流动力学过程，因此 BOLD 适于描述空间分布和较慢的活动变化，不适于直接观察毫秒级放电顺序。(Hillman, 2014, Annu Rev Neurosci; Kim & Ogawa, 2012, J Cereb Blood Flow Metab)

## 信号来源与形成机制

### 神经血管耦合

[[TBF-BCI/ZH/知识节点/概念与原理/神经细胞与电生理/神经血管耦合|神经血管耦合]]（neurovascular coupling）涉及神经活动、代谢需求以及局部血管调节之间的关系。脑血流量（cerebral blood flow，CBF）、脑血容量（cerebral blood volume，CBV）与脑氧代谢率（cerebral metabolic rate of oxygen，CMRO₂）共同决定组织及血管内的氧合状态。神经元、[[TBF-BS/ZH/02_研究对象与尺度轴/细胞类型/星形胶质细胞|星形胶质细胞]]、周细胞、血管内皮及血管平滑肌参与相关过程；不同机制的相对贡献取决于实验条件和血管区段，不宜归结为单一细胞的作用。(Hillman, 2014, Annu Rev Neurosci; Kim & Ogawa, 2012, J Cereb Blood Flow Metab)

### 磁敏感性与磁共振读数

脱氧血红蛋白具有顺磁性，血管及其周围组织的局部磁场不均匀会改变水质子信号的相位弥散和有效横向弛豫。BOLD 对比利用这种变化。梯度回波（gradient echo，GE）对静态局部场不均匀敏感；自旋回波（spin echo，SE）可重新聚相部分静态失相，仍保留与扩散等过程相关的 BOLD 敏感性。血管内外贡献、大血管与微血管贡献随场强和序列改变。(Ogawa et al., 1990, PNAS; Kim & Ogawa, 2012, J Cereb Blood Flow Metab)

对简化的梯度回波信号，可写为：

$$
S(TE)=M_0 e^{-TE R_2^*},\qquad R_2^*=\frac{1}{T_2^*}
$$

其中 $S$ 是图像信号幅度，$M_0$ 表示初始磁化相关的比例项，$TE$ 是回波时间（s），$T_2^*$ 是有效横向弛豫时间（s），$R_2^*$ 的单位为 $\mathrm{s}^{-1}$。在 $M_0$ 不变、单指数近似成立且变化较小的条件下，由上式得到 $\Delta S/S\approx-TE\,\Delta R_2^*$。实际信号还可能包含流入、体素成分等影响；该式不是由 BOLD 直接求神经活动或绝对血氧浓度的公式。(Murphy et al., 2013, NeuroImage; Kim & Ogawa, 2012, J Cereb Blood Flow Metab)

### 与神经电活动的关系

同步电生理研究显示，[[TBF-BS/ZH/03_方法与模型轴/神经活动测量/局部场电位|局部场电位]]（local field potential，LFP）与 BOLD 之间具有重要联系；但 LFP 自身也包含多种跨膜电流的贡献，并非纯粹的突触输入量。能量消耗的分配与血管响应的驱动机制是不同问题，不能用某类活动的能耗占比直接计算其 BOLD 权重。(Logothetis et al., 2001, Nature; Attwell & Laughlin, 2001, J Cereb Blood Flow Metab; Howarth et al., 2012, J Cereb Blood Flow Metab)

## 信号特征与表征

### 幅值与单位

重建的 MR 幅度通常以任意单位表示。常见归一化指标是相对于指定基线的百分比信号变化：

$$
PSC(t)=100\frac{S(t)-S_{\mathrm{base}}}{S_{\mathrm{base}}}\%
$$

$S_{\mathrm{base}}$ 是指定基线的平均或模型估计信号。基线必须明确，百分比变化不能直接换算为 CBF、CMRO₂ 或神经元放电频率。任务相关振幅依赖场强、回波时间、脑区、血管结构和基线生理状态。(Kim & Ogawa, 2012, J Cereb Blood Flow Metab)

### 时间特征

血流动力学响应函数（hemodynamic response function，HRF）描述短暂神经驱动对应的延迟响应。在常用线性时不变近似下，任务相关信号可表示为：

$$
y(t)=\beta (u*h)(t)+X_c(t)\gamma+\varepsilon(t)
$$

$u$ 为任务设计或假定神经驱动，$h$ 为 HRF，$*$ 为卷积；$\beta$ 为响应权重，$X_c$ 为混杂变量设计矩阵，$\gamma$ 为其系数，$\varepsilon$ 为残差。系数单位依赖输入和信号的归一化方式。HRF 随脑区及个体变化，持续刺激可产生平台及刺激后负向变化，不能将固定 HRF 当作普遍生理常数。(Kim & Ogawa, 2012, J Cereb Blood Flow Metab; Hillman, 2014, Annu Rev Neurosci)

采集重复时间（repetition time，TR）决定体积采样间隔；它与生理响应延迟是不同量。即使缩短 TR，也不能消除神经血管耦合产生的低通特性。

### 空间与数据层次

体素大小由成像协议决定，生理空间特异性还受到引流静脉、血管分布、磁敏感性及部分容积效应限制。较小体素不自动意味着更精确的神经源定位。(Kim & Ogawa, 2012, J Cereb Blood Flow Metab)

| 层次 | 数据对象 | 解释 |
| --- | --- | --- |
| 观测量 | MR 图像体素幅度随时间变化 | 序列依赖的物理测量 |
| 派生量 | 百分比变化、ROI 时间序列 | 依赖基线与空间聚合 |
| 统计表征 | 回归系数、统计图、相关矩阵 | 依赖任务设计、模型与预处理 |
| 推断结果 | 任务类别、反馈目标或指令 | 依赖训练数据与独立验证 |

以上层次不可相互替代；统计显著性不是原始信号幅值，也不等同于解码准确率。(Murphy et al., 2013, NeuroImage; Sorger & Goebel, 2020, Handb Clin Neurol)

## 观测条件与干扰因素

常见 BOLD 采集采用梯度回波平面回波成像（echo planar imaging，EPI）。场强、TE、TR、体素尺寸、覆盖范围及接收条件影响信号；例如 Murphy 等的综述给出 3 T 梯度回波 BOLD 常用 TE 约 30 ms 的实例，不能外推为所有序列的最优值。(Murphy et al., 2013, NeuroImage)

| 因素 | 对读数的影响 |
| --- | --- |
| 头动 | 体素组织成分和空间配准变化，可形成任务相关假响应 |
| 心动、呼吸、二氧化碳 | 生理性磁场或血管变化，与目标活动混合 |
| 血压、自主调节及血管舒缩 | 改变基线或区域间相关性 |
| 空气–组织界面 | 磁敏感性造成局部几何畸变和信号丢失 |
| 平滑、回归与滤波 | 改变空间尺度、频谱及统计关系 |

这些因素既可能产生伪迹，也可能包含独立生理信息。呼吸及心动记录可用于混杂控制，但去噪本身不能证明剩余信号均为神经源。(Murphy et al., 2013, NeuroImage; Kim & Ogawa, 2012, J Cereb Blood Flow Metab)

## 与脑机接口的关系

实时功能磁共振（real-time fMRI，rt-fMRI）可在线提取感兴趣区（region of interest，ROI）信号及其时空模式，将受试者执行指定心理任务时的响应映射至机器指令。另一类用途是神经反馈（neurofeedback）：将指定信号特征反馈给受试者，训练其调节目标响应。(Weiskopf et al., 2003, NeuroImage; Yoo et al., 2004, NeuroReport; Sorger & Goebel, 2020, Handb Clin Neurol)

可利用的信息包括 ROI 平均响应、多个区域的空间差异、预定义任务诱发的时间变化。输出是对已定义任务或目标状态的估计，并不意味着可直接读取任意思想。实时图像重建与计算延迟之外，生理响应延迟限制交互速率；扫描仪环境、体位、运动限制及个体校准也制约应用。(Sorger & Goebel, 2020, Handb Clin Neurol)

神经反馈中，能够改变反馈读数、能够改变目标神经活动、能够产生持续行为改善是不同主张。临床或认知效果需要适当对照、盲法（可行时）及独立行为指标。(Ros et al., 2020, Brain)

## 关键研究与证据

| 研究 | 对象、条件与测量 | 主要发现及边界 |
| --- | --- | --- |
| (Ogawa et al., 1990, PNAS) | 啮齿动物脑，高场 MRI，改变生理氧合条件 | 证实内源脱氧血红蛋白可产生氧合相关对比；不是 BCI 试验。 |
| (Logothetis et al., 2001, Nature) | 猴视觉皮层，同时记录 BOLD、LFP 和单／多单位放电 | 瞬态响应记录位点中 LFP 与血流动力学响应显著相关；不能推出所有脑区仅由突触输入决定 BOLD。 |
| (Niessing et al., 2005, Science) | 猫视觉皮层，同步电活动与血流动力学响应 | 恒定刺激下，响应波动与伽马 LFP 功率关系较紧密，与放电频率关系较弱；不是同一 BOLD 实验的重复。 |
| (Viswanathan & Freeman, 2007, Nat Neurosci) | 猫视觉皮层，比较神经电活动与组织氧响应 | 支持某些条件下突触相关活动与放电分离时仍有氧响应。组织氧变化不等于直接测得 BOLD。 |
| (Shmuel et al., 2006, Nat Neurosci) | 猴 V1，同步 fMRI 与电生理 | 特定负 BOLD 区域伴局部神经活动下降；不支持将一切负 BOLD 解释为神经抑制。 |
| (Weiskopf et al., 2003, NeuroImage) | 人体实时 fMRI 反馈 | 演示受试者观察和调节自身局部 BOLD 响应；不等同于临床疗效。 |
| (Yoo et al., 2004, NeuroReport) | 人体 3 T fMRI；四种隐性心理任务 | 将任务相关活动转换为四方向光标指令；不能外推为自然连续运动解码。 |
| (Sorger et al., 2012, Curr Biol) | 人体心理任务编码及实时字母解码 | 单次扫描会话中实现双向交流演示；不能直接外推至严重运动障碍患者或日常通信。 |

### 原节选中的能量预算及后续修订

Attwell 与 Laughlin 的 2001 年灰质能量预算估算依赖啮齿动物解剖、生理参数与模型假设，其中动作电位和突触后谷氨酸效应是主要耗能项。Howarth 等 2012 年根据新的动作电位能耗证据更新预算；这些数值不是人体 BOLD 各成分实测比例。本节点不将原节选的 47% 和 34% 当作固定的神经血管耦合权重。(Attwell & Laughlin, 2001, J Cereb Blood Flow Metab; Howarth et al., 2012, J Cereb Blood Flow Metab)

> 内容溯源：本节点关于血氧形成过程、同步记录及代理指标解释边界，整合了原模板中 2026-12-07 并入的脑科学森林（TBF）节选，蓝图条目 `G-030`。原节选标注来源为 `forAccess/04_证据与推理轴/推断边界/代理指标不等于直接神经活动.md` 与 `forAccess/03_方法与模型轴/神经活动测量/功能磁共振成像.md`。本节点以可取得的论文内容重述科学主张；上述库内原页未独立读取。

## 适用限制与解释边界

- **神经源不唯一：** BOLD 无法单独区分兴奋性与抑制性细胞、输入与输出或特定神经递质过程。正负信号需要结合血管与电生理证据解释。
- **血管状态影响可比性：** 同一神经驱动可能因基线血流、血管反应性等差异而产生不同的 BOLD；无显著响应也不能证明无神经活动。
- **空间与时间边界：** 引流静脉可使响应偏离神经活动位置；HRF 延迟和响应叠加限制短事件顺序推断。
- **统计与因果边界：** 区域间 BOLD 相关性不证明直接连接或因果方向；任务相关解码不证明目标脑区对行为的必要性。
- **应用边界：** 实验室通信及神经反馈可行性不能替代目标患者中的实际功能获益及长期验证。

(Kim & Ogawa, 2012, J Cereb Blood Flow Metab; Hillman, 2014, Annu Rev Neurosci; Murphy et al., 2013, NeuroImage; Ros et al., 2020, Brain)

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| Ogawa et al., 1990, PNAS | Ogawa 等（1990）. Brain magnetic resonance imaging with contrast dependent on blood oxygenation. | PNAS 87:9868–9872 | https://doi.org/10.1073/pnas.87.24.9868 | 原始研究 | 氧合依赖对比；摘要及公开正文入口。 |
| Kim & Ogawa, 2012, J Cereb Blood Flow Metab | Kim & Ogawa（2012）. Biophysical and physiological origins of blood oxygenation level-dependent fMRI signals. | J Cereb Blood Flow Metab 32:1188–1206 | https://doi.org/10.1038/jcbfm.2012.23 | 综述 | BOLD 生物物理、血管贡献、时空特征；公开正文相关段落与摘要。 |
| Hillman, 2014, Annu Rev Neurosci | Hillman（2014）. Coupling mechanism and significance of the BOLD signal: a status report. | Annu Rev Neurosci 37:161–181 | https://doi.org/10.1146/annurev-neuro-071013-014111 | 综述 | [[TBF-BCI/ZH/知识节点/概念与原理/神经细胞与电生理/神经血管耦合\|神经血管耦合]]、正负 BOLD；公开正文相关内容。 |
| Murphy et al., 2013, NeuroImage | Murphy、Birn、Bandettini（2013）. Resting-state fMRI confounds and cleanup. | NeuroImage 80:349–359 | https://pmc.ncbi.nlm.nih.gov/articles/PMC3720818/ | 综述 | Origin of the BOLD signal、混杂因素；正文相关章节。 |
| Attwell & Laughlin, 2001, J Cereb Blood Flow Metab | Attwell & Laughlin（2001）. An energy budget for signaling in the grey matter of the brain. | J Cereb Blood Flow Metab 21:1133–1145 | https://doi.org/10.1097/00004647-200110000-00001 | 模型研究 | 能耗预算，非 BOLD 实测；公开正文相关内容。 |
| Howarth et al., 2012, J Cereb Blood Flow Metab | Howarth、Gleeson、Attwell（2012）. Updated energy budgets for neural computation in the neocortex and cerebellum. | J Cereb Blood Flow Metab 32:1222–1232 | https://doi.org/10.1038/jcbfm.2012.35 | 模型研究 | 更新动作电位能耗假设；公开正文相关内容。 |
| Logothetis et al., 2001, Nature | Logothetis 等（2001）. Neurophysiological investigation of the basis of the fMRI signal. | Nature 412:150–157 | https://doi.org/10.1038/35084005 | 原始研究 | 猴视觉皮层同步记录；摘要。 |
| Niessing et al., 2005, Science | Niessing 等（2005）. Hemodynamic signals correlate tightly with synchronized gamma oscillations. | Science 309:948–951 | https://doi.org/10.1126/science.1110948 | 原始研究 | 猫视觉皮层血流动力学与伽马功率；摘要。 |
| Viswanathan & Freeman, 2007, Nat Neurosci | Viswanathan & Freeman（2007）. Neurometabolic coupling in cerebral cortex reflects synaptic more than spiking activity. | Nat Neurosci 10:1308–1312 | https://doi.org/10.1038/nn1977 | 原始研究 | 组织氧与神经活动关系；期刊摘要及书目信息。 |
| Shmuel et al., 2006, Nat Neurosci | Shmuel 等（2006）. Negative functional MRI response correlates with decreases in neuronal activity in monkey visual area V1. | Nat Neurosci 9:569–577 | https://doi.org/10.1038/nn1675 | 原始研究 | 特定负 BOLD 与活动下降；摘要。 |
| Weiskopf et al., 2003, NeuroImage | Weiskopf 等（2003）. Physiological self-regulation of regional brain activity using real-time functional magnetic resonance imaging (fMRI): methodology and exemplary data. | NeuroImage | https://pubmed.ncbi.nlm.nih.gov/12880789/ | 原始研究 | 实时反馈与自我调节演示；摘要。 |
| Yoo et al., 2004, NeuroReport | Yoo 等（2004）. Brain-computer interface using fMRI: spatial navigation by thoughts. | NeuroReport | https://pubmed.ncbi.nlm.nih.gov/15232289/ | 原始研究 | 四方向指令；摘要。 |
| Sorger et al., 2012, Curr Biol | Sorger 等（2012）. A real-time fMRI-based spelling device immediately enabling robust motor-independent communication. | Curr Biol 22:1333–1338 | https://pubmed.ncbi.nlm.nih.gov/22748322/ | 原始研究 | 在线拼写；摘要及期刊结果概述。 |
| Sorger & Goebel, 2020, Handb Clin Neurol | Sorger & Goebel（2020）. Real-time fMRI for brain-computer interfacing. | Handb Clin Neurol | https://pubmed.ncbi.nlm.nih.gov/32164860/ | 综述 | 心理任务、BCI 用途与时空限制；摘要。 |
| Ros et al., 2020, Brain | Ros 等（2020）. Consensus on the reporting and experimental design of clinical and cognitive-behavioural neurofeedback studies (CRED-nf checklist). | Brain 143:1674–1685 | https://doi.org/10.1093/brain/awaa009 | 共识指南 | 反馈研究设计与因果解释；期刊正文相关内容。 |
