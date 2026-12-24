---
publish: true
type: hardware
title: tES 刺激电极
description: 低强度经颅电刺激的电极组件、导电介质、头皮界面、电流分布、性能评价及闭环神经调控的应用边界。
aliases:
- Transcranial electrical stimulation electrode
- tES electrode
- 经颅电刺激电极
review_status: needs_review
agent: GPT-6.2
---

# tES 刺激电极

> **一句话介绍：** 经颅电刺激（transcranial electrical stimulation，tES）刺激电极是将刺激器输出的电流耦合至头皮组织的电极组件，其材料、接触几何及导电介质影响电流传递、空间分布与皮肤耐受性（Bikson et al., 2019, Brain Stimul.；Antal et al., 2026, Clin. Neurophysiol.）。

## 快速理解

低强度 tES 使用头皮电极向人体施加受控电流。电流经头皮、颅骨和其他组织形成空间分布的电场，其中一部分作用于脑组织。电极不仅提供电气连接，还决定电化学反应与皮肤之间的界面条件。刺激器负责输出波形，脑内电场还依赖全部电极的配置、个体组织解剖和电学性质。因此，电极面积或刺激器显示的电流不能单独确定脑内刺激强度（Bikson et al., 2019, Brain Stimul.；Antal et al., 2026, Clin. Neurophysiol.）。

## 器件界定与功能

本节点重点为低强度、非侵入式 tES 中的头皮刺激电极，主要包括经颅直流电刺激（transcranial direct current stimulation，tDCS）、经颅交流电刺激（transcranial alternating current stimulation，tACS）和经颅随机噪声刺激（transcranial random noise stimulation，tRNS）使用的电极。广义 tES 命名还包含其他波形及高强度技术；不将低强度电极的使用条件推广至电休克治疗（ECT）等不同技术(Bikson et al., 2019, Brain Stimul.)。

| 对象 | 功能与边界 |
| --- | --- |
| 导电电极本体（physical electrode） | 与导线及电解质形成电气连接，发生相应电化学过程。 |
| 电极组件（electrode assembly） | 包含电极本体、电解质、载液材料、外壳及其他参与或限制电流路径的部件。 |
| 电极—头皮界面 | 电流进入或离开人体的实际接触区域；其面积不一定等于内部导体面积。 |
| 刺激器 | 控制输出波形、电流及相关保护状态，不等同于电极。 |
| 电极配置（montage） | 全部刺激电极的位置、面积、形状及电流分配。 |
| EEG 记录电极 | 主要用于感测电位；不能仅凭材料相同就认为适合输出刺激电流。 |

来源：（Bikson et al., 2019, Brain Stimul.，术语框架及 Table 2；Antal et al., 2026, Clin. Neurophysiol.）。

与外周神经肌肉电刺激相比，本文所讨论的 tES 以调控脑功能为主要目的。与经颅磁刺激（TMS）相比，它依赖头皮导电界面，而不是由线圈产生变化磁场并在组织中感生电场。

## 物理结构与工作原理

### 电极组件及电化学界面

| 组成 | 工程作用 |
| --- | --- |
| 导体 | 可采用导电橡胶、银/氯化银（Ag/AgCl）等材料，与刺激器形成电气连接。 |
| 电解质（electrolyte） | 例如适用的凝胶或载液海绵，通过离子导电与皮肤耦合。 |
| 载液及限域结构 | 保持电解质并限定接触形状；可能采用海绵、容器或黏附结构。 |
| 导线与连接器 | 连接刺激器输出，并传递机械载荷；需要对应设备的兼容性。 |
| 绝缘固定结构 | 维持位置与接触，避免非预期导电路径。 |

来源：（Bikson et al., 2019, Brain Stimul.；Minhas et al., 2010, J. Neurosci. Methods；Antal et al., 2026, Clin. Neurophysiol.）。

金属或其他导体中的电子电流需在电极—电解质界面与离子电流耦合。界面可能同时存在电容性过程与法拉第反应（Faradaic reaction）。材料、极性、电解质成分及电流持续时间可影响电极极化、化学产物和局部温度。直流条件下不能只依据交流阻抗判断电化学耐受性。

对于含 Ag/AgCl 的电极，氯化银与银之间的可逆电化学过程是其重要特征，但实际反应仍受电极状态、凝胶及负载影响。并非任意 Ag/AgCl 记录电极均能安全承担持续刺激(Minhas et al., 2010, J. Neurosci. Methods)。

### 电极类型与几何结构

| 类型 | 结构特征及适用边界 |
| --- | --- |
| 载液海绵电极 | 导电部件与载有电解质的海绵组合，通常形成较大的头皮接触区域。 |
| 凝胶或导电膏电极 | 以黏稠电解质形成界面；接触范围取决于实际凝胶形状和限域结构。 |
| 高精度电刺激电极（HD electrode） | 常采用较小的接触区域与相应电极座，可组成多电极配置。 |
| 黏附式水凝胶电极 | 由相应黏附材料和导电结构形成接触；使用条件以设计验证为准。 |

来源：（Bikson et al., 2019, Brain Stimul.；Oxford University Press, 2021, tES Devices；Antal et al., 2026, Clin. Neurophysiol.）。

高精度经颅直流电刺激（high-definition tDCS，HD-tDCS）是电极及电流配置的实现方式，而非某一种导体的名称。较小电极配合多通道电流分配可改变脑内电场分布，但其聚焦性需在明确的目标、个体模型和比较条件下评价。

### 接触面积、电流密度与电荷

对于电流从一个接触区域流入或流出的情况，平均法向电流密度可表示为：

$$
\overline{J}_n=\frac{I}{A}
$$

$I$ 为该电极电流（A），$A$ 为实际导电接触面积（m²），$\overline{J}_n$ 单位为 A/m²。该式仅表示表面平均量，不能描述电极边缘、局部干燥区域或不均匀接触产生的峰值。

一定时间内的净电荷为：

$$
Q=\int_{t_1}^{t_2} I(t)\,dt
$$

$Q$ 的单位为 C；$Q/A$ 为以该面积平均的净电荷密度（C/m²）。对于交变波形，完整周期的净电荷可能接近零，但仍存在瞬时电流、每相电荷、界面反应和组织暴露，不能据此判定没有风险。

以上为定义性关系，使用 Bikson 等（2019）提出的剂量及电极面积术语；关于非均匀界面和皮肤耐受性参见 Antal 等（2026）。电极平均电流密度与脑内局部电流密度不是同一物理量，也不是通用安全阈值。

### 电极阻抗与刺激器输出

电极界面包含随时间和频率变化的阻抗及电化学极化。恒流刺激器在其允许的输出电压范围内调节电流；接触异常可能增加所需输出电压或触发停止条件。刺激器报告的总回路阻抗可能同时包含多个电极和人体组织的贡献，不能自动归属于某一个电极。

总阻抗较低也不能排除电解质跨接、电流集中或局部皮肤损伤。实际保护状态、阻抗算法和允许范围应按设备说明理解（Minhas et al., 2010, J. Neurosci. Methods；Antal et al., 2026, Clin. Neurophysiol.）。

## 关键技术规格与性能

### 指标体系

| 参数或指标 | 单位／表达 | 核对条件与意义 |
| --- | --- | --- |
| 电极导体材料与表面状态 | 材料、处理方式 | 需与相应电解质及波形共同评价。 |
| 有效头皮接触面积与形状 | cm²、mm | 区分内部导体、外壳及实际导电接触面积。 |
| 电解质 | 成分、体积等 | 记录型号与状态，不以一般名称替代具体材料。 |
| 电极极化及界面阻抗 | V、Ω | 说明波形、测量频率、时间及负载。 |
| 平均电流密度与电荷密度 | A/m²、C/m² | 明确面积定义与电流波形，不作为局部最大值。 |
| 温度及 pH 变化 | °C、pH | 记录测量位置、时间和试验介质。 |
| 几何定位及接触稳定性 | mm、位置标签 | 结合头型、固定及佩戴时间评价。 |
| 电化学耐久性 | 循环次数、表面变化 | 需有规定测试协议；不能仅从材料名推定。 |
| 皮肤耐受性 | 观察记录、量表 | 记录刺激条件、样本及不良事件定义。 |

来源：（Bikson et al., 2019, Brain Stimul.；Minhas et al., 2010, J. Neurosci. Methods；Antal et al., 2026, Clin. Neurophysiol.）。

### 代表性研究电极：Ag/AgCl 环形电极

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 导体类型 | Ag/AgCl 环形 | Minhas 等的研究电极；非通用商品规格 | 研究选型 | (Minhas et al., 2010, J. Neurosci. Methods) |
| 报告的环形电极直径 | 12 mm | 原研究优化的电极—凝胶组合 | 研究结构参数 | 同上，摘要 |
| 配套凝胶 | CCNY-4 | 同一优化组合 | 研究配置 | 同上，摘要 |
| 阳极侧电位与温升 | 在作者所述比较中，Ag/AgCl 环形及盘形电极未表现出其他多数被测组合的上升趋势 | 电极—凝胶比较试验 | 研究观察 | 同上，摘要 |

该研究比较了多种导体与凝胶组合，不能将环形电极的外径直接换算为实际头皮接触面积。本节点仅保留明确核验的结构及定性结果；原研究刺激条件见原文，不作为治疗方案。未完整核验各组合的局部温度、pH 数值、完整样本及长期耐久性，因此不填写这些指标。

### 规格与剂量的区别

电极本体尺寸、适用电解质和界面稳定性属于器件指标；实际刺激电流、波形、持续时间、全部电极的空间配置属于实验剂量。研究中使用的某种配置并不构成对其他型号、不同人群或长期使用的许可(Bikson et al., 2019, Brain Stimul.)。

## 接口与使用条件

- **皮肤与机械接口：** 应依据设备规定核查头皮状态、接触稳定性及实际导电区域；固定结构不能造成非预期电解质扩散或局部不适(Antal et al., 2026, Clin. Neurophysiol.)。
- **电解质接口：** 导体与电解质组合需经过相应设计验证。不同凝胶、载液材料及导体不可仅因能够导电而任意替换(Minhas et al., 2010, J. Neurosci. Methods)。
- **电气接口：** 核对刺激器支持的电极类型、输出通道与保护条件；多通道系统需要明确每个电极承担的电流方向与设备控制状态(Bikson et al., 2019, Brain Stimul.)。
- **定位接口：** 电极的位置和面积均属于剂量信息，必要时记录实际坐标、头型及完整配置。标准头皮标签不等同于精确的脑内电场靶点。
- **联合记录接口：** 与 EEG 等记录硬件联用时需考虑刺激伪迹、前端饱和、同步和组合电气安全；不能默认普通 EEG 电极及放大器适用于同时刺激。
- **专业使用条件：** 实际刺激设置及设备适用性应依专业评估、相应设备说明及获批研究或临床条件确定。

来源：（Bikson et al., 2019, Brain Stimul.；Antal et al., 2026, Clin. Neurophysiol.；Ketz et al., 2018, J. Neurosci.）。

## 与脑机接口的关系

在闭环神经调控中，tES 电极属于刺激输出端。脑电等信号可用于估计脑状态，并由实时分析模块控制刺激的触发或时间特性。刺激电极负责传递电流，不承担脑状态分类；普通开环 tES 也不因具有刺激功能而自动成为脑机接口（brain–computer interface，BCI）。

Ketz 等（2018）研究了由睡眠脑电慢波检测驱动的闭环 tACS，说明实时脑信号可以用于控制非侵入式电刺激。该研究的目标为睡眠相关记忆，而非运动假体控制或电极台架测试。

应区分神经信号的相位估计、刺激命令时刻、实际输出波形以及刺激后的脑响应。刺激器的同步精度不能直接证明目标脑区达到期望电场或实现临床获益(Ketz et al., 2018, J. Neurosci.)。

## 性能验证与研究证据

### 电极材料及凝胶组合验证

Minhas 等（2010）以高精度经皮直流刺激电极为研究对象，考察电极耐久性、皮肤耐受性与主观疼痛，并比较电极电位、温度和 pH 等指标。该研究在所测试的材料组合中报告，适当设计的 Ag/AgCl 环形电极及配套凝胶可实现较好的耐受性。

这一结果支持将电极材料和电解质作为联合设计对象，不能证明所有小面积电极都安全，也不应将原研究的输出条件视为跨型号的安全限值。所引用内容来自摘要及出版商可检索的正文片段，未取得完整逐项试验记录。

### 闭环功能研究

Ketz 等（2018）纳入 16 名参与者，研究睡眠期间与内源慢波相位及频率相关联的 tACS。实验报告，相对于假刺激条件，真实刺激条件下泛化图像的睡后目标检测表现改善，而重复图像未见显著变化。

这是特定任务中的闭环刺激系统研究结果，并非电极材料独立验证；样本量及实验任务限制了结果外推。本文依据摘要及图注，不补写未核验的效应量、实际电极型号或长期随访结果(Ketz et al., 2018, J. Neurosci.)。

## 安全性、可靠性与适用限制

| 风险或限制 | 机制及边界 |
| --- | --- |
| 皮肤刺激及损伤 | 电化学产物、局部电流集中及接触异常可能增加皮肤风险。 |
| 电极极化与化学变化 | 取决于导体、电解质、极性及实际输出，不以初始阻抗单独评价。 |
| 电解质干燥、扩散或跨接 | 可改变有效接触区域与电流路径。 |
| 固定与接触失效 | 移位可能改变电场分布及局部耐受性。 |
| 设备保护失效或超出输出条件 | 需要结合实际刺激器保护机制和完整配置判断。 |
| 植入器件与特殊人群 | 颅骨缺损、植入物、皮肤问题及个体疾病情况需要专门评估。 |
| 神经效应不确定性 | 电极标称位置和电流并不唯一确定脑内电场及神经调控结果。 |

来源：（Minhas et al., 2010, J. Neurosci. Methods；Antal et al., 2026, Clin. Neurophysiol.）。

2026 年正式刊载的 ESBS 与 IFCN 认可的低强度 tES 安全指南汇总了 2017–2025 年的证据，并更新对电极界面、应用条件及安全筛查的建议。该指南的适用范围为其定义的低强度技术，不支持任意自行制作电极或未经验证的设备组合。本文核验指南摘要、出版商相关片段和机构书目信息，未完整核对全部推荐条款，也未取得具体产品安全认证及测试文件，故不提供跨设备安全保证或个体刺激方案(Antal et al., 2026, Clin. Neurophysiol.)。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Bikson et al., 2019, Brain Stimul.) | Marom Bikson et al. Transcranial electrical stimulation nomenclature | Brain Stimulation 12, 1349–1366 | [DOI](https://doi.org/10.1016/j.brs.2019.07.010) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6851475/) | 专业术语共识；摘要及正文检索片段 | tES 范围、剂量、电极组件、接触面积与配置。 |
| (Minhas et al., 2010, J. Neurosci. Methods) | Preet Minhas et al. Electrodes for high-definition transcutaneous DC stimulation for applications in drug delivery and electrotherapy, including tDCS | Journal of Neuroscience Methods 190, 188–197 | [DOI](https://doi.org/10.1016/j.jneumeth.2010.05.007) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC2920288/) | 原始器件研究；摘要及正文检索片段 | 材料、凝胶、电位、温度、耐受性；非通用安全限值。 |
| (Antal et al., 2026, Clin. Neurophysiol.) | Andrea Antal et al. Low intensity transcranial electric stimulation: Safety, ethical, legal regulatory and application guidelines (2017–2025: An update) – endorsed by the European Society for Brain Stimulation (ESBS) and by the International Federation for Clinical Neurophysiology (IFCN) | Clinical Neurophysiology 184, 2111436；2025 年在线发表 | [DOI](https://doi.org/10.1016/j.clinph.2025.2111436) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/41622107/) | 专家指南；摘要、出版商片段及机构书目 | 电极设计、安全与适用条件；未逐条核验全文，不作为个人处方。 |
| (Ketz et al., 2018, J. Neurosci.) | Nicholas Ketz et al. Closed-Loop Slow-Wave tACS Improves Sleep-Dependent Long-Term Memory Generalization by Modulating Endogenous Oscillations | Journal of Neuroscience, 2018 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/30037830/) | 原始研究；核验摘要及图注 | 16 人闭环 tACS 研究；非独立电极测试。 |
| (Oxford University Press, 2021, tES Devices) | Transcranial Electrical Stimulation Devices | Oxford Handbooks，2021，在线章节 | [出版商](https://academic.oup.com/edited-volume/35468/chapter-abstract/323873672) | 专业手册；章节摘要 | 电极类型与低强度 tES 设备范围；未取得全文。 |
